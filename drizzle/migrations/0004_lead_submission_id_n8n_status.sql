ALTER TABLE public.lead_submissions ADD COLUMN submission_id uuid UNIQUE;
ALTER TABLE public.lead_submissions ADD COLUMN n8n_status text;
ALTER TABLE public.lead_submissions ADD COLUMN origem_cta text;
GRANT ALL ON public.lead_submissions TO service_role;