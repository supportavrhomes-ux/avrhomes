import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  Layers,
  Loader2,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useEnquiry, type LeadActionSource } from './EnquiryContext';
import { ALL_PROJECTS } from '../../data/projects';
import { CORPORATE_CONFIG } from '../../config/siteConfig';
import {
  AVR_WHATSAPP_CONFIG,
  buildBrochureWhatsAppUrl,
} from '../WhatsAppEnquiry/whatsappMessage';
import { AvrButton } from '../common/AvrButton';

interface SubmissionResult {
  leadId: string;
  projectSlug: string;
  projectName: string;
  actionSource: LeadActionSource;
  brochureDownloadUrl: string | null;
  brochureFilename: string | null;
  whatsappUrl: string | null;
  floorPlanCount: number;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/sales@avrhomes.in';

const STATIC_BROCHURE_MAP: Record<string, { url: string; filename: string }> = {
  'avr-aura': { url: '/brochures/aura/AVR-Aura-Brochure.pdf', filename: 'AVR-Aura-Brochure.pdf' },
  'avr-lorex': { url: '/brochures/lorex/AVR-Lorex-Brochure.pdf', filename: 'AVR-Lorex-Brochure.pdf' },
  'avr-luxe': { url: '/brochures/luxe/AVR-Luxe-Brochure.pdf', filename: 'AVR-Luxe-Brochure.pdf' },
  'avr-vista': { url: '/brochures/vista/AVR-Vista-Brochure.pdf', filename: 'AVR-Vista-Brochure.pdf' },
  'avr-grand': { url: '/brochures/grand/AVR-Grand-Brochure.pdf', filename: 'AVR-Grand-Brochure.pdf' },
  'avr-pansy': { url: '/brochures/pansy/AVR-Pansy-Brochure.pdf', filename: 'AVR-Pansy-Brochure.pdf' },
  'avr-malar-enclave': {
    url: '/brochures/malar-enclave/AVR-Malar-Enclave-Brochure.pdf',
    filename: 'AVR-Malar-Enclave-Brochure.pdf',
  },
  'avr-duplex-villa': {
    url: '/brochures/duplex-villa/AVR-Duplex-Villa-Brochure.pdf',
    filename: 'AVR-Duplex-Villa-Brochure.pdf',
  },
  'avr-paradise': {
    url: '/brochures/paradise/AVR-Paradise-Brochure.pdf',
    filename: 'AVR-Paradise-Brochure.pdf',
  },
};

function createReferenceId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `avr-${Date.now().toString(36)}`;
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs = 10000,
): Promise<Response> {
  const controller = new AbortController();
  const timerId = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      ...init,
      signal: controller.signal,
    });
  } finally {
    window.clearTimeout(timerId);
  }
}

export function EnquiryModal() {
  const { modalState, closeEnquiry, grantFloorPlanAccess } = useEnquiry();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [whatsappConsent, setWhatsappConsent] = useState(false);
  const [selectedSlug, setSelectedSlug] = useState<string>(modalState.projectSlug);
  const [companyWebsite, setCompanyWebsite] = useState('');
  const [formOpenedAt, setFormOpenedAt] = useState<number>(Date.now());

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (modalState.isOpen) {
      setSelectedSlug(modalState.projectSlug);
      setFieldErrors({});
      setServerError(null);
      setResult(null);
      setWhatsappConsent(false);
      setCompanyWebsite('');
      setFormOpenedAt(Date.now());
      setTimeout(() => nameInputRef.current?.focus(), 60);
    } else {
      // Clear any transient WhatsApp prefill link containing personal details when modal closes
      setResult(null);
    }
  }, [modalState.isOpen, modalState.projectSlug, modalState.actionSource]);

  useEffect(() => {
    if (!modalState.isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeEnquiry();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [modalState.isOpen, closeEnquiry]);

  if (!modalState.isOpen) return null;

  const isBrochure = modalState.actionSource === 'brochure_download';
  const isFloorPlan = modalState.actionSource === 'floor_plan_view';
  const activeProject = ALL_PROJECTS.find((p) => p.slug === selectedSlug);
  const displayProjectName = activeProject ? activeProject.name : modalState.projectName;

  const triggerDownload = (url: string, filename: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const openWhatsAppTab = (url: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const validateClient = () => {
    const errors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      errors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (isBrochure && selectedSlug === 'corporate') {
      errors.projectSlug = 'Please choose a project brochure to download.';
    }
    if (isFloorPlan && (selectedSlug === 'corporate' || selectedSlug === 'plots')) {
      errors.projectSlug = 'Please select a valid project to view floor plans.';
    }
    if (isBrochure && !whatsappConsent) {
      errors.whatsappConsent =
        'Please confirm that we may prefill your details in a WhatsApp enquiry for you to review and send.';
    }
    return errors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);

    if (companyWebsite.trim().length > 0) {
      setServerError('Spam check failed. Please submit the form normally.');
      return;
    }

    if (Date.now() - formOpenedAt < 800) {
      setServerError('Submission was too fast. Please review your details and submit again.');
      return;
    }

    const errors = validateClient();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    const submittedName = fullName.trim();
    const submittedPhone = phone.trim();
    const submittedEmail = email.trim();
    const submittedMessage = message.trim();
    const actionLabel = isBrochure
      ? 'Brochure Download'
      : isFloorPlan
        ? 'Floor Plan Request'
        : 'Project / Site Visit Enquiry';

    setFieldErrors({});
    setSubmitting(true);

    try {
      const payload = {
        fullName: submittedName,
        phone: submittedPhone,
        email: submittedEmail,
        projectSlug: selectedSlug,
        projectName: displayProjectName,
        enquiryType: actionLabel,
        originatingPage: modalState.originatingPage,
        actionSource: modalState.actionSource,
        message: submittedMessage,
        companyWebsite,
        formOpenedAt,
      };

      const [phpRes, localApiRes] = await Promise.all([
        fetchWithTimeout(
          '/api/send-enquiry.php',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(payload),
          },
          8000,
        ).catch(() => null),
        fetchWithTimeout(
          '/api/enquiries',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          },
          6000,
        ).catch(() => null),
      ]);

      let phpDelivered = false;
      if (phpRes && phpRes.ok) {
        const phpData = (await phpRes.json().catch(() => null)) as { ok?: boolean } | null;
        phpDelivered = Boolean(phpData?.ok);
      }

      let localData: {
        ok?: boolean;
        leadId?: string;
        projectSlug?: string;
        projectName?: string;
        actionSource?: LeadActionSource;
        brochureDownloadUrl?: string | null;
        brochureFilename?: string | null;
        floorPlanAccess?: {
          projectSlug: string;
          token: string;
          expiresAt: string;
          plans: Array<{ id: string; label: string; endpoint: string }>;
        } | null;
      } | null = null;

      if (localApiRes && localApiRes.ok) {
        localData = await localApiRes.json().catch(() => null);
      }

      let formSubmitOk = false;
      let formSubmitErrorMessage = '';

      if (!phpDelivered) {
        const fsBody = new FormData();
        fsBody.append('name', submittedName);
        fsBody.append('phone', submittedPhone);
        fsBody.append('email', submittedEmail);
        fsBody.append('project', displayProjectName);
        fsBody.append('projectSlug', selectedSlug);
        fsBody.append('enquiryType', actionLabel);
        fsBody.append('page', modalState.originatingPage);
        fsBody.append('message', submittedMessage || '(No additional message provided)');
        fsBody.append('_subject', `AVR HOMES ${actionLabel} — ${displayProjectName}`);
        fsBody.append('_replyto', submittedEmail);
        fsBody.append('_template', 'table');
        fsBody.append('_honey', companyWebsite);
        fsBody.append('_captcha', 'false');

        const formSubmitRes = await fetchWithTimeout(
          FORMSUBMIT_ENDPOINT,
          {
            method: 'POST',
            headers: { Accept: 'application/json' },
            body: fsBody,
          },
          10000,
        ).catch(() => null);

        if (formSubmitRes) {
          const formSubmitData = (await formSubmitRes.json().catch(() => ({}))) as {
            success?: boolean | string;
            message?: string;
          };
          formSubmitOk =
            formSubmitRes.ok &&
            (formSubmitData.success === true ||
              formSubmitData.success === 'true' ||
              (typeof formSubmitData.message === 'string' &&
                formSubmitData.message.toLowerCase().includes('success')));
          if (!formSubmitOk && typeof formSubmitData.message === 'string') {
            formSubmitErrorMessage = formSubmitData.message;
          }
        }
      }

      if (!phpDelivered && !formSubmitOk && !localData?.ok) {
        setServerError(
          formSubmitErrorMessage ||
            'Email delivery timed out. Please try again or reach us directly on +91 73972 87999 or sales@avrhomes.in.',
        );
        return;
      }

      const resolvedSlug = localData?.projectSlug || selectedSlug;
      const resolvedProjectName = localData?.projectName || displayProjectName;
      const resolvedActionSource = localData?.actionSource || modalState.actionSource;
      const resolvedLeadId = localData?.leadId || createReferenceId();

      const staticBrochure = STATIC_BROCHURE_MAP[resolvedSlug];
      const brochureDownloadUrl =
        resolvedActionSource === 'brochure_download'
          ? localData?.brochureDownloadUrl || staticBrochure?.url || null
          : null;
      const brochureFilename =
        resolvedActionSource === 'brochure_download'
          ? localData?.brochureFilename || staticBrochure?.filename || null
          : null;

      const fallbackFloorPlanAccess =
        resolvedActionSource === 'floor_plan_view' &&
        activeProject?.floorPlanMeta?.available &&
        activeProject.floorPlanMeta.previews?.length
          ? {
              projectSlug: resolvedSlug,
              token: 'static-formsubmit',
              expiresAt: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
              plans: activeProject.floorPlanMeta.previews.map((preview) => ({
                id: preview.id,
                label: preview.label,
                endpoint: preview.previewSrc,
              })),
            }
          : null;

      const resolvedFloorPlanAccess =
        localData?.floorPlanAccess &&
        typeof localData.floorPlanAccess.token === 'string' &&
        Array.isArray(localData.floorPlanAccess.plans)
          ? localData.floorPlanAccess
          : fallbackFloorPlanAccess;

      const whatsappUrl =
        resolvedActionSource === 'brochure_download'
          ? buildBrochureWhatsAppUrl({
              customerName: submittedName,
              customerPhone: submittedPhone,
              customerEmail: submittedEmail,
              projectName: resolvedProjectName,
            })
          : null;

      const confirmed: SubmissionResult = {
        leadId: resolvedLeadId,
        projectSlug: resolvedSlug,
        projectName: resolvedProjectName,
        actionSource: resolvedActionSource,
        brochureDownloadUrl,
        brochureFilename,
        whatsappUrl,
        floorPlanCount: Array.isArray(resolvedFloorPlanAccess?.plans)
          ? resolvedFloorPlanAccess.plans.length
          : 0,
      };
      setResult(confirmed);

      if (confirmed.actionSource === 'floor_plan_view' && resolvedFloorPlanAccess) {
        grantFloorPlanAccess({
          projectSlug: resolvedFloorPlanAccess.projectSlug,
          leadId: resolvedLeadId,
          token: resolvedFloorPlanAccess.token,
          expiresAt: resolvedFloorPlanAccess.expiresAt,
          plans: resolvedFloorPlanAccess.plans,
        });
      }

      if (confirmed.actionSource === 'brochure_download') {
        if (confirmed.whatsappUrl) {
          openWhatsAppTab(confirmed.whatsappUrl);
        }
        if (confirmed.brochureDownloadUrl && confirmed.brochureFilename) {
          const dlUrl = confirmed.brochureDownloadUrl;
          const dlName = confirmed.brochureFilename;
          window.setTimeout(() => {
            triggerDownload(dlUrl, dlName);
          }, 150);
        }
      }

      setFullName('');
      setPhone('');
      setEmail('');
      setMessage('');
      setWhatsappConsent(false);
    } catch {
      setServerError('Network error while sending your enquiry. Please try again or call +91 73972 87999.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E201D]/75 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="avr-enquiry-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeEnquiry();
      }}
    >
      <div className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto bg-[#F5F1E9] border border-[#D8C8B3] shadow-2xl">
        {/* Charcoal Modal Header */}
        <div className="bg-[#292B27] px-7 py-6 text-[#F5F1E9] border-b border-[#D8C8B3]/25">
          <button
            type="button"
            onClick={closeEnquiry}
            aria-label="Close enquiry form"
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center text-[#D8C8B3] hover:text-[#FFFFFF] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
          <p className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#D8C8B3]">
            {isBrochure
              ? 'Official Project Brochure'
              : isFloorPlan
                ? 'Architectural Floor Plans'
                : 'Schedule a Site Visit / Enquiry'}
          </p>
          <h2
            id="avr-enquiry-modal-title"
            className="mt-1.5 font-serif text-3xl font-light text-[#FFFFFF] pr-8 leading-tight"
          >
            {isBrochure
              ? `Download ${displayProjectName} Brochure`
              : isFloorPlan
                ? `View ${displayProjectName} Floor Plans`
                : `Enquire About ${displayProjectName}`}
          </h2>
          <p className="mt-1.5 text-xs font-light text-[#D8C8B3]/80 leading-relaxed">
            {isBrochure
              ? 'Submit your details to download the verified project PDF and open a prefilled WhatsApp enquiry for you to review and send.'
              : isFloorPlan
                ? `Submit your details to unlock full-resolution architectural floor plans with zoom and full-screen viewing for ${displayProjectName}.`
                : 'Share your details and our AVR HOMES team will connect with verified floor plans and site visit slots.'}
          </p>
        </div>

        {/* Body */}
        <div className="p-7">
          {result ? (
            <div className="py-4 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#A65F45]/40 bg-[#FFFFFF] text-[#A65F45]">
                <CheckCircle2 className="h-6 w-6 stroke-[1.5]" />
              </div>
              <h3 className="mt-4 font-serif text-3xl font-light text-[#292B27]">
                {result.actionSource === 'brochure_download'
                  ? 'Brochure Ready & WhatsApp Prepared'
                  : result.actionSource === 'floor_plan_view'
                    ? 'Floor Plans Unlocked'
                    : 'Enquiry Received'}
              </h3>
              <p className="mt-2 text-sm font-light text-[#5A5C56] leading-relaxed">
                {result.actionSource === 'brochure_download' ? (
                  <>
                    Your details for{' '}
                    <span className="font-medium text-[#292B27]">{result.projectName}</span> have been
                    saved and your brochure download has started. Review and send the prefilled message
                    in WhatsApp ({AVR_WHATSAPP_CONFIG.displayNumber}) whenever you are ready.
                  </>
                ) : result.actionSource === 'floor_plan_view' ? (
                  <>
                    Thank you! Your enquiry for{' '}
                    <span className="font-medium text-[#292B27]">{result.projectName}</span> has been
                    recorded and{' '}
                    {result.floorPlanCount > 1
                      ? `all ${result.floorPlanCount} floor plans are`
                      : 'the floor plan is'}{' '}
                    now unlocked below on this page.
                  </>
                ) : (
                  <>
                    Thank you for your interest in{' '}
                    <span className="font-medium text-[#292B27]">{result.projectName}</span>. Your
                    request has been securely recorded.
                  </>
                )}
              </p>
              <p className="mt-1.5 text-[11px] uppercase tracking-[0.16em] text-[#5A5C56] tabular-nums">
                Reference ID: {result.leadId.slice(0, 8).toUpperCase()}
              </p>

              {result.actionSource === 'brochure_download' && (
                <div className="mt-6 bg-[#FFFFFF] p-5 border border-[#D8C8B3] space-y-3">
                  {result.whatsappUrl && (
                    <div>
                      <p className="text-xs font-light text-[#5A5C56] mb-2.5">
                        If WhatsApp did not open automatically, click below to review and send your
                        enquiry:
                      </p>
                      <AvrButton
                        as="a"
                        href={result.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="secondary"
                        fullWidth
                      >
                        <ExternalLink className="h-4 w-4 shrink-0" />
                        Open Prefilled WhatsApp Enquiry
                      </AvrButton>
                    </div>
                  )}

                  {result.brochureDownloadUrl && result.brochureFilename && (
                    <div className={result.whatsappUrl ? 'pt-3 border-t border-[#D8C8B3]/70' : ''}>
                      <p className="text-xs font-light text-[#5A5C56] mb-2.5">
                        If the PDF download did not start automatically, download it directly:
                      </p>
                      <AvrButton
                        as="a"
                        href={result.brochureDownloadUrl}
                        download={result.brochureFilename}
                        variant="primary"
                        fullWidth
                      >
                        <Download className="h-4 w-4 shrink-0" />
                        Download {result.brochureFilename}
                      </AvrButton>
                    </div>
                  )}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                {result.actionSource === 'floor_plan_view' ? (
                  <AvrButton
                    variant="primary"
                    size="compact"
                    onClick={() => {
                      closeEnquiry();
                      window.setTimeout(() => {
                        document
                          .getElementById('floor-plans')
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }, 60);
                    }}
                  >
                    <Layers className="h-4 w-4 shrink-0" />
                    View Floor Plans Now
                  </AvrButton>
                ) : (
                  <>
                    <AvrButton
                      as="a"
                      href={CORPORATE_CONFIG.phones[0].href}
                      variant="secondary"
                      size="compact"
                    >
                      <Phone className="h-4 w-4 shrink-0" />
                      Call {CORPORATE_CONFIG.phones[0].display}
                    </AvrButton>
                    <AvrButton
                      variant="primary"
                      size="compact"
                      onClick={closeEnquiry}
                    >
                      Done
                    </AvrButton>
                  </>
                )}
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Honeypot field — hidden from humans */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="avr-company-website">Company Website</label>
                <input
                  id="avr-company-website"
                  name="companyWebsite"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={companyWebsite}
                  onChange={(e) => setCompanyWebsite(e.target.value)}
                />
              </div>

              {isFloorPlan && (
                <div>
                  <label
                    htmlFor="avr-project-readonly"
                    className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#292B27] mb-1.5"
                  >
                    Project of Interest
                  </label>
                  <input
                    id="avr-project-readonly"
                    type="text"
                    readOnly
                    value={displayProjectName}
                    className="w-full border border-[#D8C8B3] bg-[#EAE1D3]/45 px-3.5 py-2.5 text-sm font-medium text-[#292B27] focus:outline-none cursor-default"
                  />
                  {fieldErrors.projectSlug && (
                    <p className="mt-1 text-xs text-[#8F4B32]">{fieldErrors.projectSlug}</p>
                  )}
                </div>
              )}

              {!isFloorPlan && (modalState.projectSlug === 'corporate' || modalState.projectSlug === 'plots') && (
                <div>
                  <label
                    htmlFor="avr-project-select"
                    className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#292B27] mb-1.5"
                  >
                    Project of Interest
                  </label>
                  <select
                    id="avr-project-select"
                    value={selectedSlug}
                    onChange={(e) => setSelectedSlug(e.target.value)}
                    className="w-full border border-[#D8C8B3] bg-[#FFFFFF] px-3.5 py-2.5 text-sm font-normal text-[#292B27] focus:border-[#8F4B32] focus:outline-none"
                  >
                    {!isBrochure && <option value="corporate">General AVR HOMES Enquiry</option>}
                    {!isBrochure && (
                      <option value="plots">Residential Plots Across Chennai</option>
                    )}
                    {isBrochure && <option value="corporate">Select a project brochure…</option>}
                    {ALL_PROJECTS.filter((project) => !isBrochure || project.brochureAvailable !== false).map(
                      (project) => (
                        <option key={project.slug} value={project.slug}>
                          {project.name} — {project.shortLocation}
                        </option>
                      ),
                    )}
                  </select>
                  {fieldErrors.projectSlug && (
                    <p className="mt-1 text-xs text-[#8F4B32]">{fieldErrors.projectSlug}</p>
                  )}
                </div>
              )}

              <div>
                <label
                  htmlFor="avr-full-name"
                  className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#292B27] mb-1.5"
                >
                  Full Name <span className="text-[#A65F45]">*</span>
                </label>
                <input
                  ref={nameInputRef}
                  id="avr-full-name"
                  name="fullName"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full border border-[#D8C8B3] bg-[#FFFFFF] px-3.5 py-2.5 text-sm font-light text-[#292B27] placeholder:text-[#5A5C56]/60 focus:border-[#A65F45] focus:outline-none"
                />
                {fieldErrors.fullName && <p className="mt-1 text-xs text-[#A65F45]">{fieldErrors.fullName}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="avr-phone"
                    className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#292B27] mb-1.5"
                  >
                    {isFloorPlan ? 'Mobile Number' : 'Phone Number'}{' '}
                    <span className="text-[#A65F45]">*</span>
                  </label>
                  <input
                    id="avr-phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full border border-[#D8C8B3] bg-[#FFFFFF] px-3.5 py-2.5 text-sm font-light text-[#292B27] placeholder:text-[#5A5C56]/60 focus:border-[#A65F45] focus:outline-none tabular-nums"
                  />
                  {fieldErrors.phone && <p className="mt-1 text-xs text-[#A65F45]">{fieldErrors.phone}</p>}
                </div>

                <div>
                  <label
                    htmlFor="avr-email"
                    className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#292B27] mb-1.5"
                  >
                    Email Address <span className="text-[#A65F45]">*</span>
                  </label>
                  <input
                    id="avr-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-[#D8C8B3] bg-[#FFFFFF] px-3.5 py-2.5 text-sm font-light text-[#292B27] placeholder:text-[#5A5C56]/60 focus:border-[#A65F45] focus:outline-none"
                  />
                  {fieldErrors.email && <p className="mt-1 text-xs text-[#A65F45]">{fieldErrors.email}</p>}
                </div>
              </div>

              <div>
                <label
                  htmlFor="avr-message"
                  className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#292B27] mb-1.5"
                >
                  Preferred Visit Time or Note{' '}
                  <span className="font-light normal-case tracking-normal text-[#5A5C56]">(Optional)</span>
                </label>
                <textarea
                  id="avr-message"
                  name="message"
                  rows={2}
                  maxLength={500}
                  placeholder="E.g. Looking for a weekend site visit or floor plan details..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full border border-[#D8C8B3] bg-[#FFFFFF] px-3.5 py-2.5 text-sm font-light text-[#292B27] placeholder:text-[#5A5C56]/60 focus:border-[#A65F45] focus:outline-none resize-none"
                />
              </div>

              {isBrochure && (
                <div className="border border-[#D8C8B3] bg-[#FFFFFF] p-3.5">
                  <label
                    htmlFor="avr-whatsapp-consent"
                    className="flex items-start gap-2.5 text-xs font-light leading-relaxed text-[#292B27] cursor-pointer"
                  >
                    <input
                      id="avr-whatsapp-consent"
                      name="whatsappConsent"
                      type="checkbox"
                      checked={whatsappConsent}
                      onChange={(e) => {
                        setWhatsappConsent(e.target.checked);
                        if (e.target.checked && fieldErrors.whatsappConsent) {
                          setFieldErrors((prev) => {
                            const next = { ...prev };
                            delete next.whatsappConsent;
                            return next;
                          });
                        }
                      }}
                      className="mt-0.5 h-4 w-4 shrink-0 accent-[#A65F45] cursor-pointer"
                    />
                    <span>
                      I agree that my submitted name, phone number, email address, and interested
                      project will be prefilled in a WhatsApp enquiry to AVR HOMES (
                      {AVR_WHATSAPP_CONFIG.displayNumber}) for me to review and send.{' '}
                      <span className="text-[#A65F45]">*</span>
                    </span>
                  </label>
                  {fieldErrors.whatsappConsent && (
                    <p className="mt-1.5 text-xs text-[#A65F45]">{fieldErrors.whatsappConsent}</p>
                  )}
                </div>
              )}

              {serverError && (
                <div role="alert" className="bg-[#FFFFFF] border border-[#A65F45] px-3.5 py-2.5 text-xs text-[#8B4D36]">
                  {serverError}
                </div>
              )}

              <AvrButton
                type="submit"
                variant="primary"
                fullWidth
                loading={submitting}
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 shrink-0 animate-spin" />
                    Submitting securely…
                  </>
                ) : isBrochure ? (
                  <>
                    <Download className="h-4 w-4 shrink-0" />
                    Submit &amp; Download Brochure PDF
                  </>
                ) : isFloorPlan ? (
                  <>
                    <Layers className="h-4 w-4 shrink-0" />
                    Submit &amp; View Floor Plans
                  </>
                ) : (
                  'Submit Enquiry'
                )}
              </AvrButton>

              <p className="flex items-center justify-center gap-1.5 text-[11px] font-light text-[#5A5C56]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#A65F45] shrink-0" />
                {isBrochure
                  ? 'Your details are saved securely and only sent on WhatsApp when you tap Send.'
                  : isFloorPlan
                    ? 'Floor plans unlock immediately on this page after your details are recorded.'
                    : 'Your details are used solely by AVR HOMES to respond to your project enquiry.'}
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
