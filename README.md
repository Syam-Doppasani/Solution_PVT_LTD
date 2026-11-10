# WhiteSea Labs
A from-scratch, editorial digital experience for WhiteSea Labs: an AI engineering and digital transformation studio.

## Design
- Mobbin-inspired editorial hierarchy, whitespace, and product storytelling adapted into an original WhiteSea Labs identity.
- Saans-style sans-serif typography with Recital-style serif accents (DM Sans and Instrument Serif fallbacks).
- Warm neutral canvas, restrained blue accent, precise dark sections, and minimal interface chrome.
- Purposeful CSS 3D hero sculpture with pointer-responsive parallax, touch fallback, and reduced-motion support.
- Cursor reactivity is limited to the hero visual; the rest of the interface remains stable and accessible.

## Pages
- \`/\` — Homepage, service pillars, automation concept, selected work, approach, CTA.
- \`/services\` — AI engineering, software/product engineering, automation/agents, digital transformation/R&D.
- \`/work\` — Fixyt and MyTeGen only.
- \`/about\` — Studio point of view, principles, and process.
- \`/contact\` — Project enquiry form.
- \`/api/contact\` — Server-side validated enquiry endpoint.

## Stack
Next.js App Router, React, TypeScript, Tailwind CSS v4, Lucide icons, Supabase Postgres REST API (server-side service role only), and optional Resend email notifications.

## Local development
\`\`\`bash
npm install
npm run dev
npm run lint
npm run build
\`\`\`

## Contact storage setup
1. Create or select the Supabase project intended for WhiteSea Labs.
2. Run \`supabase/schema.sql\` in that project's SQL Editor.
3. Configure the environment variables from \`.env.example\` in local development and Vercel.
4. Keep \`SUPABASE_SERVICE_ROLE_KEY\` server-side only. Never expose it through a \`NEXT_PUBLIC_\` variable.
5. Optionally configure a verified Resend sender to receive new lead notifications.

The form validates inputs on the client and server, requires consent, includes a honeypot and basic per-process rate limit, checks for duplicate submissions within 15 minutes, and stores the enquiry with source/referrer, timestamp, IP, and user agent. If email notification is not configured or fails, the lead is still stored. A production multi-instance deployment should use a shared rate limiter and may add a durable email retry queue.

## Portfolio integrity
The portfolio is intentionally limited to Fixyt and MyTeGen. Do not add personal, academic, experimental, or unrelated projects as company experience. Confirm WhiteSea Labs' delivery scope before making detailed attribution or outcome claims.
