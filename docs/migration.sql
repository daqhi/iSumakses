-- ============================================================
-- iSumakses CMS — Headless Decoupled CMS Schema
-- ============================================================
--
-- Architecture:
--   CMS (port 3011) — admin UI + API routes at /api/content/*
--   Website (port 3010) — fetches from CMS API, no direct DB access
--
-- Tables:
--   pages          — page definitions with JSONB sections
--   blog_posts     — structured blog content
--   events         — structured event data
--   officers       — organization team members
--   partners       — partner organizations
--   faqs           — frequently asked questions
--   media          — uploaded file metadata
--   site_settings  — global singleton key-value config (nav, footer, etc.)
--
-- ============================================================

-- ─── Utility: auto-update updated_at ─────────────────────────

CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS trigger AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ─── Pages ───────────────────────────────────────────────────
-- Each page has a slug and an array of sections stored as JSONB.
-- Sections have a fixed layout per page — the CMS knows what
-- fields each section requires, but the DB stores them flexibly.
--
-- Example sections for 'home':
--   [{ "key": "hero", "data": { "heading": "...", ... } },
--    { "key": "numbers", "data": { "items": [...] } }]

CREATE TABLE IF NOT EXISTS public.pages (
    id          uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    slug        text NOT NULL UNIQUE,           -- 'home', 'about', 'contact', 'get-involved'
    title       text NOT NULL,
    sections    jsonb NOT NULL DEFAULT '[]'::jsonb,
    status      text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER pages_updated_at BEFORE UPDATE ON public.pages
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ─── Blog Posts ──────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.blog_posts (
    id              uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    slug            text NOT NULL UNIQUE,
    title           text NOT NULL,
    excerpt         text NOT NULL DEFAULT '',
    body            text NOT NULL DEFAULT '',        -- markdown / rich text
    featured_image  text NOT NULL DEFAULT '',        -- URL from media
    author          text NOT NULL DEFAULT '',
    tags            text[] NOT NULL DEFAULT '{}',
    status          text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    published_at    timestamptz,
    created_at      timestamptz NOT NULL DEFAULT now(),
    updated_at      timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_blog_status ON public.blog_posts (status);
CREATE INDEX IF NOT EXISTS idx_blog_published ON public.blog_posts (published_at DESC);

CREATE TRIGGER blog_posts_updated_at BEFORE UPDATE ON public.blog_posts
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ─── Events ──────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.events (
    id                  uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    slug                text NOT NULL UNIQUE,
    title               text NOT NULL,
    description         text NOT NULL DEFAULT '',
    image               text NOT NULL DEFAULT '',
    location            text NOT NULL DEFAULT '',
    start_date          timestamptz NOT NULL,
    end_date            timestamptz NOT NULL,
    registration_link   text NOT NULL DEFAULT '',
    status_override     text CHECK (status_override IN ('upcoming', 'past')),  -- NULL = auto by date
    status              text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    created_at          timestamptz NOT NULL DEFAULT now(),
    updated_at          timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_events_status ON public.events (status);
CREATE INDEX IF NOT EXISTS idx_events_dates ON public.events (start_date, end_date);

CREATE TRIGGER events_updated_at BEFORE UPDATE ON public.events
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ─── Officers ────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.officers (
    id          uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    name        text NOT NULL,
    position    text NOT NULL,
    photo       text NOT NULL DEFAULT '',
    bio         text NOT NULL DEFAULT '',
    sort_order  int NOT NULL DEFAULT 0,
    status      text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_officers_sort ON public.officers (sort_order);

CREATE TRIGGER officers_updated_at BEFORE UPDATE ON public.officers
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ─── Partners ────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.partners (
    id          uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    name        text NOT NULL,
    logo        text NOT NULL DEFAULT '',
    url         text NOT NULL DEFAULT '',
    description text NOT NULL DEFAULT '',
    sort_order  int NOT NULL DEFAULT 0,
    status      text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_partners_sort ON public.partners (sort_order);

CREATE TRIGGER partners_updated_at BEFORE UPDATE ON public.partners
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ─── FAQs ────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.faqs (
    id          uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    question    text NOT NULL,
    answer      text NOT NULL,
    category    text NOT NULL DEFAULT 'General',
    sort_order  int NOT NULL DEFAULT 0,
    status      text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_faqs_category ON public.faqs (category);

CREATE TRIGGER faqs_updated_at BEFORE UPDATE ON public.faqs
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ─── Media ───────────────────────────────────────────────────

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

-- ─── Site Settings ───────────────────────────────────────────
-- Key-value store for global config: footer, nav menu, SEO defaults, etc.
-- Each key is unique. Value is JSONB for flexibility.

CREATE TABLE IF NOT EXISTS public.site_settings (
    key         text PRIMARY KEY,
    value       jsonb NOT NULL DEFAULT '{}'::jsonb,
    updated_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER site_settings_updated_at BEFORE UPDATE ON public.site_settings
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ─── Row Level Security ──────────────────────────────────────

DO $$ 
DECLARE
    tbl text;
BEGIN
    FOREACH tbl IN ARRAY ARRAY[
        'pages', 'blog_posts', 'events', 'officers',
        'partners', 'faqs', 'media', 'site_settings'
    ] LOOP
        EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', tbl);

        -- Anon can read published (or all for media/settings)
        IF tbl IN ('media', 'site_settings') THEN
            EXECUTE format(
                'CREATE POLICY "Public read %1$s" ON public.%1$s FOR SELECT USING (true)', tbl
            );
        ELSE
            EXECUTE format(
                'CREATE POLICY "Public read published %1$s" ON public.%1$s FOR SELECT USING (status = ''published'')', tbl
            );
        END IF;

        -- Authenticated full access
        EXECUTE format(
            'CREATE POLICY "Auth full access %1$s" ON public.%1$s FOR ALL TO authenticated USING (true) WITH CHECK (true)', tbl
        );
    END LOOP;
END $$;

-- ─── Storage ─────────────────────────────────────────────────
-- Create a public bucket named 'media' via the Supabase Dashboard:
--   Storage → New Bucket → Name: "media", Public: ON
--
-- Or via SQL (requires supabase_admin or service_role):
-- INSERT INTO storage.buckets (id, name, public) VALUES ('media', 'media', true);
