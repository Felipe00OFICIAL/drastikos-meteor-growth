# Project Rules

## Architecture

- Lead submissions are stored in `public.lead_submissions` with RLS enabled, an anonymous **insert-only** policy and no read/update/delete policy, plus a `SECURITY DEFINER` trigger enforcing a 60-second per-e-mail cooldown. Why: the browser submits directly and the app has no server route, so writes must be allowed while reads are never exposed to visitors.
- Analytics event calls go through the helpers in `src/lib/tracking.ts` (the only direct `gtag`/`fbq` calls are the route page views in `src/components/PageTracker.tsx`); GA4, Google Ads and Meta Pixel are each installed exactly once in `index.html`. Why: duplicate tags double-count page views and conversions.
- Never put names, e-mails, phone numbers or form answers into analytics event parameters. Why: personal data in GA4/Meta payloads breaks LGPD commitments made in the privacy policy.
- Use the Tailwind font-size token `text-card-title`, never `text-card`. Why: `text-card` already exists as the shadcn `card` color utility and silently renders white text on white cards.
- The qualification form shows its success confirmation only after a database insert succeeds. Why: a confirmation without a stored lead loses the contact silently.
- Store qualification budget in its own nullable, constrained lead column and validate against shared options before submission. Why: existing leads remain compatible while new answers persist independently.
- Specialty autoplay is opt-in on the shared section and uses a cleaned-up timer with modulo indexing. Why: legal specialties cycle without changing other niche sections.
- The lead form is the 12-step diagnostic (steps in `src/lib/qualification.ts`) shown only in a global pop-up (`LeadFormModal` in App); `openWhatsApp`, `openLeadForm` and a capture click handler on WhatsApp/#formulario links all open it. Why: every CTA converges on one stored lead form.
- The lead form submits through the `submit-lead` edge function, which stores the lead and forwards it to the n8n webhook (secret `N8N_FORM_WEBHOOK_URL`); success is shown only when n8n returns 2xx, and a per-submission UUID makes retries idempotent. Why: the webhook URL stays server-side and leads are never lost or duplicated.
- Redesign 02 Home sections live in `src/components/redesign/`; palette tokens (`ice`, `charcoal`, `deep-green`, `gold`, `manifesto`) are CSS variables in `src/index.css`. Why: keep the new visual system themeable from one place.
- ServicesHoverSection keeps service content in a local array and activates one row by pointer, focus, or mobile center intersection; scoped CSS uses global semantic tokens. Why: isolate the full-width interaction from other Home sections.
