-- AVR HOMES Lead Storage Schema (PostgreSQL / Supabase)
-- Run in Supabase SQL Editor or via psql before deploying to production.

CREATE TABLE IF NOT EXISTS public.avr_leads (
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

CREATE INDEX IF NOT EXISTS idx_avr_leads_project_slug ON public.avr_leads (project_slug);
CREATE INDEX IF NOT EXISTS idx_avr_leads_created_at ON public.avr_leads (created_at DESC);

-- Recommended Row Level Security if accessed via Supabase client roles:
ALTER TABLE public.avr_leads ENABLE ROW LEVEL SECURITY;

-- Server-side PostgreSQL connection (service role / direct DB user) bypasses RLS.
-- Public anon key is intentionally denied direct read/write access to protect buyer PII.
