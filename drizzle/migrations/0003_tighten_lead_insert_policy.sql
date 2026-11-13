DROP POLICY IF EXISTS "anon can insert leads" ON public.lead_submissions;
CREATE POLICY "anon can insert valid leads" ON public.lead_submissions
FOR INSERT TO anon
WITH CHECK (
  status_inicial = 'novo'
  AND char_length(btrim(nome)) BETWEEN 2 AND 120
  AND char_length(email) BETWEEN 5 AND 254
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND char_length(whatsapp) BETWEEN 8 AND 30
  AND char_length(area_juridica) BETWEEN 1 AND 200
  AND char_length(estrutura) BETWEEN 1 AND 200
  AND char_length(objetivo) BETWEEN 1 AND 1000
  AND char_length(situacao_atual) BETWEEN 1 AND 2000
  AND coalesce(char_length(escritorio), 0) <= 200
  AND coalesce(char_length(funcao), 0) <= 200
  AND coalesce(char_length(prazo), 0) <= 200
  AND coalesce(char_length(instagram), 0) <= 200
  AND coalesce(char_length(source_page), 0) <= 500
  AND coalesce(char_length(utm_source), 0) <= 200
  AND coalesce(char_length(utm_medium), 0) <= 200
  AND coalesce(char_length(utm_campaign), 0) <= 200
  AND coalesce(char_length(utm_content), 0) <= 200
  AND coalesce(char_length(utm_term), 0) <= 200
);