-- Seed missing CMS pages (about/partners, about/officers, our-impact, about/overview)
-- This ensures they show up in the "All Pages" list in the CMS dashboard.

INSERT INTO pages (slug, title, status, sections) VALUES
(
    'about/partners', 
    'Our Partners & Affiliations', 
    'published', 
    '[
        {"key": "header", "data": {"heading": "Our Partners & Affiliations", "subheading": "We collaborate with global leaders and local organizations to amplify our impact on Filipino youth digital literacy."}}, 
        {"key": "cta", "data": {"title": "Join the Ecosystem.", "description": "Join our growing network of organizations dedicated to digital and financial empowerment. Let''s explore how we can collaborate to create lasting community impact."}}
    ]'::jsonb
),
(
    'about/officers', 
    'Meet The Sakses Collective', 
    'published', 
    '[
        {"key": "header", "data": {"heading": "Meet The Sakses Collective", "subheading": "Meet the dedicated individuals leading i-SUMAKSES towards our vision of empowered Filipino youth in the digital age."}}
    ]'::jsonb
),
(
    'our-impact', 
    'Our Impact & Milestones', 
    'published', 
    '[
        {"key": "header", "data": {"title": "Every Program, A Milestone", "subtitle": "From our first workshop to our most recent community engagement — here''s the story of every step i-SUMAKSES has taken."}}, 
        {"key": "hero", "data": {"hero_bg": "/images/milestones-banner.png", "hero_label": "What We''re Solving", "hero_heading_white": "Youth are online. The dangers", "hero_heading_accent": "are too.", "hero_description": "Today''s youth are highly active in the digital space, yet many lack the awareness to navigate online risks and financial decisions safely. Online scam cases in the Philippines continue to rise, while the growing use of digital payments and platforms makes individuals more vulnerable to fraud and poor financial habits.", "hero_subline": "This is where i-SUMAKSES steps in."}}, 
        {"key": "approach", "data": {"approach_label": "Our Approach", "approach_heading": "How We Create", "approach_heading_accent": "Impact", "p1_title": "Digital Literacy & Online Safety", "p1_body": "We equip youth with the knowledge to recognize online threats, avoid scams, and practice responsible digital behavior.", "p2_title": "Financial Literacy for the Digital Generation", "p2_body": "We promote smart money habits, including saving, budgeting, and responsible use of digital financial tools.", "p3_title": "Community-Based Learning & Youth Engagement", "p3_body": "We bring practical learning directly to schools and communities through workshops, campaigns, and youth-led initiatives."}}
    ]'::jsonb
),
(
    'about/overview', 
    'About Overview', 
    'published', 
    '[
        {"key": "heading", "data": {"text": "About i-SUMAKSES"}}, 
        {"key": "subheading", "data": {"text": "Transforming lives through digital literacy and financial education since 2025"}}, 
        {"key": "body_a", "data": {"text": "i-SUMAKSES is a youth-led initiative founded in 2025 by a community of passionate advocates. We bridge the gap between rapidly evolving digital landscapes and the communities that use them."}}, 
        {"key": "vision", "data": {"text": "A generation of digitally smart and financially empowered youth who are resilient, responsible, and ready to build a sustainable and secure digital future."}}, 
        {"key": "mission", "data": {"text": "To empower youth with the digital and financial literacy skills needed for safe, responsible, and informed participation in today''s connected world."}}, 
        {"key": "mission_achieve", "data": {"items": ["Promoting safe and responsible digital behavior", "Combating scams and misinformation", "Strengthening youth financial literacy", "Partnering with schools and cooperatives", "Ensuring equal access to digital and financial learning for all youth"]}}
    ]'::jsonb
)
ON CONFLICT (slug) DO NOTHING;
