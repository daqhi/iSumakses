-- ============================================================
-- iSumakses CMS — Supabase Schema Migration
-- Run this in the Supabase SQL Editor
-- ============================================================

-- ─── Content Table ───────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.content (
    id          uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    type        text NOT NULL,
    slug        text NOT NULL,
    data        jsonb NOT NULL DEFAULT '{}'::jsonb,
    status      text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    sort_order  int NOT NULL DEFAULT 0,
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now(),

    UNIQUE (type, slug)
);

-- Index for fast lookups by type
CREATE INDEX IF NOT EXISTS idx_content_type ON public.content (type);
-- Index for filtering published content (website reads)
CREATE INDEX IF NOT EXISTS idx_content_type_status ON public.content (type, status);

-- Auto-update updated_at on row change
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS trigger AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS content_updated_at ON public.content;
CREATE TRIGGER content_updated_at
    BEFORE UPDATE ON public.content
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_updated_at();

-- ─── Media Table ─────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.media (
    id          uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    name        text NOT NULL,
    path        text NOT NULL,
    url         text NOT NULL,
    alt_text    text NOT NULL DEFAULT '',
    mime_type   text NOT NULL,
    size        int NOT NULL DEFAULT 0,
    created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_media_created ON public.media (created_at DESC);

-- ─── Row Level Security ──────────────────────────────────────

-- Enable RLS
ALTER TABLE public.content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media ENABLE ROW LEVEL SECURITY;

-- Content: anyone can read published rows
CREATE POLICY "Public can read published content"
    ON public.content FOR SELECT
    USING (status = 'published');

-- Content: authenticated users have full access
CREATE POLICY "Authenticated users full access to content"
    ON public.content FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- Media: anyone can read
CREATE POLICY "Public can read media"
    ON public.media FOR SELECT
    USING (true);

-- Media: authenticated users have full access
CREATE POLICY "Authenticated users full access to media"
    ON public.media FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- ─── Storage Bucket ──────────────────────────────────────────
-- Create a public bucket named 'media' via the Supabase Dashboard:
--   Storage → New Bucket → Name: "media", Public: ON
--
-- Or via SQL (requires supabase_admin or service_role):
-- INSERT INTO storage.buckets (id, name, public) VALUES ('media', 'media', true);
