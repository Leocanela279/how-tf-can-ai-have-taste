# Portfolio design direction

## Brief
- **Taste, verbatim:** “simple and minimal, no x kinda style”; “Use email kowalski and Leon taste skill to give it a clean ui/ux design without sacrificing simplicity.” Read “email kowalski” as Emil Kowalski’s `emilkowal.ski` reference; retain the existing portfolio email (`leandrocanela279@gmail.com`) because no replacement address was given.
- **Subject / audience / job:** Leandro Canela’s personal portfolio for people evaluating his full-stack work. Job: introduce him, point visitors to selected work, and make contact easy.
- **Mode:** Both desktop and mobile, composed as a narrow, text-first page.
- **Inventory:** Leandro Canela; Barcelona; full-stack development; Reskillia and its privacy/security choices; Tomate macOS timer; Taste design skill; Club Stas Tarat; live project links; real stack and year metadata.
- **Copy:** Keep the owner-provided bio, project names, roles, years, project descriptions, technologies, links, and email. No fabricated results or testimonials.
- **One action:** Open a selected project or email Leandro.

## Reference and direction
- **Measured reference:** `emilkowal.ski`, sampled 2026-10-29 at 1440px and 390px. Borrow the 16/14px type scale, 400/500 weights, hierarchy through ink and spacing, and left-aligned text column. Leave its exact copy and page composition behind.
- **Five surface directions considered:** warm text-first portfolio (likely 70%); blue product dashboard (likely 65%); editorial oversized type (likely 55%); developer terminal (likely 45%); quiet project index with generous group spacing (likely 25%). Discard the dashboard and oversized editorial directions as the most likely/generic. Choose the quiet project index because the real projects and their descriptions carry the identity.
- **Idea:** On this page, Leandro’s shipped software becomes a compact, readable index that opens directly into the work.
- **Competitor test:** The idea relies on this portfolio’s named projects, actual project links, and owner-specific privacy/implementation details; replacing the name alone would not preserve the content.

## Token plan
- **Grounds:** one warm off-white `#F9F9F8`; no cards or alternate panels.
- **Inks:** `#21201C` primary (15.6:1 on ground) for names, titles, and links; `#63635E` secondary (5.8:1) for descriptions and metadata. Dividers use primary ink at 12% alpha.
- **Accent:** none. The live projects and understated type are the emphasis.
- **Type:** Geist Variable (the project’s bundled font), 16px and 14px only, weights 400 and 500. Body 16px/24px; secondary 14px/21px. Headings stay near body size; hierarchy comes from ink, weight, and whitespace.
- **Spacing:** 4px inline detail, 16px within a project, 64px between sections, 128px above/below the intro on wide screens (64px on phones).
- **Shape:** no cards, pills, shadows, gradients, or decorative icons; one-pixel hairlines separate project rows.
- **Boldness:** one personal mark, Leandro’s name in the header; the rest remains quiet.
- **Motion and cost:** each project uses native `<details>/<summary>` for accessible open/closed state. A 220ms CSS block-size transition animates the disclosure when supported; native details remains functional without it. The chevron rotates with the same easing. Reduced-motion disables both transitions. No client-side UI script; local WOFF2 fonts; visible keyboard focus.

## Implementation and review
Keep all four actual projects, their descriptions, stack, year, and direct links. Project rows start closed; activating a native disclosure reveals all project copy and details, with a dedicated project-notes link as a secondary route. The applied intro is “I build thoughtful software, from the first screen to the systems behind it.” Compose a single column at 390px and 1440px; retain 16px running text on phones and provide at least 44px touch targets. Verify the static build, Taste lint/probe, and disclosure behavior in the browser.

## Runner-up
The runner-up is a restrained blue-accent portfolio, but the warm neutral inks in Emil’s measured profile better serve the requested quiet simplicity.
