-- ============================================================
-- iSumakses CMS — Seed Data
-- Run AFTER migration.sql to populate default page sections
-- ============================================================

INSERT INTO public.content (type, slug, data, status, sort_order) VALUES

-- ─── Home Page ───────────────────────────────────────────────

('page_section', 'home_hero', '{
    "heading": "Empowering Youth Digitally & Financially",
    "subheading": "Building a future-ready generation through digital literacy and financial empowerment.",
    "cta_text": "Get Started",
    "cta_link": "/get-involved",
    "background_image": ""
}'::jsonb, 'published', 0),

('page_section', 'home_numbers', '{
    "items": [
        { "number": "500+", "label": "Youth Reached" },
        { "number": "20+", "label": "Programs" },
        { "number": "10+", "label": "Partners" },
        { "number": "5", "label": "Years of Impact" }
    ]
}'::jsonb, 'published', 1),

('page_section', 'home_whatwedo', '{
    "heading": "What We Do",
    "description": "We provide programs and resources that empower young people.",
    "cards": [
        { "title": "Digital Literacy", "description": "Teaching essential digital skills for the modern world.", "icon": "monitor" },
        { "title": "Financial Education", "description": "Building financial awareness and responsibility.", "icon": "wallet" },
        { "title": "Community Building", "description": "Creating networks of empowered youth leaders.", "icon": "users" }
    ]
}'::jsonb, 'published', 2),

('page_section', 'home_getstarted', '{
    "heading": "Get Started Today",
    "description": "Join our community and start your journey toward digital and financial empowerment.",
    "cta_text": "Join Now",
    "cta_link": "/get-involved"
}'::jsonb, 'published', 3),

-- ─── About Page ──────────────────────────────────────────────

('page_section', 'about_overview', '{
    "heading": "About i-Sumakses",
    "photo": "",
    "description": "i-Sumakses is a youth empowerment organization dedicated to digital literacy and financial education.",
    "focus_cards": [
        { "title": "Digital Skills", "description": "Equipping youth with technology skills." },
        { "title": "Financial Literacy", "description": "Teaching money management and planning." }
    ]
}'::jsonb, 'published', 4),

('page_section', 'about_mission_vision', '{
    "mission": "To empower Filipino youth through accessible digital and financial education programs.",
    "vision": "A generation of digitally literate and financially responsible young Filipinos."
}'::jsonb, 'published', 5),

('page_section', 'about_history', '{
    "timeline": [
        { "year": "2021", "title": "Founded", "description": "i-Sumakses was established with a mission to empower youth." },
        { "year": "2022", "title": "First Program", "description": "Launched our first digital literacy workshop." },
        { "year": "2023", "title": "Expansion", "description": "Expanded to multiple communities and partner organizations." }
    ]
}'::jsonb, 'published', 6),

-- ─── Contact ─────────────────────────────────────────────────

('page_section', 'contact_info', '{
    "address": "",
    "phone": "",
    "email": "hello@isumakses.org",
    "office_hours": "Monday - Friday, 9:00 AM - 5:00 PM",
    "social_media": {
        "facebook": "",
        "instagram": "",
        "twitter": ""
    }
}'::jsonb, 'published', 7),

-- ─── Get Involved ────────────────────────────────────────────

('page_section', 'get_involved', '{
    "heading": "Get Involved",
    "description": "There are many ways you can support our mission.",
    "options": [
        { "title": "Volunteer", "description": "Share your skills and time with our community.", "cta_text": "Sign Up", "cta_link": "#" },
        { "title": "Partner", "description": "Collaborate with us on programs and initiatives.", "cta_text": "Contact Us", "cta_link": "/contact" },
        { "title": "Donate", "description": "Support our programs financially.", "cta_text": "Donate", "cta_link": "#" }
    ]
}'::jsonb, 'published', 8),

-- ─── Footer ──────────────────────────────────────────────────

('page_section', 'footer', '{
    "copyright": "© 2026 i-Sumakses. All rights reserved.",
    "contact_details": "hello@isumakses.org",
    "social_links": [
        { "platform": "Facebook", "url": "" },
        { "platform": "Instagram", "url": "" }
    ]
}'::jsonb, 'published', 9)

ON CONFLICT (type, slug) DO NOTHING;
