CREATE OR REPLACE FUNCTION get_homepage_data()
RETURNS json AS $$
DECLARE
    result json;
BEGIN
    SELECT json_build_object(
        'page', (SELECT sections FROM pages WHERE slug = 'home' AND status = 'published' LIMIT 1),
        'stats', (SELECT value FROM site_settings WHERE key = 'stats' LIMIT 1),
        'recent_events', (
            SELECT COALESCE(json_agg(t), '[]'::json) FROM (
                SELECT id, title, description, image, start_date 
                FROM programs 
                WHERE status = 'published' AND status_override = 'past' 
                ORDER BY start_date DESC LIMIT 3
            ) t
        ),
        'faqs', (
            SELECT COALESCE(json_agg(t), '[]'::json) FROM (
                SELECT id, question, answer, sort_order 
                FROM faqs 
                WHERE status = 'published' 
                ORDER BY sort_order ASC
            ) t
        ),
        'partners', (
            SELECT COALESCE(json_agg(t), '[]'::json) FROM (
                SELECT id, name, logo, url, tier, sort_order 
                FROM partners 
                WHERE status = 'published' 
                ORDER BY sort_order ASC
            ) t
        )
    ) INTO result;
    RETURN result;
END;
$$ LANGUAGE plpgsql STABLE;
