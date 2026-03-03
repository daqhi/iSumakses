-- ============================================================
-- iSumakses CMS — Seed Data
-- Run AFTER migration.sql to populate default content
-- ============================================================

-- ─── Pages ───────────────────────────────────────────────────

INSERT INTO public.pages (slug, title, sections, status) VALUES

('home', 'Home', '[
    {
        "key": "hero",
        "data": {
            "heading": "Empowering Youth Digitally & Financially",
            "subheading": "Building a future-ready generation through digital literacy and financial empowerment.",
            "cta_text": "Get Started",
            "cta_link": "/get-involved",
            "background_image": ""
        }
    },
    {
        "key": "numbers",
        "data": {
            "items": [
                { "number": "500+", "label": "Youth Reached" },
                { "number": "20+", "label": "Programs" },
                { "number": "10+", "label": "Partners" },
                { "number": "5", "label": "Years of Impact" }
            ]
        }
    },
    {
        "key": "whatwedo",
        "data": {
            "heading": "What We Do",
            "description": "We provide programs and resources that empower young people.",
            "cards": [
                { "title": "Digital Literacy", "description": "Teaching essential digital skills for the modern world.", "icon": "monitor" },
                { "title": "Financial Education", "description": "Building financial awareness and responsibility.", "icon": "wallet" },
                { "title": "Community Building", "description": "Creating networks of empowered youth leaders.", "icon": "users" }
            ]
        }
    },
    {
        "key": "getstarted",
        "data": {
            "heading": "Get Started Today",
            "description": "Join our community and start your journey toward digital and financial empowerment.",
            "cta_text": "Join Now",
            "cta_link": "/get-involved"
        }
    }
]'::jsonb, 'published'),

('about', 'About', '[
    {
        "key": "overview",
        "data": {
            "heading": "About i-Sumakses",
            "photo": "",
            "description": "i-Sumakses is a youth empowerment organization dedicated to digital literacy and financial education.",
            "focus_cards": [
                { "title": "Digital Skills", "description": "Equipping youth with technology skills." },
                { "title": "Financial Literacy", "description": "Teaching money management and planning." }
            ]
        }
    },
    {
        "key": "mission_vision",
        "data": {
            "mission": "To empower Filipino youth through accessible digital and financial education programs.",
            "vision": "A generation of digitally literate and financially responsible young Filipinos."
        }
    },
    {
        "key": "history",
        "data": {
            "timeline": [
                { "year": "2021", "title": "Founded", "description": "i-Sumakses was established with a mission to empower youth." },
                { "year": "2022", "title": "First Program", "description": "Launched our first digital literacy workshop." },
                { "year": "2023", "title": "Expansion", "description": "Expanded to multiple communities and partner organizations." }
            ]
        }
    }
]'::jsonb, 'published'),

('contact', 'Contact', '[
    {
        "key": "info",
        "data": {
            "address": "",
            "phone": "",
            "email": "hello@isumakses.org",
            "office_hours": "Monday - Friday, 9:00 AM - 5:00 PM",
            "social_media": {
                "facebook": "",
                "instagram": "",
                "twitter": ""
            }
        }
    }
]'::jsonb, 'published'),

('get-involved', 'Get Involved', '[
    {
        "key": "main",
        "data": {
            "heading": "Get Involved",
            "description": "There are many ways you can support our mission.",
            "options": [
                { "title": "Volunteer", "description": "Share your skills and time with our community.", "cta_text": "Sign Up", "cta_link": "#" },
                { "title": "Partner", "description": "Collaborate with us on programs and initiatives.", "cta_text": "Contact Us", "cta_link": "/contact" },
                { "title": "Donate", "description": "Support our programs financially.", "cta_text": "Donate", "cta_link": "#" }
            ]
        }
    }
]'::jsonb, 'published');

-- ─── Officers ────────────────────────────────────────────────

INSERT INTO public.officers (name, position, photo, bio, sort_order, status) VALUES
('Juan Dela Cruz', 'President', '', 'Passionate youth advocate and digital literacy champion.', 0, 'published');

-- ─── Partners ────────────────────────────────────────────────

INSERT INTO public.partners (name, logo, url, description, sort_order, status) VALUES
('Sample Organization', '', '', 'A partner in empowering youth.', 0, 'published');

-- ─── FAQs ────────────────────────────────────────────────────

INSERT INTO public.faqs (question, answer, category, sort_order, status) VALUES
('What is i-Sumakses?', 'i-Sumakses is a youth empowerment organization focused on digital literacy and financial education.', 'General', 0, 'published');

-- ─── Site Settings ───────────────────────────────────────────

INSERT INTO public.site_settings (key, value) VALUES

('footer', '{
    "copyright": "© 2026 i-Sumakses. All rights reserved.",
    "contact_details": "hello@isumakses.org",
    "social_links": [
        { "platform": "Facebook", "url": "" },
        { "platform": "Instagram", "url": "" }
    ]
}'::jsonb),

('navigation', '{
    "items": [
        { "label": "Home", "href": "/" },
        { "label": "About", "href": "/about" },
        { "label": "Events", "href": "/events" },
        { "label": "Blog", "href": "/blog" },
        { "label": "Contact", "href": "/contact" },
        { "label": "Get Involved", "href": "/get-involved" }
    ]
}'::jsonb),

('seo', '{
    "site_name": "i-Sumakses",
    "default_description": "Empowering Filipino youth through digital literacy and financial education.",
    "default_og_image": ""
}'::jsonb);
