-- =============================================================================
-- Migration: Fix schema to match application column names
-- Run in: Supabase Dashboard → SQL Editor → New query
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. brands — add missing `industry` column
-- -----------------------------------------------------------------------------
ALTER TABLE brands
  ADD COLUMN IF NOT EXISTS industry text;

-- -----------------------------------------------------------------------------
-- 2. brand_steps — align column names with app queries
--
-- The app (lib/wizard.ts, WizardHydrator.tsx) uses:
--   step        (not step_key)
--   step_data   (not data)
--   completed_at (timestamp, not completed boolean + saved_at)
--
-- Run the block that matches your current table state:
-- -----------------------------------------------------------------------------

-- OPTION A — table was created from the old Drizzle schema
--            (columns: step_key, data, completed, saved_at)
-- Uncomment and run this block if you have an EXISTING brand_steps table:
/*
ALTER TABLE brand_steps RENAME COLUMN step_key TO step;
ALTER TABLE brand_steps RENAME COLUMN data TO step_data;
ALTER TABLE brand_steps DROP COLUMN IF EXISTS completed;
ALTER TABLE brand_steps DROP COLUMN IF EXISTS saved_at;
ALTER TABLE brand_steps ADD COLUMN IF NOT EXISTS completed_at timestamptz;
*/

-- OPTION B — brand_steps table does NOT exist yet (most likely scenario)
-- This creates the table with correct column names:
CREATE TABLE IF NOT EXISTS brand_steps (
  id            uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id      uuid        NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
  step          text        NOT NULL,
  step_data     jsonb,
  completed_at  timestamptz,
  UNIQUE (brand_id, step)
);

-- Enable Row Level Security
ALTER TABLE brand_steps ENABLE ROW LEVEL SECURITY;

-- RLS policy: users can only access steps that belong to their own brands
DROP POLICY IF EXISTS "Users manage their own brand steps" ON brand_steps;
CREATE POLICY "Users manage their own brand steps"
  ON brand_steps FOR ALL
  USING (
    brand_id IN (
      SELECT id FROM brands WHERE user_id = auth.uid()
    )
  );

-- -----------------------------------------------------------------------------
-- 3. Verify brands RLS is enabled (should already be the case)
-- -----------------------------------------------------------------------------
ALTER TABLE brands ENABLE ROW LEVEL SECURITY;

-- Ensure the SELECT policy for brands includes the new industry column
-- (no change needed — SELECT * already returns all columns)

-- =============================================================================
-- After running: refresh the Supabase schema cache with:
--   Dashboard → Settings → API → Reload schema
-- =============================================================================
