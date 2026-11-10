# WhiteSea Labs — Precision Light Design System

## Brand
**Tagline:** Technology That Moves Business Forward.  
**Positioning:** Digital engineering for businesses.  
**Core services:** AI integration; AI agents and business automation; web application engineering; mobile application development.

WhiteSea Labs helps businesses modernize operations, connect systems, build custom software, and apply AI where it creates practical value. The brand voice is clear, intelligent, direct, professional, and business-focused. Explain technology in plain language. Avoid unsupported claims, inflated credentials, fake metrics, and empty buzzwords.

## Design direction
A premium, minimal, editorial technology experience. Use Mobbin as inspiration for hierarchy, whitespace, product storytelling, and content composition—not as a source to copy exact layouts, text, brand assets, or screenshots. Combine editorial typography with the precision of modern software interfaces. The result should feel considered, technical, and approachable.

## Palette
- Canvas: \`#FAFAF8\`
- White: \`#FFFFFF\`
- Soft surface: \`#F4F4F2\`
- Primary ink: \`#141414\`
- Secondary text: \`#666666\`
- Muted text: \`#858585\`
- Border: \`#EAEAEA\`
- Strong border: \`#DCDCDC\`
- Brand blue: \`#376BCE\`
- Blue hover: \`#2858B5\`
- Pale blue: \`#EDF3FF\`
- Dark section: \`#14171C\`
- Dark elevated surface: \`#202329\`
- Dark secondary text: \`#A5A8AD\`

Keep the website predominantly white and warm-neutral. Use blue for meaningful emphasis, links, active states, and selected details—not as a full-page wash. Use dark sections as deliberate visual punctuation.

## Typography
- Brand/display: Manrope, 600–700.
- Interface/body: Inter, 400–600.
- Fallback: system sans-serif.
- Display XL: 80–96px desktop, line-height 0.98–1.05, tracking near -0.06em.
- H1: 56–68px desktop; 38–44px tablet; 34–42px mobile.
- H2: 42–56px desktop; 30–38px mobile.
- H3: 22–30px.
- Body: 15–17px, line-height 1.6–1.75.
- Small labels: 10–12px, medium/bold, uppercase only where useful.
Use fluid sizing with clamp(). Keep paragraphs readable and narrow. Avoid bolding every line.

## Layout and spacing
- Max content width: 1280px.
- Editorial copy width: 620–760px.
- Desktop side margins: 32–64px; mobile: 20px.
- Desktop section padding: 96–132px.
- Tablet section padding: 72–96px.
- Mobile section padding: 56–80px.
- Use an 8px spacing rhythm: 4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 120, 144px.
- Use a 12-column desktop grid, 6-column tablet grid, and stacked mobile layouts.

## Components
Buttons: compact pill controls, 48–52px tall, 13–14px semibold. Primary is charcoal with white text; secondary is white/transparent with a thin neutral border. Hover transitions are 180–240ms with a subtle 1–2px lift.

Cards: use sparingly. White surface, 1px #EAEAEA border, 16–20px radius, 24–32px padding. Prefer whitespace and editorial alignment over card grids. Hover changes border tone and may lift 2–3px. Avoid heavy shadows.

Inputs: white surface, 1px neutral border, 10–12px radius, clear labels, visible blue focus ring, 52px minimum height.

Icons: consistent Lucide outline style, 18–24px, 1.5–1.8px stroke. Never mix unrelated icon styles or use emoji as interface icons.

## 3D and visual storytelling
Use one purposeful abstract 3D composition in the hero: a central sculptural form, fine orbital rings, connected nodes, translucent interface panels, soft studio lighting, and restrained blue accents. Service visuals should be specific: AI data/intelligence layers; automation workflow nodes; web application interface layers; mobile device compositions. Use genuine product screenshots in portfolio sections instead of decorative 3D.

Keep 3D restrained, lazy-load heavy scenes, optimize textures and geometry, provide static fallbacks, and respect reduced-motion preferences. Do not use generic robot heads, glowing brains, excessive neon, or random floating icons.

## Cursor responsiveness
Only selected visual regions respond to pointer movement. The hero scene uses a subtle 3–5 degree parallax/tilt and eases back to neutral on pointer leave. Selected service visuals may use a soft spotlight or node highlight. Portfolio previews may use a slight perspective shift and restrained image scaling. Do not use a global custom cursor, do not move body text, and disable pointer effects on touch/coarse-pointer devices. Use transforms and avoid layout shifts.

## Motion
- Micro-interactions: 150–220ms.
- Hover: 180–260ms.
- Section reveal: 400–650ms.
- Large visual movement: 500–900ms.
Use natural easing, avoid scroll-jacking, and honor \`prefers-reduced-motion\`.

## Homepage narrative
1. Navigation.
2. Hero: “Technology that moves your business forward.”
3. Positioning: technology is valuable when it solves the right problem.
4. Four service pillars.
5. Intelligent automation workflow showcase.
6. Selected work.
7. Engineering approach.
8. Final CTA.
9. Contact form.

## Services
1. AI integration: custom AI applications, LLMs, RAG, assistants, document intelligence, computer vision.
2. AI agents and automation: workflow orchestration, CRM automation, API integrations, reporting, notifications.
3. Web application engineering: SaaS, dashboards, portals, booking systems, backend/database systems.
4. Mobile application development: Android, iOS, cross-platform, business apps, notifications, API integration.
Supporting capabilities include UI/UX, backend and database engineering, cloud infrastructure, APIs, integrations, and technical consulting.

## Approach
Discover → Define → Design → Engineer → Evolve.
Start with the business context, agree scope and architecture, design the experience, build/test/integrate, then deploy and improve.

## Portfolio policy
Only show these two projects in the company portfolio:
- **Fixyt** — https://fixyt.in — browser productivity and spatial digital workspace.
- **MyTeGen** — https://mytegen.com — education technology, technical training, institutional initiatives, and engineering innovation.

Use the existing genuine screenshots in \`public/works/\`. Do not show personal, academic, experimental, or unrelated individual projects as company experience. Do not fabricate client relationships, delivery responsibilities, customer metrics, testimonials, awards, or project outcomes. Attribute specific work to WhiteSea Labs only when confirmed.

## Conversion and trust
Primary CTA: “Let’s talk about your project” or “Start a project”. Make inquiry paths obvious but not repetitive. Contact forms must submit to a real configured endpoint, validate server-side, protect against spam, and show honest success/error states. Never fake form submission.

## Responsive behavior
Mobile-first. At mobile widths, stack content, preserve readable type, simplify 3D, provide touch-friendly controls, and remove hover dependencies. Test 360px, 390px, 768px, 1024px, 1280px, and 1440px widths. Avoid horizontal overflow.

## Quality gates
- Original WhiteSea Labs identity; no copied Mobbin assets.
- Consistent tokens and typography.
- Real product screenshots for Fixyt and MyTeGen only.
- No fabricated proof or metrics.
- Functional navigation, CTAs, FAQ, and inquiry form.
- Accessible focus states, labels, keyboard interactions, and semantic headings.
- Optimized images, fonts, and motion.
- SEO metadata, canonical URL, sitemap, robots, and social metadata.
- Successful lint and production build before deployment.
