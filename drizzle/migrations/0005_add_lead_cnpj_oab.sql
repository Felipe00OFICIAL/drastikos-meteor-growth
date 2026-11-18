ALTER TABLE public.lead_submissions
  ADD COLUMN IF NOT EXISTS cnpj text,
  ADD COLUMN IF NOT EXISTS oab text;