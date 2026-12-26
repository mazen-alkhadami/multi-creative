-- ==============================================================================
-- MULTI CREATIVES — Supabase Migration 005: Service Portfolio Display Mode
-- Description: Adds display_mode ('case_study' | 'slider') to public.services
-- Idempotency: Safe to re-run
-- ==============================================================================

ALTER TABLE public.services
  ADD COLUMN IF NOT EXISTS display_mode TEXT NOT NULL DEFAULT 'case_study';

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'services_display_mode_check'
      AND conrelid = 'public.services'::regclass
  ) THEN
    ALTER TABLE public.services
      ADD CONSTRAINT services_display_mode_check
      CHECK (display_mode IN ('case_study', 'slider'));
  END IF;
END $$;

UPDATE public.services
SET display_mode = 'slider'
WHERE slug IN ('graphic-design', 'printing-services', 'promotional-gifts');
