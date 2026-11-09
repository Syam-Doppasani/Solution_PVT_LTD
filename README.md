# WhiteSea Labs — Digital Engineering for Businesses

A redesigned corporate website and private enquiry-management portal for WhiteSea Labs.

## Product experience
- Editorial, light-first visual system with warm mineral surfaces, deep marine ink, restrained sage and clay accents.
- Responsive corporate website, services, work, about and discovery-call journeys.
- Enquiry desk at `/admin/crm` with search, filtering, status workflow, CSV export, manual lead creation and detail panel.
- Existing enquiry and admin modules remain the source of current client-side records.

## Stack
- Next.js App Router
- React + TypeScript
- Tailwind CSS v4
- Lucide icons
- Framer Motion/Three.js retained for selected existing experiences

## Local development
```bash
npm install
npm run dev
npm run lint
npm run build
```

Set `NEXT_PUBLIC_SITE_URL` to the canonical deployment origin. The public website uses `/book-a-call` for the existing booking/enquiry form.

## Important operational note
The current `lib/crm-store.ts` and `lib/admin-auth.ts` implementations use browser localStorage, seeded demonstration records and client-side admin credentials. They are retained for backward-compatible UI workflows, not as a production-secure multi-user CRM. Before production use, migrate records and identity to a server-side database and authentication provider; implement server-verified WebAuthn challenges and enforce role permissions on the server. Do not reuse seeded credentials.

## Routes
- `/` — corporate homepage
- `/services`, `/our-work`, `/about`, `/why-us` — existing content routes
- `/book-a-call` — enquiry and discovery form
- `/admin/crm` — private CRM workspace
