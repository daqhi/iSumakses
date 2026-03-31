-- Add tier column with a default of 2 (Industry & Local Contributor)
ALTER TABLE partners ADD COLUMN IF NOT EXISTS tier INTEGER DEFAULT 2;

-- Automatically upgrade Huawei and ITU to Tier 1 since they were previously hardcoded as such
UPDATE partners SET tier = 1 WHERE name ILIKE '%huawei%' OR name ILIKE '%itu%' OR name ILIKE '%international telecommunication union%';
