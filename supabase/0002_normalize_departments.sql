-- Migration: Normalize departments into their own table
-- Description: Creates the departments table and updates the officers table to use department_id and hierarchy_tier.

-- 1. Create departments table
CREATE TABLE IF NOT EXISTS "public"."departments" (
    "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    "name" VARCHAR(255) NOT NULL,
    "sort_order" INTEGER DEFAULT 0,
    "created_at" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    "updated_at" TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Alter officers table
ALTER TABLE "public"."officers" 
    ADD COLUMN IF NOT EXISTS "department_id" UUID REFERENCES "public"."departments"("id") ON DELETE SET NULL,
    ADD COLUMN IF NOT EXISTS "hierarchy_tier" INTEGER DEFAULT 1;

-- 3. Drop description and old department if they exist
DO $$ 
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='officers' AND column_name='description') THEN
        ALTER TABLE "public"."officers" DROP COLUMN "description";
    END IF;
    
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='officers' AND column_name='department') THEN
        ALTER TABLE "public"."officers" DROP COLUMN "department";
    END IF;
END $$;

-- 4. Initial Departments (Based on common categories)
INSERT INTO "public"."departments" ("name", "sort_order") VALUES 
('Office of the Executive Director', 1),
('Secretariat', 2),
('Finance', 3),
('Public Relations', 4),
('Human Resources', 5),
('Creatives', 6),
('Logistics', 7)
ON CONFLICT DO NOTHING;
