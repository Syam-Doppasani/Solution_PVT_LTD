# WhiteSea Labs — Brand & Digital Experience System

## Brand position
WhiteSea Labs is a premium AI engineering and digital transformation partner for businesses. It helps teams apply AI, build software products, connect systems, automate operations, and explore emerging technology with practical judgement.

**Brand line:** Technology That Moves Business Forward.  
**Descriptor:** Digital engineering for businesses.

## Design intent
Use the supplied Mobbin reference as inspiration for editorial rhythm, typography-led storytelling, generous whitespace, image composition, and restrained interface elements. Do not copy its exact layout, source code, wording, brand assets, or product imagery. Build a distinct WhiteSea Labs visual language.

The experience should feel like a thoughtful design studio with strong engineering depth: quiet confidence, clear hierarchy, precise details, and useful interaction. Avoid generic AI visuals, neon gradients, template-like card grids, excessive rounded containers, and ornamental motion without a purpose.

## Typography
- Sans display and interface: Saans-style. Use licensed Saans when available; DM Sans is the current fallback.
- Editorial accent: Recital-style serif. Use licensed Recital when available; Instrument Serif is the current fallback.
- Headlines: tight tracking, balanced line breaks, controlled scale.
- Body: 14–17px, 1.7–1.85 line-height, muted neutral.
- Labels: 9–11px, semibold/bold, modest uppercase tracking.

## Color tokens
Warm paper #FAFAF8; white #FFFFFF; ink #15191E; muted #73777C; subtle #9A9DA0; hairline #E7E7E3; strong line #D6D7D2; blue #376BCE; deep blue #2858B5; pale blue #EDF3FF; night #15191E.

The website remains predominantly warm white and neutral. Blue is a signal color, not a background theme. Dark surfaces are deliberate moments for contrast and technical storytelling.

## Layout
Maximum content width 1320px. Desktop gutters 44px; mobile gutters 16–20px. Section spacing 88–150px desktop and 58–76px mobile. Use asymmetric editorial grids, strong alignment, and open space. Avoid defaulting to rounded cards for every content group.

## Motion and 3D
One prominent 3D hero sculpture, built from layered translucent geometry, fine orbital lines, soft studio light, and small data nodes. The hero responds subtly to pointer movement only while hovered and resets on pointer leave. No whole-page cursor tracking, no global custom cursor, no scroll-jacking. Respect coarse pointer and prefers-reduced-motion. Motion should explain depth, hierarchy, or state; otherwise remove it.

## Services
1. AI engineering: LLM applications, RAG, assistants, agents, document intelligence, computer vision, predictive systems.
2. Software and product engineering: web applications, SaaS, portals, dashboards, backend/data systems, mobile apps, integrations.
3. Automation and AI agents: workflow orchestration, CRM/lead automation, operations, API orchestration, notifications, human approval.
4. Digital transformation and R&D: roadmaps, modernization, architecture, prototypes, emerging technology research, advisory.

## Site architecture
Homepage, Services, Selected Work, About, Contact. Clear paths from business problem to service and from service to project enquiry.

## Portfolio constraints
Only show Fixyt (https://fixyt.in) and MyTeGen (https://mytegen.com). Do not present personal, academic, experimental, or unrelated projects as company experience. Avoid invented clients, testimonials, metrics, awards, or project delivery claims.

## Contact requirements
Real form submission, client/server validation, consent, persistent lead storage in Supabase Postgres, source/referrer and server timestamp capture, honeypot, basic rate limiting, short-window duplicate detection, optional email notifications through Resend, and server-only service role key. Show an explicit error when database storage is unavailable.

## Accessibility and responsive quality
Semantic landmarks and headings, keyboard-accessible controls, visible focus states, descriptive image alt text, reduced-motion support, no hover-only information, and no horizontal overflow. Test 360, 390, 768, 1024, 1280, and 1440px.
