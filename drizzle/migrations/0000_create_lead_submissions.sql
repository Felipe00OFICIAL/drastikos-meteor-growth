CREATE TABLE public.lead_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  escritorio text,
  email text NOT NULL,
  whatsapp text NOT NULL,
  area_juridica text NOT NULL,
  estrutura text NOT NULL,
  objetivo text NOT NULL,
  situacao_atual text NOT NULL,
  source_page text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text,
  utm_term text,
  status_inicial text NOT NULL DEFAULT 'novo',
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT INSERT ON public.lead_submissions TO anon;
GRANT ALL ON public.lead_submissions TO service_role;

ALTER TABLE public.lead_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "anon can insert leads" ON public.lead_submissions
  FOR INSERT TO anon WITH CHECK (true);

CREATE OR REPLACE FUNCTION public.lead_cooldown_guard()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM public.lead_submissions
    WHERE lower(email) = lower(NEW.email)
      AND created_at > now() - interval '60 seconds'
  ) THEN
    RAISE EXCEPTION 'lead_cooldown';
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER lead_cooldown_trigger
  BEFORE INSERT ON public.lead_submissions
  FOR EACH ROW EXECUTE FUNCTION public.lead_cooldown_guard();