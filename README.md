# WhiteSea Labs

A clean, light-first digital experience for WhiteSea Labs — an independent digital engineering studio.

## Experience

- Editorial homepage with a clear introduction and selected visual work.
- Focused capability pages for digital products, AI and automation, mobile experiences and business systems.
- A small selected-work gallery using the studio’s existing product imagery.
- Studio and approach pages with concise, human copy.
- Enquiry form at \`/book-a-call\`.

## Stack

- Next.js App Router
- React and TypeScript
- Tailwind CSS v4
- Lucide icons

## Local development

\`\`\`bash
npm install
npm run dev
npm run lint
npm run build
\`\`\`

## Existing media

The redesign preserves the existing image assets under \`public/\`. The website references a small curated selection and leaves the rest available for future use.

## Enquiry storage

The current enquiry form keeps its browser-localStorage behaviour through \`lib/crm-store.ts\`. It is suitable for the current UI workflow, not a secure multi-user production CRM. Move enquiries to a server-side database and add server-side authentication before relying on it for operational customer data.
