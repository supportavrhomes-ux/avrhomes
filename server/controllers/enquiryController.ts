import crypto from 'crypto';
import type { Request, Response } from 'express';
import { BROCHURE_MAP, VALID_PROJECT_SLUGS } from '../config/brochureMap.ts';
import { getProjectFloorPlans } from '../config/floorPlanMap.ts';
import { createFloorPlanAccessToken } from '../utils/floorPlanToken.ts';
import { getStorageMode, listLeads, saveLead, type ActionSource } from '../database/leadStore.ts';

const PROJECT_NAME_BY_SLUG: Record<string, string> = {
  corporate: 'AVR HOMES Corporate',
  plots: 'AVR HOMES — Residential Plots Across Chennai',
  'avr-enclave': 'AVR Enclave',
  ...Object.fromEntries(
    Object.values(BROCHURE_MAP).map((item) => [item.slug, item.projectName]),
  ),
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLength);
}

function sanitizePhone(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[^\d+\-\s()]/g, '').trim().slice(0, 20);
}

function sanitizePagePath(value: unknown): string {
  const cleaned = sanitizeText(value, 200);
  if (!cleaned.startsWith('/')) return '/';
  return cleaned.replace(/[^a-zA-Z0-9/_-]/g, '');
}

export async function createEnquiryHandler(req: Request, res: Response): Promise<void> {
  try {
    const body = req.body ?? {};

    // Honeypot anti-spam trap: hidden field must remain empty
    if (typeof body.companyWebsite === 'string' && body.companyWebsite.trim().length > 0) {
      res.status(400).json({ ok: false, error: 'Spam check failed. Please submit the form normally.' });
      return;
    }

    // Timing check to deter automated instant form bots
    if (typeof body.formOpenedAt === 'number' && Number.isFinite(body.formOpenedAt)) {
      const elapsedMs = Date.now() - body.formOpenedAt;
      if (elapsedMs >= 0 && elapsedMs < 800) {
        res.status(400).json({ ok: false, error: 'Submission was too fast. Please review your details and submit again.' });
        return;
      }
    }

    const fullName = sanitizeText(body.fullName, 100);
    const phone = sanitizePhone(body.phone);
    const email = sanitizeText(body.email, 160).toLowerCase();
    const projectSlug = sanitizeText(body.projectSlug, 60).toLowerCase();
    const originatingPage = sanitizePagePath(body.originatingPage);
    const rawAction = sanitizeText(body.actionSource, 30);
    const actionSource: ActionSource =
      rawAction === 'brochure_download'
        ? 'brochure_download'
        : rawAction === 'floor_plan_view'
          ? 'floor_plan_view'
          : 'enquiry';
    const message = sanitizeText(body.message, 500);

    const fieldErrors: Record<string, string> = {};

    if (fullName.length < 2) {
      fieldErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const digitCount = phone.replace(/\D/g, '').length;
    if (digitCount < 10 || digitCount > 15) {
      fieldErrors.phone = 'Please enter a valid 10-digit phone number.';
    }

    if (!EMAIL_REGEX.test(email)) {
      fieldErrors.email = 'Please enter a valid email address.';
    }

    if (!VALID_PROJECT_SLUGS.has(projectSlug)) {
      fieldErrors.projectSlug = 'Invalid project selection.';
    }

    if (actionSource === 'brochure_download' && !BROCHURE_MAP[projectSlug]) {
      fieldErrors.projectSlug = 'A valid project must be selected to download a project brochure.';
    }

    const projectFloorPlans =
      actionSource === 'floor_plan_view' ? getProjectFloorPlans(projectSlug) : [];

    if (actionSource === 'floor_plan_view' && projectFloorPlans.length === 0) {
      fieldErrors.projectSlug = 'Floor plans are not currently available for the selected project.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        error: 'Please check the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    const projectName = PROJECT_NAME_BY_SLUG[projectSlug] ?? 'AVR HOMES Corporate';

    const saved = await saveLead({
      fullName,
      phone,
      email,
      projectSlug,
      projectName,
      originatingPage,
      actionSource,
      message,
    });

    const brochure =
      actionSource === 'brochure_download' ? BROCHURE_MAP[projectSlug] : undefined;

    let floorPlanAccess: {
      projectSlug: string;
      token: string;
      expiresAt: string;
      plans: Array<{ id: string; label: string; endpoint: string }>;
    } | null = null;

    if (actionSource === 'floor_plan_view' && projectFloorPlans.length > 0) {
      const issued = createFloorPlanAccessToken(projectSlug, saved.id);
      floorPlanAccess = {
        projectSlug,
        token: issued.token,
        expiresAt: issued.expiresAt,
        plans: projectFloorPlans.map((plan) => ({
          id: plan.id,
          label: plan.label,
          endpoint: `/api/floor-plans/${projectSlug}/${plan.id}`,
        })),
      };
    }

    res.status(201).json({
      ok: true,
      leadId: saved.id,
      projectSlug: saved.projectSlug,
      projectName: saved.projectName,
      actionSource: saved.actionSource,
      createdAt: saved.createdAt,
      brochureDownloadUrl: brochure ? `/api/brochures/${brochure.slug}` : null,
      brochureFilename: brochure ? brochure.downloadFilename : null,
      floorPlanAccess,
    });
  } catch (err) {
    console.error('[AVR HOMES] Failed to persist enquiry:', err);
    res.status(500).json({
      ok: false,
      error: 'Unable to save your request right now. Please try again or call +91 73972 87999.',
    });
  }
}

export async function listEnquiriesHandler(req: Request, res: Response): Promise<void> {
  const configuredPasscode = process.env.LEAD_ADMIN_PASSCODE?.trim();
  if (!configuredPasscode) {
    res.status(503).json({
      ok: false,
      error: 'Lead export endpoint is disabled until LEAD_ADMIN_PASSCODE is configured on the server.',
    });
    return;
  }

  const authHeader = req.headers.authorization ?? '';
  const provided = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

  const expectedBuf = Buffer.from(configuredPasscode);
  const providedBuf = Buffer.from(provided);
  const valid =
    expectedBuf.length === providedBuf.length &&
    crypto.timingSafeEqual(expectedBuf, providedBuf);

  if (!valid) {
    res.status(401).json({ ok: false, error: 'Unauthorized.' });
    return;
  }

  try {
    const leads = await listLeads(100);
    res.json({
      ok: true,
      storageMode: getStorageMode(),
      count: leads.length,
      leads,
    });
  } catch (err) {
    console.error('[AVR HOMES] Failed to query leads:', err);
    res.status(500).json({ ok: false, error: 'Unable to query stored enquiries.' });
  }
}
