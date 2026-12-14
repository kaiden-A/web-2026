# Rantau UK â€” Next.js SEO and AI-search demonstration

A fictional Malaysian diaspora network in Britain, rebuilt from a static one-page site into a **Next.js 16 App Router** application with technical SEO, structured data, AI-search-readable content and a tested interaction layer.

> **Demo content â€” fictional organisation.** Rantau UK, its people, history, figures, venues and contact details are invented for the **WEB '26 hackathon**. Nothing here represents a real organisation. The site has no backend, no analytics, no cookies and no data storage.

---

## Run it

```powershell
cd C:\Users\Kaiden-A\projects\web-2026
npm install
npm run dev
```

Open `http://localhost:3000/`. If port 3000 is busy:

```powershell
npm run dev -- --port 3001
```

Production build:

```powershell
npm run build
npm run start
```

### Environment

Copy `.env.example` to `.env.local` for local work:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for metadataBase, canonicals, `og:url`, `og:image`, sitemap, robots and every absolute URL in `llms.txt` and the Markdown mirrors. Defaults to `https://rantau-uk-web-2026.vercel.app`. |
| `ALLOW_INDEXING` | Optional `true`/`false` override. When omitted, a Vercel production deployment is indexable and a preview is not. |
| `GOOGLE_SITE_VERIFICATION` | Optional Search Console verification token. |
| `BING_SITE_VERIFICATION` | Optional Bing Webmaster verification token. |

The site is indexable by default on a production deployment and noindex on a Vercel preview. `ALLOW_INDEXING=true` or `false` overrides that decision. The meta tag, `X-Robots-Tag` header and `robots.txt` are generated from the same value. Every page still carries the visible demo notice.

---

## Routes

| Route | Purpose |
| --- | --- |
| `/` | The summary story: what Rantau UK is, key facts, history, vision, committee, festival, stories and involvement, with links to the owning pages. |
| `/history` | The full fictional history from 1998 to today, with key facts and the committee link. |
| `/festival-rantau-2027` | The event's owning page: dates, venue, both programme days, tickets, venue illustration and FAQ. |
| `/tickets` | Dedicated ticket page: all four tiers, demo prices and the ticket FAQ. |
| `/chapters` | The seven regional chapters as a collection page. |
| `/chapters/[slug]` | Seven statically generated chapter pages, each with local facts and committee members. |
| `/committee` | The dedicated committee page with all eight profiles and Person markup. |
| `/faq` | 18 direct answers in four groups. |
| `/glossary` | 14 Malay and Malaysian terms with plain-English definitions. |
| `/contact` | Sample contact details and an honest explanation that nothing is monitored. |
| `/privacy` | Demo privacy statement: no backend, analytics, cookies or storage. |
| `/terms` | Demo terms: fiction, no tickets, no payments, no advice. |
| `/accessibility` | WCAG 2.2 AA target, what works and known limitations. |
| `/llms.txt` | Curated overview for AI systems, generated from `src/data/pages.ts`. |
| `/llms-full.txt` | The main content in one Markdown file. |
| `/about.md`, `/history.md`, `/festival-rantau-2027.md`, `/tickets.md`, `/committee.md`, `/chapters.md`, `/faq.md`, `/glossary.md` | Markdown mirrors at stable URLs. |
| `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest` | Generated discovery files. |
| `/.well-known/ai-catalog.json` | Generated inventory of the machine-readable resources. |

Unknown paths return a real **404** status with the branded error card.

---

## Architecture

```text
src/
  app/                 App Router routes, metadata, robots, sitemap, manifest
    llms.txt/          Route handlers for the AI-readable files
    *.md/              Markdown mirrors
  components/
    sections/          Home and festival sections
    site/              Header, footer, providers, dialogs, toast
    ui/                Page shells, FAQ, breadcrumbs, cards, icons
  data/                Typed content, chapters, FAQ, glossary, SVG strings
  lib/                 Metadata helpers, schema builders, Markdown generators
  styles/              The original design system, plus page-level additions
content.json           Supplied source of truth for every factual claim
legacy/                 The original static build, kept for reference
public/                 Images, OG card, icons, .well-known/ai-catalog.json
tests/                  Playwright route, interaction, SEO, axe and no-JS tests
```

The original CSS is preserved as the design system. Only `src/styles/pages.css` adds page shells, prose, FAQ, chapter, glossary and contrast repairs. The visual language is unchanged: Fraunces, Manrope and Geist Mono; cream, coral, mustard and midnight; cut corners, paper edges and the selvedge.

All facts are server-rendered. Client components are limited to the interactions: chapter explorer, committee filter, history rail, countdown, venue plan, programme/plan, action dialogs, glossary, newsletter, photo viewer, reveal observer and toast.

---

## SEO layer

- **Metadata API** per route: unique title and description, self-referencing canonical, `hreflang` for `en-GB` and `x-default`, Open Graph, Twitter card, `en-GB` and robots directives. No meta keywords tag.
- **`robots.ts`**: search and retrieval crawlers are allowed; training crawlers (`GPTBot`, `ClaudeBot`, `Google-Extended`, `CCBot`, `Applebot-Extended`, `Bytespider`) are opted out. The same list is printed in `llms.txt`.
- **`sitemap.ts`**: every indexable route, including all seven chapter pages, with `lastModified`, `changeFrequency` and `priority`.
- **JSON-LD `@graph`**: `Organization`, `WebSite`, `WebPage`, `Event`, `Offer`, `FAQPage`, `BreadcrumbList`, `Person`, `ItemList`, `Place`, `DefinedTermSet` and `ContactPage`.
- **Answer-first content**: 40â€“60 word definition blocks, question-shaped headings, a ticket comparison table, visible â€œlast updatedâ€ and descriptive internal links.
- **Images**: `next/image` with responsive `sizes`, AVIF/WebP, explicit dimensions and priority only on the hero.
- **Fonts**: `next/font` self-hosts Fraunces, Manrope and Geist Mono, removing the Google Fonts render-blocking request.
- **Security headers** in `next.config.ts`: nosniff, referrer policy, permissions policy, frame options and HSTS in production.
- **Canonicals** and absolute URLs are built from the single `siteUrl` config in `src/data/site.ts`; the default is `https://rantau-uk-web-2026.vercel.app`.

### AI-search layer

- `/llms.txt` gives a short, curated overview with key pages and facts.
- `/llms-full.txt` carries the main content in one request.
- Stable `.md` mirrors let agents read the same facts without parsing the page.
- `Link` headers and `<link rel="alternate" type="text/markdown">` point agents to the mirrors.
- `/.well-known/ai-catalog.json` inventories every agent-facing resource.
- Every critical fact appears as visible text, not only in JSON-LD or a hydration payload.
- The demo is openly labelled fiction. The site does not manufacture reviews, awards, third-party citations or authority it does not have.

---

## Interactions

- Chapter explorer with seven map nodes and chips.
- Committee filter by regional chapter, with a live count.
- Sticky history year rail and scroll progress.
- Live countdown to 12 June 2027, 11:00 BST, with pause/resume.
- Festival site plan with five zones and a day/night preview.
- Accessible programme tabs with roving tabindex and arrow/Home/End support.
- Weekend plan: save, view, remove and clear events; memory only.
- Demo ticket calculator, join, volunteer, stall, affiliation and partnership forms.
- Newsletter with a local-only success state.
- Native photo viewer with focus return.
- Malay glossary popover.
- Demo social links show a toast and never leave the site.

Nothing is sent or stored. There is no backend, account, ticket, payment or database.

---

## Accessibility

Target: **WCAG 2.2 AA**.

- Semantic landmarks, one `main`, one `h1`, ordered headings and a skip link.
- Native `<dialog>` elements with focus return, Escape and light dismiss.
- Keyboard-operable tabs, filters, map nodes, plan and glossary.
- Visible focus rings; `aria-pressed`, `aria-selected` and live regions where needed.
- Reduced motion: reveals and transitions are removed, the countdown starts paused.
- All reading content works with JavaScript disabled.
- Axe scans cover home, festival, chapters, a chapter, FAQ, glossary and contact with **0 serious or critical violations**.
- Contrast repairs were made where the original palette was marginally below 4.5:1.

Run the checks:

```powershell
npm run lint
npm run typecheck
npm run build
npm test
```

The Playwright suite has **63 tests** covering routes, 404 status, metadata, JSON-LD, discovery files, interactions, no-JS rendering, responsive overflow and axe scans.

---

## Images and credits

- All 27 AI-generated documentary photographs of fictional people and places are integrated: three hero images, eight history images, eight committee portraits, two festival images, two story portraits and four involvement photographs. They live in `public/assets/images/`, with alt text, captions and dimensions in `src/data/images.ts`.
- The brand marks, UK chapter map, festival site plan and icons remain authored SVG.
- The original static build is preserved in `legacy/` for comparison.
- Icons: [Phosphor Icons](https://phosphoricons.com/) (MIT), inlined as an SVG sprite.
- Type: Fraunces, Manrope and Geist Mono (SIL Open Font License), self-hosted through `next/font`.
- The UK outline is derived from Natural Earth 1:50m Admin 0 countries (public domain), simplified for the chapter illustration.

Every AI image is labelled as an AI-generated depiction of fictional people and places. No real person, organisation, crest, flag or venue is represented.

---

## Deploy

The app is Vercel-ready. For any Node host:

```powershell
npm run build
npm run start
```

Before publishing:

1. Set `NEXT_PUBLIC_SITE_URL` to the production origin, or omit it to use the default live URL.
2. Leave `ALLOW_INDEXING` unset for the automatic production/preview decision, or set it explicitly.
3. Add `GOOGLE_SITE_VERIFICATION` and/or `BING_SITE_VERIFICATION` if needed.
4. Submit `/sitemap.xml` in Search Console and Bing Webmaster Tools.
5. Check `/robots.txt`, `/llms.txt` and a few `.md` mirrors on the live domain.
6. Keep preview deployments noindex; the `VERCEL_ENV=preview` default does this automatically.

The demo remains fictional. If it is ever replaced by a real organisation, the demo notice, sample contact details and fictional venue must be replaced at the same time.

---

## Notes for the next editor

- `content.json` is still the source of truth for every factual claim. New prose may explain those facts but must not invent new numbers, people, dates, venues or contact details.
- The home page is the summary; `/history`, `/committee`, `/tickets`, `/chapters` and `/festival-rantau-2027` own the detailed versions.
- `/festival-rantau-2027` owns the event detail. If you add a new festival fact, update `src/data/content.ts` consumers and the Markdown generators.
- The `.md` mirrors, `llms.txt` and sitemap share `src/data/pages.ts`. Update the catalogue when you add an indexable page.
- The robots policy is deliberate. If you change crawler rules, update `src/data/crawlers.ts`; `robots.txt` and `llms.txt` both read it.
- `ALLOW_INDEXING` is the explicit override; behind it, production/preview detection is deliberate. Do not bypass both.
- Keep the demo notice visible in the footer, mobile menu, forms, map note and schema descriptions.
