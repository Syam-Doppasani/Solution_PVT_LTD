# WhiteSea Labs

A light-first, editorial digital engineering experience for WhiteSea Labs — an AI, software engineering, and business automation studio.

## Experience
- Mobbin-inspired editorial hierarchy and product-led storytelling, adapted into an original WhiteSea Labs identity.
- Cursor-responsive abstract hero visual with touch and reduced-motion fallbacks.
- Service pillars for AI integration, AI agents and automation, web engineering, and mobile applications.
- Automation workflow showcase.
- Focused portfolio featuring Fixyt and MyTeGen only.
- Studio approach and business-focused service pages.
- Project enquiry form with server-side validation and Resend email delivery.

## Stack
- Next.js App Router
- React and TypeScript
- Tailwind CSS v4
- Lucide icons
- Native CSS 3D transforms for the lightweight hero visual

## Local development
\`\`\`bash
npm install
npm run dev
npm run lint
npm run build
\`\`\`

## Contact form configuration
The contact form uses \`POST /api/contact\` and Resend. Configure these server-only environment variables in local development and the deployment environment:

- \`RESEND_API_KEY\`: Resend API key.
- \`CONTACT_FROM_EMAIL\`: verified sender address on a domain configured in Resend.
- \`CONTACT_TO_EMAIL\`: destination inbox; defaults to \`contact@whitesealabs.com\`.

If email delivery is not configured, the API returns an explicit error and the form offers the direct email address. It does not show a false success state.

The included in-memory rate limit is a basic per-process safeguard. For production deployments with multiple instances, use a shared rate-limit store such as Redis/Upstash and consider persistent enquiry storage or CRM integration.

## Portfolio policy
The public portfolio is intentionally limited to Fixyt and MyTeGen. Do not add personal, academic, experimental, or unrelated individual projects as company experience. Confirm WhiteSea Labs' actual delivery scope before attributing specific features or outcomes.

## Media
Existing genuine product images under \`public/works/\` and \`public/products/\` are reused. Existing unrelated imagery remains in the repository but is not presented as company portfolio evidence.
