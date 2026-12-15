var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_config = require("dotenv/config");
var import_express5 = __toESM(require("express"), 1);
var import_path6 = __toESM(require("path"), 1);

// server/middleware/security.ts
var WINDOW_MS = 15 * 60 * 1e3;
var MAX_REQUESTS_PER_WINDOW = 10;
var buckets = /* @__PURE__ */ new Map();
setInterval(() => {
  const now = Date.now();
  for (const [key, bucket] of buckets.entries()) {
    if (bucket.resetAt <= now) {
      buckets.delete(key);
    }
  }
}, 5 * 60 * 1e3).unref();
function securityHeaders(_req, res, next) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  res.setHeader("X-DNS-Prefetch-Control", "off");
  res.setHeader("Cross-Origin-Resource-Policy", "same-origin");
  next();
}
function enquiryRateLimiter(req, res, next) {
  const forwarded = req.headers["x-forwarded-for"];
  const ip = (typeof forwarded === "string" ? forwarded.split(",")[0].trim() : void 0) || req.socket.remoteAddress || "unknown";
  const now = Date.now();
  const current = buckets.get(ip);
  if (!current || current.resetAt <= now) {
    buckets.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    next();
    return;
  }
  if (current.count >= MAX_REQUESTS_PER_WINDOW) {
    const retryAfterSec = Math.ceil((current.resetAt - now) / 1e3);
    res.setHeader("Retry-After", String(retryAfterSec));
    res.status(429).json({
      ok: false,
      error: "Too many submissions from your network. Please wait a few minutes and try again."
    });
    return;
  }
  current.count += 1;
  next();
}

// server/routes/enquiries.ts
var import_express = require("express");

// server/controllers/enquiryController.ts
var import_crypto3 = __toESM(require("crypto"), 1);

// server/config/brochureMap.ts
var import_path = __toESM(require("path"), 1);
var BROCHURE_BASE_DIR = import_path.default.resolve(process.cwd(), "public", "brochures");
var BROCHURE_MAP = {
  "avr-aura": {
    slug: "avr-aura",
    projectName: "AVR Aura",
    relativePath: "aura/AVR-Aura-Brochure.pdf",
    downloadFilename: "AVR-Aura-Brochure.pdf"
  },
  "avr-lorex": {
    slug: "avr-lorex",
    projectName: "AVR Lorex",
    relativePath: "lorex/AVR-Lorex-Brochure.pdf",
    downloadFilename: "AVR-Lorex-Brochure.pdf"
  },
  "avr-luxe": {
    slug: "avr-luxe",
    projectName: "AVR Luxe",
    relativePath: "luxe/AVR-Luxe-Brochure.pdf",
    downloadFilename: "AVR-Luxe-Brochure.pdf"
  },
  "avr-vista": {
    slug: "avr-vista",
    projectName: "AVR Vista",
    relativePath: "vista/AVR-Vista-Brochure.pdf",
    downloadFilename: "AVR-Vista-Brochure.pdf"
  },
  "avr-grand": {
    slug: "avr-grand",
    projectName: "AVR Grand",
    relativePath: "grand/AVR-Grand-Brochure.pdf",
    downloadFilename: "AVR-Grand-Brochure.pdf"
  },
  "avr-pansy": {
    slug: "avr-pansy",
    projectName: "AVR Pansy",
    relativePath: "pansy/AVR-Pansy-Brochure.pdf",
    downloadFilename: "AVR-Pansy-Brochure.pdf"
  },
  "avr-malar-enclave": {
    slug: "avr-malar-enclave",
    projectName: "AVR Malar Enclave",
    relativePath: "malar-enclave/AVR-Malar-Enclave-Brochure.pdf",
    downloadFilename: "AVR-Malar-Enclave-Brochure.pdf"
  },
  "avr-duplex-villa": {
    slug: "avr-duplex-villa",
    projectName: "AVR Duplex Villa",
    relativePath: "duplex-villa/AVR-Duplex-Villa-Brochure.pdf",
    downloadFilename: "AVR-Duplex-Villa-Brochure.pdf"
  },
  "avr-paradise": {
    slug: "avr-paradise",
    projectName: "AVR Paradise",
    relativePath: "paradise/AVR-Paradise-Brochure.pdf",
    downloadFilename: "AVR-Paradise-Brochure.pdf"
  }
};
var VALID_PROJECT_SLUGS = /* @__PURE__ */ new Set([
  "corporate",
  "plots",
  "avr-enclave",
  ...Object.keys(BROCHURE_MAP)
]);

// server/config/floorPlanMap.ts
var import_path2 = __toESM(require("path"), 1);
var FLOOR_PLAN_BASE_DIR = import_path2.default.resolve(
  process.cwd(),
  "server",
  "private-assets",
  "floor-plans"
);
var FLOOR_PLAN_MAP = {
  "avr-grand": [
    {
      id: "floor-plan",
      label: "AVR Grand \u2014 Floor Plan",
      relativePath: "avr-grand/avr-grand-floor-plan.jpeg",
      mimeType: "image/jpeg"
    }
  ],
  "avr-pansy": [
    {
      id: "floor-plan",
      label: "AVR Pansy \u2014 Floor Plan",
      relativePath: "avr-pansy/avr-pansy-floor-plan.jpeg",
      mimeType: "image/jpeg"
    }
  ],
  "avr-lorex": [
    {
      id: "floor-plan",
      label: "AVR Lorex \u2014 Floor Plan",
      relativePath: "avr-lorex/avr-lorex-floor-plan.jpeg",
      mimeType: "image/jpeg"
    }
  ],
  "avr-aura": [
    {
      id: "floor-plan",
      label: "AVR Aura \u2014 Floor Plan",
      relativePath: "avr-aura/avr-aura-floor-plan.jpeg",
      mimeType: "image/jpeg"
    }
  ],
  "avr-luxe": [
    {
      id: "floor-plan",
      label: "AVR Luxe \u2014 Floor Plan",
      relativePath: "avr-luxe/avr-luxe-floor-plan.jpeg",
      mimeType: "image/jpeg"
    }
  ],
  "avr-malar-enclave": [
    {
      id: "floor-plan",
      label: "AVR Malar Enclave \u2014 Floor Plan",
      relativePath: "avr-malar-enclave/avr-malar-enclave-floor-plan.jpeg",
      mimeType: "image/jpeg"
    }
  ],
  "avr-enclave": [
    {
      id: "floor-plan",
      label: "AVR Enclave \u2014 Floor Plan",
      relativePath: "avr-enclave/avr-enclave-floor-plan.jpeg",
      mimeType: "image/jpeg"
    }
  ],
  "avr-duplex-villa": [
    {
      id: "villa-3a-ground-floor",
      label: "Villa 3A \u2014 Ground Floor",
      relativePath: "avr-duplex-villa/villa-3a-ground-floor.jpeg",
      mimeType: "image/jpeg"
    },
    {
      id: "villa-3a-first-floor",
      label: "Villa 3A \u2014 First Floor",
      relativePath: "avr-duplex-villa/villa-3a-first-floor.jpeg",
      mimeType: "image/jpeg"
    },
    {
      id: "villa-3a-second-floor",
      label: "Villa 3A \u2014 Second Floor",
      relativePath: "avr-duplex-villa/villa-3a-second-floor.jpeg",
      mimeType: "image/jpeg"
    }
  ],
  // Explicitly confirmed: no supplied floor plans yet
  "avr-vista": [],
  "avr-paradise": []
};
function getProjectFloorPlans(projectSlug) {
  return FLOOR_PLAN_MAP[projectSlug] ?? [];
}

// server/utils/floorPlanToken.ts
var import_crypto = __toESM(require("crypto"), 1);
var TOKEN_TTL_MS = 2 * 60 * 60 * 1e3;
var EPHEMERAL_FALLBACK_KEY = import_crypto.default.randomBytes(32);
function getSigningKey() {
  const configured = process.env.FLOOR_PLAN_TOKEN_SECRET?.trim();
  if (configured && configured.length >= 16) {
    return import_crypto.default.createHash("sha256").update(configured).digest();
  }
  return EPHEMERAL_FALLBACK_KEY;
}
function signSegment(payloadBase64) {
  return import_crypto.default.createHmac("sha256", getSigningKey()).update(payloadBase64).digest("base64url");
}
function createFloorPlanAccessToken(projectSlug, leadId) {
  const exp = Date.now() + TOKEN_TTL_MS;
  const payload = {
    slug: projectSlug,
    leadId,
    exp
  };
  const payloadBase64 = Buffer.from(JSON.stringify(payload), "utf-8").toString("base64url");
  const signature = signSegment(payloadBase64);
  return {
    token: `${payloadBase64}.${signature}`,
    expiresAt: new Date(exp).toISOString()
  };
}
function verifyFloorPlanAccessToken(token) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payloadBase64, providedSig] = parts;
  if (!payloadBase64 || !providedSig) return null;
  const expectedSig = signSegment(payloadBase64);
  const expectedBuf = Buffer.from(expectedSig, "utf-8");
  const providedBuf = Buffer.from(providedSig, "utf-8");
  if (expectedBuf.length !== providedBuf.length || !import_crypto.default.timingSafeEqual(expectedBuf, providedBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(
      Buffer.from(payloadBase64, "base64url").toString("utf-8")
    );
    if (typeof parsed.slug !== "string" || typeof parsed.leadId !== "string" || typeof parsed.exp !== "number" || !Number.isFinite(parsed.exp)) {
      return null;
    }
    if (Date.now() > parsed.exp) {
      return null;
    }
    return {
      slug: parsed.slug,
      leadId: parsed.leadId,
      exp: parsed.exp
    };
  } catch {
    return null;
  }
}

// server/database/leadStore.ts
var import_fs = __toESM(require("fs"), 1);
var import_path3 = __toESM(require("path"), 1);
var import_crypto2 = __toESM(require("crypto"), 1);
var import_pg = require("pg");
var LOCAL_DATA_DIR = import_path3.default.resolve(process.cwd(), "data");
var LOCAL_LEADS_FILE = import_path3.default.resolve(LOCAL_DATA_DIR, "leads.json");
var pgPool = null;
var pgInitialized = false;
function getPgPool() {
  const dbUrl = process.env.DATABASE_URL?.trim();
  if (!dbUrl) return null;
  if (!pgPool) {
    const useSsl = dbUrl.includes("sslmode=require") || dbUrl.includes("supabase.co") || process.env.NODE_ENV === "production";
    pgPool = new import_pg.Pool({
      connectionString: dbUrl,
      ssl: useSsl ? { rejectUnauthorized: false } : void 0,
      max: 10,
      idleTimeoutMillis: 3e4
    });
  }
  return pgPool;
}
async function ensurePgSchema(pool) {
  if (pgInitialized) return;
  await pool.query(`
    CREATE TABLE IF NOT EXISTS avr_leads (
      id TEXT PRIMARY KEY,
      full_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      project_slug TEXT NOT NULL,
      project_name TEXT NOT NULL,
      originating_page TEXT NOT NULL,
      action_source TEXT NOT NULL CHECK (action_source IN ('enquiry', 'brochure_download', 'floor_plan_view')),
      message TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    ALTER TABLE avr_leads DROP CONSTRAINT IF EXISTS avr_leads_action_source_check;
    ALTER TABLE avr_leads
      ADD CONSTRAINT avr_leads_action_source_check
      CHECK (action_source IN ('enquiry', 'brochure_download', 'floor_plan_view'));
    CREATE INDEX IF NOT EXISTS idx_avr_leads_project_slug ON avr_leads (project_slug);
    CREATE INDEX IF NOT EXISTS idx_avr_leads_created_at ON avr_leads (created_at DESC);
  `);
  pgInitialized = true;
}
function readLocalLeads() {
  if (!import_fs.default.existsSync(LOCAL_LEADS_FILE)) {
    return [];
  }
  try {
    const raw = import_fs.default.readFileSync(LOCAL_LEADS_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
function writeLocalLeads(leads) {
  import_fs.default.mkdirSync(LOCAL_DATA_DIR, { recursive: true });
  const tempFile = `${LOCAL_LEADS_FILE}.${import_crypto2.default.randomBytes(6).toString("hex")}.tmp`;
  import_fs.default.writeFileSync(tempFile, JSON.stringify(leads, null, 2), "utf-8");
  import_fs.default.renameSync(tempFile, LOCAL_LEADS_FILE);
}
function getStorageMode() {
  return process.env.DATABASE_URL?.trim() ? "postgresql" : "local_development_file";
}
async function saveLead(input) {
  const record = {
    id: import_crypto2.default.randomUUID(),
    fullName: input.fullName,
    phone: input.phone,
    email: input.email,
    projectSlug: input.projectSlug,
    projectName: input.projectName,
    originatingPage: input.originatingPage,
    actionSource: input.actionSource,
    message: input.message ?? "",
    createdAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  const pool = getPgPool();
  if (pool) {
    await ensurePgSchema(pool);
    await pool.query(
      `INSERT INTO avr_leads
        (id, full_name, phone, email, project_slug, project_name, originating_page, action_source, message, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
      [
        record.id,
        record.fullName,
        record.phone,
        record.email,
        record.projectSlug,
        record.projectName,
        record.originatingPage,
        record.actionSource,
        record.message,
        record.createdAt
      ]
    );
    return record;
  }
  const existing = readLocalLeads();
  existing.unshift(record);
  writeLocalLeads(existing);
  return record;
}
async function listLeads(limit = 100) {
  const safeLimit = Math.min(Math.max(Number(limit) || 50, 1), 500);
  const pool = getPgPool();
  if (pool) {
    await ensurePgSchema(pool);
    const result = await pool.query(
      `SELECT id, full_name, phone, email, project_slug, project_name, originating_page, action_source, message, created_at
       FROM avr_leads
       ORDER BY created_at DESC
       LIMIT $1`,
      [safeLimit]
    );
    return result.rows.map((row) => ({
      id: row.id,
      fullName: row.full_name,
      phone: row.phone,
      email: row.email,
      projectSlug: row.project_slug,
      projectName: row.project_name,
      originatingPage: row.originating_page,
      actionSource: row.action_source,
      message: row.message,
      createdAt: new Date(row.created_at).toISOString()
    }));
  }
  return readLocalLeads().slice(0, safeLimit);
}

// server/controllers/enquiryController.ts
var PROJECT_NAME_BY_SLUG = {
  corporate: "AVR HOMES Corporate",
  plots: "AVR HOMES \u2014 Residential Plots Across Chennai",
  "avr-enclave": "AVR Enclave",
  ...Object.fromEntries(
    Object.values(BROCHURE_MAP).map((item) => [item.slug, item.projectName])
  )
};
var EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function sanitizeText(value, maxLength) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001F\u007F]/g, "").replace(/[<>]/g, "").trim().slice(0, maxLength);
}
function sanitizePhone(value) {
  if (typeof value !== "string") return "";
  return value.replace(/[^\d+\-\s()]/g, "").trim().slice(0, 20);
}
function sanitizePagePath(value) {
  const cleaned = sanitizeText(value, 200);
  if (!cleaned.startsWith("/")) return "/";
  return cleaned.replace(/[^a-zA-Z0-9/_-]/g, "");
}
async function createEnquiryHandler(req, res) {
  try {
    const body = req.body ?? {};
    if (typeof body.companyWebsite === "string" && body.companyWebsite.trim().length > 0) {
      res.status(400).json({ ok: false, error: "Spam check failed. Please submit the form normally." });
      return;
    }
    if (typeof body.formOpenedAt === "number" && Number.isFinite(body.formOpenedAt)) {
      const elapsedMs = Date.now() - body.formOpenedAt;
      if (elapsedMs >= 0 && elapsedMs < 800) {
        res.status(400).json({ ok: false, error: "Submission was too fast. Please review your details and submit again." });
        return;
      }
    }
    const fullName = sanitizeText(body.fullName, 100);
    const phone = sanitizePhone(body.phone);
    const email = sanitizeText(body.email, 160).toLowerCase();
    const projectSlug = sanitizeText(body.projectSlug, 60).toLowerCase();
    const originatingPage = sanitizePagePath(body.originatingPage);
    const rawAction = sanitizeText(body.actionSource, 30);
    const actionSource = rawAction === "brochure_download" ? "brochure_download" : rawAction === "floor_plan_view" ? "floor_plan_view" : "enquiry";
    const message = sanitizeText(body.message, 500);
    const fieldErrors = {};
    if (fullName.length < 2) {
      fieldErrors.fullName = "Please enter your full name (at least 2 characters).";
    }
    const digitCount = phone.replace(/\D/g, "").length;
    if (digitCount < 10 || digitCount > 15) {
      fieldErrors.phone = "Please enter a valid 10-digit phone number.";
    }
    if (!EMAIL_REGEX.test(email)) {
      fieldErrors.email = "Please enter a valid email address.";
    }
    if (!VALID_PROJECT_SLUGS.has(projectSlug)) {
      fieldErrors.projectSlug = "Invalid project selection.";
    }
    if (actionSource === "brochure_download" && !BROCHURE_MAP[projectSlug]) {
      fieldErrors.projectSlug = "A valid project must be selected to download a project brochure.";
    }
    const projectFloorPlans = actionSource === "floor_plan_view" ? getProjectFloorPlans(projectSlug) : [];
    if (actionSource === "floor_plan_view" && projectFloorPlans.length === 0) {
      fieldErrors.projectSlug = "Floor plans are not currently available for the selected project.";
    }
    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        error: "Please check the highlighted fields and try again.",
        fieldErrors
      });
      return;
    }
    const projectName = PROJECT_NAME_BY_SLUG[projectSlug] ?? "AVR HOMES Corporate";
    const saved = await saveLead({
      fullName,
      phone,
      email,
      projectSlug,
      projectName,
      originatingPage,
      actionSource,
      message
    });
    const brochure = actionSource === "brochure_download" ? BROCHURE_MAP[projectSlug] : void 0;
    let floorPlanAccess = null;
    if (actionSource === "floor_plan_view" && projectFloorPlans.length > 0) {
      const issued = createFloorPlanAccessToken(projectSlug, saved.id);
      floorPlanAccess = {
        projectSlug,
        token: issued.token,
        expiresAt: issued.expiresAt,
        plans: projectFloorPlans.map((plan) => ({
          id: plan.id,
          label: plan.label,
          endpoint: `/api/floor-plans/${projectSlug}/${plan.id}`
        }))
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
      floorPlanAccess
    });
  } catch (err) {
    console.error("[AVR HOMES] Failed to persist enquiry:", err);
    res.status(500).json({
      ok: false,
      error: "Unable to save your request right now. Please try again or call +91 73972 87999."
    });
  }
}
async function listEnquiriesHandler(req, res) {
  const configuredPasscode = process.env.LEAD_ADMIN_PASSCODE?.trim();
  if (!configuredPasscode) {
    res.status(503).json({
      ok: false,
      error: "Lead export endpoint is disabled until LEAD_ADMIN_PASSCODE is configured on the server."
    });
    return;
  }
  const authHeader = req.headers.authorization ?? "";
  const provided = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  const expectedBuf = Buffer.from(configuredPasscode);
  const providedBuf = Buffer.from(provided);
  const valid = expectedBuf.length === providedBuf.length && import_crypto3.default.timingSafeEqual(expectedBuf, providedBuf);
  if (!valid) {
    res.status(401).json({ ok: false, error: "Unauthorized." });
    return;
  }
  try {
    const leads = await listLeads(100);
    res.json({
      ok: true,
      storageMode: getStorageMode(),
      count: leads.length,
      leads
    });
  } catch (err) {
    console.error("[AVR HOMES] Failed to query leads:", err);
    res.status(500).json({ ok: false, error: "Unable to query stored enquiries." });
  }
}

// server/routes/enquiries.ts
var router = (0, import_express.Router)();
router.post("/", enquiryRateLimiter, createEnquiryHandler);
router.get("/", listEnquiriesHandler);
var enquiries_default = router;

// server/routes/brochures.ts
var import_fs2 = __toESM(require("fs"), 1);
var import_path4 = __toESM(require("path"), 1);
var import_express2 = require("express");
var router2 = (0, import_express2.Router)();
router2.get("/:slug", (req, res) => {
  const slug = String(req.params.slug ?? "").trim().toLowerCase();
  const record = BROCHURE_MAP[slug];
  if (!record) {
    res.status(404).json({ ok: false, error: "Requested project brochure was not found." });
    return;
  }
  const resolvedPath = import_path4.default.resolve(BROCHURE_BASE_DIR, record.relativePath);
  if (!resolvedPath.startsWith(BROCHURE_BASE_DIR + import_path4.default.sep)) {
    res.status(403).json({ ok: false, error: "Forbidden path." });
    return;
  }
  if (!import_fs2.default.existsSync(resolvedPath)) {
    res.status(404).json({ ok: false, error: "Brochure file is currently unavailable." });
    return;
  }
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `attachment; filename="${record.downloadFilename}"`);
  res.setHeader("Cache-Control", "public, max-age=86400");
  res.sendFile(resolvedPath);
});
var brochures_default = router2;

// server/routes/floorPlans.ts
var import_fs3 = __toESM(require("fs"), 1);
var import_path5 = __toESM(require("path"), 1);
var import_express3 = require("express");
var router3 = (0, import_express3.Router)();
router3.get("/:slug/:planId", (req, res) => {
  const slug = String(req.params.slug ?? "").trim().toLowerCase();
  const planId = String(req.params.planId ?? "").trim().toLowerCase();
  const authHeader = req.headers.authorization ?? "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  const payload = verifyFloorPlanAccessToken(token);
  if (!payload) {
    res.status(401).json({
      ok: false,
      error: "Please submit the enquiry form to view floor plans for this project."
    });
    return;
  }
  if (payload.slug !== slug) {
    res.status(403).json({
      ok: false,
      error: "Access token is not valid for the requested project."
    });
    return;
  }
  const plans = getProjectFloorPlans(slug);
  const record = plans.find((item) => item.id === planId);
  if (!record) {
    res.status(404).json({ ok: false, error: "Requested floor plan was not found." });
    return;
  }
  const resolvedPath = import_path5.default.resolve(FLOOR_PLAN_BASE_DIR, record.relativePath);
  if (!resolvedPath.startsWith(FLOOR_PLAN_BASE_DIR + import_path5.default.sep)) {
    res.status(403).json({ ok: false, error: "Forbidden path." });
    return;
  }
  if (!import_fs3.default.existsSync(resolvedPath)) {
    res.status(404).json({ ok: false, error: "Floor plan file is currently unavailable." });
    return;
  }
  res.setHeader("Content-Type", record.mimeType);
  res.setHeader("Cache-Control", "private, no-store, max-age=0");
  res.setHeader("Content-Disposition", "inline");
  res.sendFile(resolvedPath);
});
var floorPlans_default = router3;

// server/routes/googleReviews.ts
var import_express4 = require("express");
var VERIFIED_AVR_HOMES_PLACE_ID = (process.env.GOOGLE_PLACES_AVR_HOMES_ID || "").trim() || "ChIJC0X0v-ZjUjoRE5v4clWgfVA";
var VERIFIED_GOOGLE_MAPS_URL = "https://maps.google.com/?cid=5799968183984626451";
var PLACES_FIELD_MASK = [
  "id",
  "displayName",
  "formattedAddress",
  "rating",
  "userRatingCount",
  "reviews",
  "googleMapsUri",
  "googleMapsLinks"
].join(",");
var MEMORY_CACHE_TTL_MS = 10 * 60 * 1e3;
var GBP_PAGE_SIZE = 50;
var GBP_MAX_PAGES = 40;
var SAFE_RESOURCE_ID_RE = /^[a-zA-Z0-9_-]{1,128}$/;
var cachedPayload = null;
var inFlightFetch = null;
var cachedOAuthToken = null;
var ReviewsApiError = class extends Error {
  constructor(message, statusCode, code) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
};
function parseStarRating(value) {
  if (typeof value === "number" && Number.isFinite(value)) {
    return Math.round(value);
  }
  switch (value) {
    case "FIVE":
      return 5;
    case "FOUR":
      return 4;
    case "THREE":
      return 3;
    case "TWO":
      return 2;
    case "ONE":
      return 1;
    default:
      return 0;
  }
}
function sanitizeHttpsUrl(raw) {
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    return parsed.protocol === "https:" ? parsed.toString() : null;
  } catch {
    return null;
  }
}
function getGbpOAuthEnvConfig() {
  const clientId = (process.env.GOOGLE_GBP_CLIENT_ID || "").trim();
  const clientSecret = (process.env.GOOGLE_GBP_CLIENT_SECRET || "").trim();
  const refreshToken = (process.env.GOOGLE_GBP_REFRESH_TOKEN || "").trim();
  const accountId = (process.env.GOOGLE_GBP_ACCOUNT_ID || "").trim();
  const locationId = (process.env.GOOGLE_GBP_LOCATION_ID || "").trim();
  const hasOAuth = Boolean(clientId && clientSecret && refreshToken);
  return { clientId, clientSecret, refreshToken, accountId, locationId, hasOAuth };
}
async function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
async function fetchWithRetry(url, init, maxRetries = 2) {
  let attempt = 0;
  while (true) {
    const response = await fetch(url, init);
    if ((response.status === 429 || response.status === 503) && attempt < maxRetries) {
      const retryAfterHeader = response.headers.get("retry-after");
      const retrySec = retryAfterHeader ? Number(retryAfterHeader) : NaN;
      const delayMs = Number.isFinite(retrySec) && retrySec > 0 ? Math.min(retrySec * 1e3, 4e3) : 600 * Math.pow(2, attempt);
      attempt += 1;
      await sleep(delayMs);
      continue;
    }
    return response;
  }
}
async function getGbpAccessToken(clientId, clientSecret, refreshToken) {
  if (cachedOAuthToken && cachedOAuthToken.expiresAt > Date.now()) {
    return cachedOAuthToken.accessToken;
  }
  const body = new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
    refresh_token: refreshToken,
    grant_type: "refresh_token"
  });
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString()
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json.access_token) {
    throw new ReviewsApiError(
      json.error_description || json.error || "Google Business Profile OAuth token refresh failed.",
      401,
      "GBP_OAUTH_FAILED"
    );
  }
  const ttlMs = Math.max(60, (json.expires_in ?? 3600) - 60) * 1e3;
  cachedOAuthToken = {
    accessToken: json.access_token,
    expiresAt: Date.now() + ttlMs
  };
  return json.access_token;
}
async function resolveGbpAccountAndLocation(accessToken, configuredAccountId, configuredLocationId) {
  const cleanId = (raw, prefix) => raw.replace(new RegExp(`^${prefix}/`), "").trim();
  let accountId = cleanId(configuredAccountId, "accounts");
  let locationId = cleanId(configuredLocationId, "locations");
  if (!accountId) {
    const accRes = await fetchWithRetry("https://mybusinessaccountmanagement.googleapis.com/v1/accounts", {
      method: "GET",
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    const accData = await accRes.json().catch(() => ({}));
    if (!accRes.ok || !accData.accounts?.length) {
      throw new ReviewsApiError(
        "No authorized Google Business Profile accounts were found for these OAuth credentials.",
        403,
        "GBP_ACCOUNT_NOT_FOUND"
      );
    }
    accountId = cleanId(accData.accounts[0].name || "", "accounts");
  }
  if (!SAFE_RESOURCE_ID_RE.test(accountId)) {
    throw new ReviewsApiError("Invalid Google Business Profile account ID.", 400, "GBP_INVALID_ID");
  }
  if (!locationId) {
    const locUrl = `https://mybusinessbusinessinformation.googleapis.com/v1/accounts/${encodeURIComponent(accountId)}/locations?readMask=name,title,metadata`;
    const locRes = await fetchWithRetry(locUrl, {
      method: "GET",
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    const locData = await locRes.json().catch(() => ({}));
    const matched = (locData.locations || []).find(
      (loc) => loc.metadata?.placeId === VERIFIED_AVR_HOMES_PLACE_ID || (loc.title || "").toLowerCase().includes("avr homes")
    );
    if (!matched?.name) {
      throw new ReviewsApiError(
        "Verified AVR Homes location could not be matched under the authorized Google Business Profile account.",
        404,
        "GBP_LOCATION_NOT_FOUND"
      );
    }
    locationId = cleanId(matched.name, "locations");
  }
  if (!SAFE_RESOURCE_ID_RE.test(locationId)) {
    throw new ReviewsApiError("Invalid Google Business Profile location ID.", 400, "GBP_INVALID_ID");
  }
  return { accountId, locationId };
}
async function aggregatePaginatedGbpReviews(fetchPage) {
  const seenReviewIds = /* @__PURE__ */ new Set();
  const seenPageTokens = /* @__PURE__ */ new Set();
  let nextPageToken = void 0;
  let pagesRetrieved = 0;
  let overallRating = null;
  let totalReviewCount = null;
  let retrievedReviewCount = 0;
  let fiveStarRetrievedCount = 0;
  let fourStarRetrievedCount = 0;
  let excludedLowerStarCount = 0;
  let duplicateReviewsRemoved = 0;
  const eligibleReviews = [];
  while (pagesRetrieved < GBP_MAX_PAGES) {
    const page = await fetchPage(nextPageToken);
    pagesRetrieved += 1;
    if (typeof page.averageRating === "number") {
      overallRating = page.averageRating;
    }
    if (typeof page.totalReviewCount === "number") {
      totalReviewCount = page.totalReviewCount;
    }
    const items = Array.isArray(page.reviews) ? page.reviews : [];
    for (const item of items) {
      const uniqueKey = (item.reviewId || item.name || "").trim();
      if (uniqueKey) {
        if (seenReviewIds.has(uniqueKey)) {
          duplicateReviewsRemoved += 1;
          continue;
        }
        seenReviewIds.add(uniqueKey);
      }
      retrievedReviewCount += 1;
      const numericRating = parseStarRating(item.starRating);
      if (numericRating === 5) {
        fiveStarRetrievedCount += 1;
      } else if (numericRating === 4) {
        fourStarRetrievedCount += 1;
      } else {
        excludedLowerStarCount += 1;
        continue;
      }
      const reviewText = (item.comment || "").trim();
      if (!reviewText) {
        continue;
      }
      const authorName = item.reviewer?.isAnonymous ? "Google Reviewer" : item.reviewer?.displayName?.trim() || "Google Reviewer";
      eligibleReviews.push({
        id: uniqueKey || `gbp-review-${retrievedReviewCount}`,
        rating: numericRating,
        text: reviewText,
        authorName,
        authorUri: null,
        publishTime: item.updateTime || item.createTime || null,
        relativePublishTimeDescription: null,
        googleMapsUri: VERIFIED_GOOGLE_MAPS_URL
      });
    }
    const upcomingToken = (page.nextPageToken || "").trim();
    if (!upcomingToken || seenPageTokens.has(upcomingToken)) {
      break;
    }
    seenPageTokens.add(upcomingToken);
    nextPageToken = upcomingToken;
  }
  return {
    ok: true,
    source: "google_business_profile_api",
    gbpAuthorized: true,
    placeId: VERIFIED_AVR_HOMES_PLACE_ID,
    businessName: "AVR Homes",
    formattedAddress: "HIG 1st Floor, No:192, 7th Cross St, Mogappair West, Nolambur, Mogappair, Chennai, Tamil Nadu 600095, India",
    overallRating,
    totalReviewCount,
    pagesRetrieved,
    retrievedReviewCount,
    fiveStarRetrievedCount,
    fourStarRetrievedCount,
    excludedLowerStarCount,
    duplicateReviewsRemoved,
    displayedReviewCount: eligibleReviews.length,
    googleMapsUri: VERIFIED_GOOGLE_MAPS_URL,
    reviewsUri: VERIFIED_GOOGLE_MAPS_URL,
    limitationNote: null,
    reviews: eligibleReviews,
    fetchedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
}
async function fetchAllViaGoogleBusinessProfileApi() {
  const { clientId, clientSecret, refreshToken, accountId: envAcc, locationId: envLoc } = getGbpOAuthEnvConfig();
  const accessToken = await getGbpAccessToken(clientId, clientSecret, refreshToken);
  const { accountId, locationId } = await resolveGbpAccountAndLocation(
    accessToken,
    envAcc,
    envLoc
  );
  return aggregatePaginatedGbpReviews(async (pageToken) => {
    const params = new URLSearchParams({
      pageSize: String(GBP_PAGE_SIZE)
    });
    if (pageToken) {
      params.set("pageToken", pageToken);
    }
    const url = `https://mybusiness.googleapis.com/v4/accounts/${encodeURIComponent(
      accountId
    )}/locations/${encodeURIComponent(locationId)}/reviews?${params.toString()}`;
    const response = await fetchWithRetry(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/json"
      }
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new ReviewsApiError(
        data?.error?.message || `Google Business Profile API error (${response.status}).`,
        response.status === 429 ? 429 : response.status >= 500 ? 502 : response.status,
        data?.error?.status || "GBP_API_ERROR"
      );
    }
    return data;
  });
}
async function fetchFallbackViaPlacesApi(apiKey, limitationNote) {
  const endpoint = `https://places.googleapis.com/v1/places/${encodeURIComponent(
    VERIFIED_AVR_HOMES_PLACE_ID
  )}?languageCode=en`;
  const response = await fetchWithRetry(endpoint, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": apiKey,
      "X-Goog-FieldMask": PLACES_FIELD_MASK,
      "X-Goog-Maps-Solution-ID": "gmp_mcp_codeassist_v1_aistudio"
    }
  });
  const raw = await response.json().catch(() => ({}));
  if (!response.ok) {
    const apiStatus = raw?.error?.status || "";
    const isQuota = response.status === 429 || apiStatus === "RESOURCE_EXHAUSTED" || (raw?.error?.message || "").toLowerCase().includes("quota");
    if (isQuota) {
      throw new ReviewsApiError(
        "Google Places API quota limit reached.",
        429,
        "QUOTA_EXHAUSTED"
      );
    }
    throw new ReviewsApiError(
      raw?.error?.message || `Google Places API request failed with status ${response.status}.`,
      response.status >= 500 ? 502 : response.status,
      apiStatus || "PLACES_API_ERROR"
    );
  }
  const rawReviews = Array.isArray(raw.reviews) ? raw.reviews : [];
  const seenIds = /* @__PURE__ */ new Set();
  let retrievedReviewCount = 0;
  let fiveStarRetrievedCount = 0;
  let fourStarRetrievedCount = 0;
  let excludedLowerStarCount = 0;
  let duplicateReviewsRemoved = 0;
  const filteredReviews = [];
  for (let i = 0; i < rawReviews.length; i++) {
    const item = rawReviews[i];
    const key = (item.name || "").trim();
    if (key) {
      if (seenIds.has(key)) {
        duplicateReviewsRemoved += 1;
        continue;
      }
      seenIds.add(key);
    }
    retrievedReviewCount += 1;
    const numericRating = typeof item.rating === "number" ? item.rating : 0;
    if (numericRating === 5) {
      fiveStarRetrievedCount += 1;
    } else if (numericRating === 4) {
      fourStarRetrievedCount += 1;
    } else {
      excludedLowerStarCount += 1;
      continue;
    }
    const reviewText = (item.text?.text ?? item.originalText?.text ?? "").trim();
    if (!reviewText) continue;
    filteredReviews.push({
      id: key || `google-review-${i}`,
      rating: numericRating,
      text: reviewText,
      authorName: item.authorAttribution?.displayName?.trim() || "Google Reviewer",
      authorUri: sanitizeHttpsUrl(item.authorAttribution?.uri),
      publishTime: item.publishTime || null,
      relativePublishTimeDescription: item.relativePublishTimeDescription || null,
      googleMapsUri: sanitizeHttpsUrl(item.googleMapsUri)
    });
  }
  const googleMapsUri = sanitizeHttpsUrl(raw.googleMapsLinks?.placeUri) || sanitizeHttpsUrl(raw.googleMapsUri) || VERIFIED_GOOGLE_MAPS_URL;
  const reviewsUri = sanitizeHttpsUrl(raw.googleMapsLinks?.reviewsUri) || googleMapsUri || VERIFIED_GOOGLE_MAPS_URL;
  return {
    ok: true,
    source: "places_api_fallback",
    gbpAuthorized: false,
    placeId: raw.id || VERIFIED_AVR_HOMES_PLACE_ID,
    businessName: raw.displayName?.text || "AVR Homes",
    formattedAddress: raw.formattedAddress || "",
    overallRating: typeof raw.rating === "number" ? raw.rating : null,
    totalReviewCount: typeof raw.userRatingCount === "number" ? raw.userRatingCount : null,
    pagesRetrieved: 1,
    retrievedReviewCount,
    fiveStarRetrievedCount,
    fourStarRetrievedCount,
    excludedLowerStarCount,
    duplicateReviewsRemoved,
    displayedReviewCount: filteredReviews.length,
    googleMapsUri,
    reviewsUri,
    limitationNote,
    reviews: filteredReviews,
    fetchedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
}
async function resolveReviewsPayload() {
  const gbpConfig = getGbpOAuthEnvConfig();
  const placesApiKey = (process.env.GOOGLE_MAPS_API_KEY || process.env.VITE_GOOGLE_MAPS_API_KEY || "").trim();
  if (gbpConfig.hasOAuth) {
    try {
      return await fetchAllViaGoogleBusinessProfileApi();
    } catch (gbpErr) {
      const reason = gbpErr instanceof Error ? gbpErr.message : "Google Business Profile API request failed.";
      console.error("[AVR HOMES] GBP API error, falling back to Places API:", reason);
      if (placesApiKey) {
        return fetchFallbackViaPlacesApi(
          placesApiKey,
          "Google Business Profile API authorization is currently unavailable; displaying the reviews permitted by Google Places API."
        );
      }
      throw gbpErr;
    }
  }
  if (!placesApiKey) {
    throw new ReviewsApiError(
      "Neither Google Business Profile OAuth credentials nor a Google Places API key is configured on the server.",
      503,
      "API_KEY_MISSING"
    );
  }
  return fetchFallbackViaPlacesApi(
    placesApiKey,
    "Google Business Profile API OAuth credentials (business.manage scope) are not yet configured on the server; displaying the 5 reviews currently permitted by Google Places API."
  );
}
var router4 = (0, import_express4.Router)();
router4.get("/", async (_req, res) => {
  res.setHeader("Cache-Control", "public, max-age=300");
  const now = Date.now();
  if (cachedPayload && cachedPayload.expiresAt > now) {
    res.json(cachedPayload.data);
    return;
  }
  try {
    if (!inFlightFetch) {
      inFlightFetch = resolveReviewsPayload().finally(() => {
        inFlightFetch = null;
      });
    }
    const payload = await inFlightFetch;
    cachedPayload = {
      data: payload,
      expiresAt: Date.now() + MEMORY_CACHE_TTL_MS
    };
    res.json(payload);
  } catch (err) {
    if (err instanceof ReviewsApiError) {
      res.status(err.statusCode).json({
        ok: false,
        code: err.code,
        error: err.message,
        googleMapsUri: VERIFIED_GOOGLE_MAPS_URL
      });
      return;
    }
    console.error("[AVR HOMES] Google reviews route error:", err);
    res.status(502).json({
      ok: false,
      code: "UPSTREAM_ERROR",
      error: "Unable to retrieve live Google reviews at the moment.",
      googleMapsUri: VERIFIED_GOOGLE_MAPS_URL
    });
  }
});
var googleReviews_default = router4;

// server.ts
var rawPort = process.env.PORT?.trim();
var PORT = rawPort ? /^\d+$/.test(rawPort) ? Number(rawPort) : rawPort : 3e3;
var isBundledServer = Boolean(
  true
);
var isProduction = process.env.NODE_ENV === "production" || isBundledServer && process.env.NODE_ENV !== "development";
async function startServer() {
  const app = (0, import_express5.default)();
  app.set("trust proxy", 1);
  app.disable("x-powered-by");
  app.use(securityHeaders);
  app.use(import_express5.default.json({ limit: "32kb" }));
  app.get("/api/health", (_req, res) => {
    res.json({
      ok: true,
      service: "avr-homes-ecosystem",
      storageMode: getStorageMode()
    });
  });
  app.get("/api/maps/client-config", (_req, res) => {
    res.setHeader("Cache-Control", "no-store");
    res.json({
      apiKey: process.env.VITE_GOOGLE_MAPS_API_KEY || process.env.GOOGLE_MAPS_API_KEY || "",
      mapId: process.env.VITE_GOOGLE_MAPS_MAP_ID || "DEMO_MAP_ID"
    });
  });
  app.use("/api/google-reviews", googleReviews_default);
  app.use("/api/enquiries", enquiries_default);
  app.use("/api/brochures", brochures_default);
  app.use("/api/floor-plans", floorPlans_default);
  if (isProduction) {
    const distDir = import_path6.default.resolve(process.cwd(), "dist");
    app.use(
      import_express5.default.static(distDir, {
        maxAge: "7d",
        setHeaders: (res, filePath) => {
          if (filePath.endsWith(".html")) {
            res.setHeader("Cache-Control", "no-cache");
          } else if (filePath.includes(`${import_path6.default.sep}videos${import_path6.default.sep}`)) {
            res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
          }
        }
      })
    );
    app.get("*", (_req, res) => {
      res.sendFile(import_path6.default.join(distDir, "index.html"));
    });
  } else {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  }
  const onListen = () => {
    const endpoint = typeof PORT === "number" ? `http://0.0.0.0:${PORT}` : PORT;
    console.log(
      `[AVR HOMES] Server listening on ${endpoint} (${isProduction ? "production" : "development"}, leads: ${getStorageMode()})`
    );
  };
  if (typeof PORT === "number") {
    app.listen(PORT, "0.0.0.0", onListen);
  } else {
    app.listen(PORT, onListen);
  }
}
startServer().catch((err) => {
  console.error("[AVR HOMES] Fatal server startup error:", err);
  process.exit(1);
});
