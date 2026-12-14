# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16.5 App Router, React 19, TypeScript, npm. The original bespoke CSS is preserved as the design system; interactions are client components. Content is server-rendered from `content.json` and typed data modules. No backend, database, analytics, cookies or client-side persistence. Playwright, axe and the Next.js build form the verification layer.

## Users

Malaysians living in Britain: students arriving for their first term, families putting down roots, professionals between two countries, and the organisers of campus societies and regional associations. The second audience is the WEB '26 hackathon reviewer, who needs every required section, rule and interaction to be findable within seconds. The third audience is a search engine or AI agent trying to read the same facts without executing JavaScript.

## Product Purpose

Rantau UK is a fictional demonstration of how a real diaspora network could welcome its next generation online, and of how a community site can be made readable by both people and machines. It connects the network's story, people, values and flagship festival in one place, and lets a visitor explore chapters, filter the committee, build a weekend plan and try every demo action without creating an account.

Success means a first-time visitor understands who Rantau UK is, sees the network across Britain, trusts the people behind it, and knows exactly how to get a ticket, join, volunteer, affiliate or partner. For the engineering audience, success also means every route has a unique title and canonical, every key fact is in the initial HTML, the structured data parses, the sitemap and `llms.txt` are correct, and the interaction layer passes its accessibility checks.

## Positioning

The network is presented as a table laid for everyone: warm cream, coral, mustard and midnight blue, with the songket thread running through every chapter. Seven UK chapters, 42 associations and eight committee members are not a directory; they are one continuous story from the six students in Bloomsbury in 1998 to Festival Rantau 2027 at Riverside Fields. The festival chapter shifts from daylight linen to a Pasar Malam night market, making the event feel like a place rather than a listing.

The visual direction is inspired by Giving Kitchen's editorial warmth: one huge idea per screen, people before policy, a print-like palette, clipped ticket corners, curved paper transitions and a clear two-door header. Rantau UK pairs 27 AI-generated photographs with its authored illustrations, one-page architecture and visible demo honesty.

The technical direction is a Next.js App Router application with a deliberate SEO and AI-search layer: answer-first content, route-level metadata, JSON-LD, a generated sitemap, a documented crawler policy, Markdown mirrors and `llms.txt`. The site is indexable on a production deployment and noindex on previews, with `ALLOW_INDEXING` as an explicit override; every page still says it is a fictional demonstration.

## Operating Context

- The home page remains a one-page story read top to bottom, with a sticky header. Topic pages add depth: festival, chapters, FAQ, glossary, contact, privacy, terms and accessibility.
- All facts, names, quotes, places and contact details are fictional and supplied in `content.json`.
- The site must carry a visible "Demo content â€” fictional organisation" label in the footer, mobile menu, forms and map note.
- Social links are placeholders (`#`); there is no ticketing, payment, email or account backend.
- Riverside Fields is fictional; no live map embed and no real venue is shown.
- Dates and times are UK time (`Europe/London`).
- Indexing defaults on for production and off for Vercel previews. `ALLOW_INDEXING` overrides it. The public showcase keeps the fictional label in metadata and schema.
- Training crawlers are opted out in `robots.txt`; search and retrieval crawlers are allowed. The policy is documented in `SEO-AEO.md`.

## Capabilities and Constraints

- Required sections: about, history, vision and mission, committee, flagship event.
- Eight history milestones, eight committee members, seven chapters, four ticket tiers, two programme days, five festival zones and four involvement paths are present.
- All actions are demonstrations. Forms and the newsletter validate locally, show a success state and send nothing. The weekend plan is stored in memory only and disappears with the tab.
- Every hero and history photograph opens in a larger print viewer. The viewer is a native dialog, returns focus to the photograph, and announces the AI-generated fictional-image disclosure.
- The original Rantau UK mark is an authored wau-inspired crescent. No official crest, Jata Negara, government seal or real BPN UK identity is used.
- The UK chapter map and the Riverside Fields site plan are authored illustrations. The UK outline is attributed Natural Earth geometry; the venue does not exist.
- All reading content is server-rendered and works with JavaScript disabled. Interactive tools are enhancements, not gates.
- The build is static-first. There is no server database or API; the Next.js route handlers generate discovery and Markdown files at build time.

## Brand Commitments

- Name: **Rantau UK**. Full Malay name: **Rangkaian Anak Rantau Malaysia UK**.
- Tagline: **Far from home, close at heart.**
- Voice: warm, welcoming, proudly Malaysian, a little playful, never bureaucratic. English with Malay words used naturally.
- Visual commitments: songket and batik geometry, the wau, the hibiscus, kampung roofs and a restrained use of the Jalur Gemilang palette. Never official crests, seals or stereotypes.
- Editorial commitments: Fraunces display serif against Manrope's plainspoken sans; coral for action and large numerals; mustard for thread and lanterns; mint and sky for rooms of proof; two opposite cut corners; paper-wave transitions; a selvedge ribbon instead of generic borders.
- Imagery is a hybrid. The hero, 1998–2026 history archive, committee, stories, festival and involvement sections use 27 AI-generated documentary photographs of fictional people and places. The chapter map, festival site plan, brand marks and icons remain authored illustrations. Every AI image is labelled as such; no real person or event is depicted.
- Motifs are woven, never pasted on: the page is structured as a loom grid, and the festival becomes a night market.

## Evidence on Hand

- `content.json` is the complete supplied brief (version 2.1, 26 Nov 2026) and the source of truth for every factual claim.
- No real photography, press, testimonials, logos or customer evidence exists. All 27 photographs are AI-generated depictions of fictional people and places, and every slot carries the disclosure.
- The demo notice, fictional venue note and sample contact notes are part of the evidence, not decoration.
- The image phase is complete: 27 of 27 images are integrated across the hero, history, committee, festival, stories and involvement sections, with alt text, captions and dimensions in `src/data/images.ts`.
- The SEO/AEO layer is implemented and tested: 63 Playwright tests, axe scans and a static build with 37 generated pages.

## Product Principles

1. **Make the network legible.** Every number, chapter and person should be connected to the others, not listed in isolation.
2. **Let people try the door.** Tickets, membership, volunteering, stalls and partnership are demonstrated with real interactions, then clearly returned to demo status.
3. **Keep the fiction honest.** The demo notice is present in the footer, menu and every form; invented facts are never presented as real. Indexing is opt-in and labelled.
4. **Write like a member, not a brochure.** Plain sentences, specific numbers, Malay words where they belong.
5. **Respect the visitor's device and attention.** Static content first; motion is optional; nothing essential is hidden behind JavaScript.
6. **Make the facts machine-readable.** One page owns each fact family, answer-first copy, valid JSON-LD, a clean sitemap and Markdown mirrors. No AI-only content and no invented authority.

## Accessibility & Inclusion

Target WCAG 2.2 AA. Keyboard access to every control, visible focus, native dialogs, labelled forms, reduced-motion alternatives, 4.5:1 text contrast, no colour-only state, and a reading path that works at 320px without horizontal overflow. Malay terms are explained in place for visitors who did not grow up with them. The Playwright suite includes axe scans for the main routes and a no-JavaScript reading test.
