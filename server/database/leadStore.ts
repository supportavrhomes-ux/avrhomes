import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { Pool } from 'pg';

export type ActionSource = 'enquiry' | 'brochure_download' | 'floor_plan_view';

export interface LeadRecord {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  projectSlug: string;
  projectName: string;
  originatingPage: string;
  actionSource: ActionSource;
  message: string;
  createdAt: string;
}

export interface NewLeadInput {
  fullName: string;
  phone: string;
  email: string;
  projectSlug: string;
  projectName: string;
  originatingPage: string;
  actionSource: ActionSource;
  message?: string;
}

const LOCAL_DATA_DIR = path.resolve(process.cwd(), 'data');
const LOCAL_LEADS_FILE = path.resolve(LOCAL_DATA_DIR, 'leads.json');

let pgPool: Pool | null = null;
let pgInitialized = false;

function getPgPool(): Pool | null {
  const dbUrl = process.env.DATABASE_URL?.trim();
  if (!dbUrl) return null;

  if (!pgPool) {
    try {
      const useSsl =
        dbUrl.includes('sslmode=require') ||
        dbUrl.includes('supabase.co') ||
        process.env.NODE_ENV === 'production';
      pgPool = new Pool({
        connectionString: dbUrl,
        ssl: useSsl ? { rejectUnauthorized: false } : undefined,
        max: 10,
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 3000,
      });
    } catch (err) {
      console.warn('[AI Studio] PostgreSQL pool init failed — using local fallback:', err);
      return null;
    }
  }
  return pgPool;
}

async function ensurePgSchema(pool: Pool): Promise<void> {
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

function readLocalLeads(): LeadRecord[] {
  if (!fs.existsSync(LOCAL_LEADS_FILE)) {
    return [];
  }
  try {
    const raw = fs.readFileSync(LOCAL_LEADS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalLeads(leads: LeadRecord[]): void {
  fs.mkdirSync(LOCAL_DATA_DIR, { recursive: true });
  const tempFile = `${LOCAL_LEADS_FILE}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  fs.writeFileSync(tempFile, JSON.stringify(leads, null, 2), 'utf-8');
  fs.renameSync(tempFile, LOCAL_LEADS_FILE);
}

export function getStorageMode(): 'postgresql' | 'local_development_file' {
  return process.env.DATABASE_URL?.trim() ? 'postgresql' : 'local_development_file';
}

export async function saveLead(input: NewLeadInput): Promise<LeadRecord> {
  const record: LeadRecord = {
    id: crypto.randomUUID(),
    fullName: input.fullName,
    phone: input.phone,
    email: input.email,
    projectSlug: input.projectSlug,
    projectName: input.projectName,
    originatingPage: input.originatingPage,
    actionSource: input.actionSource,
    message: input.message ?? '',
    createdAt: new Date().toISOString(),
  };

  const pool = getPgPool();
  if (pool) {
    try {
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
          record.createdAt,
        ],
      );
      return record;
    } catch (err) {
      console.warn('[AI Studio] PostgreSQL saveLead failed — falling back to local store:', err);
    }
  }

  const existing = readLocalLeads();
  existing.unshift(record);
  writeLocalLeads(existing);
  return record;
}

export async function listLeads(limit = 100): Promise<LeadRecord[]> {
  const safeLimit = Math.min(Math.max(Number(limit) || 50, 1), 500);
  const pool = getPgPool();
  if (pool) {
    try {
      await ensurePgSchema(pool);
      const result = await pool.query(
        `SELECT id, full_name, phone, email, project_slug, project_name, originating_page, action_source, message, created_at
         FROM avr_leads
         ORDER BY created_at DESC
         LIMIT $1`,
        [safeLimit],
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
        createdAt: new Date(row.created_at).toISOString(),
      }));
    } catch (err) {
      console.warn('[AI Studio] PostgreSQL listLeads failed — falling back to local store:', err);
    }
  }

  return readLocalLeads().slice(0, safeLimit);
}
