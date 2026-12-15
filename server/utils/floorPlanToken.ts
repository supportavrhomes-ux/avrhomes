import crypto from 'crypto';

export interface FloorPlanTokenPayload {
  slug: string;
  leadId: string;
  exp: number;
}

const TOKEN_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours
const EPHEMERAL_FALLBACK_KEY = crypto.randomBytes(32);

function getSigningKey(): Buffer {
  const configured = process.env.FLOOR_PLAN_TOKEN_SECRET?.trim();
  if (configured && configured.length >= 16) {
    return crypto.createHash('sha256').update(configured).digest();
  }
  return EPHEMERAL_FALLBACK_KEY;
}

function signSegment(payloadBase64: string): string {
  return crypto
    .createHmac('sha256', getSigningKey())
    .update(payloadBase64)
    .digest('base64url');
}

export function createFloorPlanAccessToken(
  projectSlug: string,
  leadId: string,
): { token: string; expiresAt: string } {
  const exp = Date.now() + TOKEN_TTL_MS;
  const payload: FloorPlanTokenPayload = {
    slug: projectSlug,
    leadId,
    exp,
  };
  const payloadBase64 = Buffer.from(JSON.stringify(payload), 'utf-8').toString('base64url');
  const signature = signSegment(payloadBase64);
  return {
    token: `${payloadBase64}.${signature}`,
    expiresAt: new Date(exp).toISOString(),
  };
}

export function verifyFloorPlanAccessToken(
  token: string,
): FloorPlanTokenPayload | null {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [payloadBase64, providedSig] = parts;
  if (!payloadBase64 || !providedSig) return null;

  const expectedSig = signSegment(payloadBase64);
  const expectedBuf = Buffer.from(expectedSig, 'utf-8');
  const providedBuf = Buffer.from(providedSig, 'utf-8');

  if (
    expectedBuf.length !== providedBuf.length ||
    !crypto.timingSafeEqual(expectedBuf, providedBuf)
  ) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(payloadBase64, 'base64url').toString('utf-8'),
    ) as Partial<FloorPlanTokenPayload>;

    if (
      typeof parsed.slug !== 'string' ||
      typeof parsed.leadId !== 'string' ||
      typeof parsed.exp !== 'number' ||
      !Number.isFinite(parsed.exp)
    ) {
      return null;
    }

    if (Date.now() > parsed.exp) {
      return null;
    }

    return {
      slug: parsed.slug,
      leadId: parsed.leadId,
      exp: parsed.exp,
    };
  } catch {
    return null;
  }
}
