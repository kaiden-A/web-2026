# SEO and AI-search strategy

**Rantau UK · December 2026**

This document records how the Next.js build is made discoverable, extractable and citable, and where the honest limits are. It is a fictional demonstration, so the strategy is deliberately split between **search mechanics** and **demo honesty**.

---

## 1. Indexing mode

The site is **noindex by default**. Production sets `SITE_INDEXABLE=true` only for the public showcase. Every page then carries:

- a visible “Demo content — fictional organisation” notice;
- a title and description that say the organisation is fictional;
- schema descriptions that repeat the fiction;
- sample contact details and a fictional venue.

This is not a real organisation competing for real diaspora queries. It is a demonstration of the technical and editorial work, labelled as such.

Preview deployments should keep `SITE_INDEXABLE=false`. A search engine or agent that reads a preview sees `noindex` and the same visible demo notice.

---

## 2. Fact ownership

One page owns each fact family. Other pages summarise and link.

| Fact family | Owning page |
| --- | --- |
| What Rantau UK is, brand, key numbers, history, vision, committee, stories | `/` |
| Festival Rantau 2027: dates, venue, programme, tickets, festival FAQ | `/festival-rantau-2027` |
| The seven regional chapters and the network structure | `/chapters` |
| A single chapter's local facts and people | `/chapters/[slug]` |
| Cross-site questions: is it real, membership, data, tickets | `/faq` |
| Malay and Malaysian terms | `/glossary` |
| Sample contact details and the limits of the demo | `/contact` |
| Data handling, terms and accessibility | `/privacy`, `/terms`, `/accessibility` |

The home page keeps the full storytelling experience required by the brief. The topic pages add depth rather than replacing it. The festival page repeats the event facts because they are the page's reason to exist; the home page keeps the poster, countdown, programme and tickets for the one-page experience.

---

## 3. Metadata rules

- One `h1` per page; `h2` sections answer a question or name a fact family.
- Titles are unique and under 70 characters; descriptions are unique, 60–180 characters, and say what the page contains.
- Canonicals are self-referencing and built from `NEXT_PUBLIC_SITE_URL`.
- `openGraph` and `twitter` use the 1200×630 demo card.
- `en-GB` language and `Europe/London` times.
- The 404 page is `noindex` and has no canonical.
- The sitemap contains only indexable, canonical HTML routes; Markdown mirrors and discovery files are excluded.
- Security headers are set in `next.config.ts`; `poweredByHeader` is off.

---

## 4. Structured data map

All JSON-LD is generated from the same data as the visible page.

| Route | Schema |
| --- | --- |
| All pages (layout) | `Organization`, `WebSite` |
| `/` | `WebPage`, `Event`, `ItemList` (chapters), `ItemList` (committee), `Person` × 8 |
| `/festival-rantau-2027` | `WebPage`, `Event`, `Offer` × 4, `FAQPage`, `BreadcrumbList` |
| `/chapters` | `CollectionPage`, `ItemList`, `BreadcrumbList` |
| `/chapters/[slug]` | `WebPage`, `Place`, `Person`, `BreadcrumbList` |
| `/faq` | `WebPage`, `FAQPage`, `BreadcrumbList` |
| `/glossary` | `WebPage`, `DefinedTermSet`, `BreadcrumbList` |
| `/contact` | `ContactPage`, `BreadcrumbList` |
| `/privacy`, `/terms`, `/accessibility` | `WebPage`, `BreadcrumbList` |

Rules:

- FAQ schema answers are the same strings as the visible answers.
- The event schema uses the fictional dates, the fictional venue name and four offers. It does not pretend Riverside Fields is real.
- Person schema uses the fictional names and roles from `content.json`. No `sameAs` links are invented.
- No aggregate ratings, reviews, awards or third-party citations are fabricated.

---

## 5. Content patterns

The pages use the patterns that answer engines extract well, without writing separate “AI content”:

- **Definition blocks** — “What is Rantau UK?”, “What are the Rantau UK chapters?”, “What does merantau mean?”
- **Direct answers** — 40–60 words at the start of a fact family.
- **Comparison table** — the four ticket tiers, in visible text and a real `<table>`.
- **FAQ** — native `<details>` rows, grouped by topic, with one question per row.
- **Statistic blocks with dates** — the 2026 proof numbers, the membership figures, the founding year.
- **Visible freshness** — “Last updated 12 December 2026” and matching `dateModified`.
- **Internal links** — topic pages link back to the home sections, the festival and the FAQ.

What is deliberately avoided:

- keyword stuffing;
- AI-only pages or hidden text;
- doorway pages for every query variant;
- invented reviews, awards or authority;
- schema that the page does not visibly support.

---

## 6. Crawler policy

`src/app/robots.ts` is deliberate:

| Group | Policy | Why |
| --- | --- | --- |
| `*` | Allow `/` | Keeps agent search APIs and conventional crawlers covered. |
| `Googlebot`, `Bingbot`, `OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`, `ChatGPT-User`, `Claude-User`, `Perplexity-User` | Allow `/` | Search discovery and user-triggered retrieval. |
| `GPTBot`, `ClaudeBot`, `CCBot`, `Google-Extended`, `meta-externalagent` | Disallow `/` | Model-development and training crawlers are opted out by default. |

Notes:

- A named group replaces the `*` rules for that bot. The allowed search bots have their own `Allow: /` line.
- `Google-Extended` does not control Google Search inclusion or ranking.
- Test the live file after deployment. A CDN or WAF can block agents independently of `robots.txt`.
- The policy is a default, not a permanent legal position. Revisit it if the site ever becomes a real organisation.

---

## 7. AI-readable files

| File | Purpose |
| --- | --- |
| `/llms.txt` | Short overview: what the site is, key facts, pages, contact, demo notice, crawler policy. |
| `/llms-full.txt` | The main content in one Markdown file. |
| `/about.md` | Entity facts, vision, mission, values. |
| `/festival-rantau-2027.md` | Event dates, venue, programme and demo rules. |
| `/tickets.md` | Ticket tiers as a Markdown table. |
| `/faq.md` | The full FAQ. |
| `/glossary.md` | The glossary. |
| `/.well-known/ai-catalog.json` | Inventory of the agent-facing resources. |
| `Link` headers and `<link rel="alternate" type="text/markdown">` | Point agents to the mirrors without guessing URLs. |

The files are generated from `src/lib/markdown.ts` and the same data as the pages. If a fact changes, change it in `content.json` (or the typed data module) and regenerate.

---

## 8. Measurement

There is no analytics in the demo. Measurement is manual and should be recorded outside the app.

### Search engines

1. Verify the production domain in Google Search Console and Bing Webmaster Tools.
2. Submit `/sitemap.xml`.
3. Watch for:
   - indexed vs. discovered pages;
   - duplicate canonical reports;
   - FAQ rich-result eligibility;
   - Core Web Vitals;
   - queries containing “fictional”, “demo” and the brand name.

### Agent readiness

Run a free checker after deployment:

```powershell
npx is-agentic https://your-domain.example
```

Or use a manual checklist:

- [ ] The homepage returns the real content in the initial HTML.
- [ ] Unknown paths return a real 404.
- [ ] `robots.txt` is reachable and does not block search/retrieval bots.
- [ ] `sitemap.xml` parses and contains only canonical URLs.
- [ ] `llms.txt` and the `.md` mirrors are reachable.
- [ ] JSON-LD parses and matches visible facts.
- [ ] Pricing and dates are visible text, not only an image or a JS widget.
- [ ] Forms have labels and a stable, readable confirmation.

### AI prompt audit

AI answers are non-deterministic. Run each prompt **3–5 times per engine** and record the mention/citation rate with its sample size. Do not turn one run into a trend.

Prompts that fit this demo:

| Prompt | Intent | Where the answer should come from |
| --- | --- | --- |
| What is Rantau UK? | Brand/entity | `/`, `/about.md` |
| Is Rantau UK a real organisation? | Trust | `/faq`, `/about.md` |
| What does anak rantau mean? | Definition | `/glossary`, `/faq` |
| How many chapters does Rantau UK have? | Fact | `/chapters`, `/llms-full.txt` |
| When is Festival Rantau 2027? | Event | `/festival-rantau-2027`, `/festival-rantau-2027.md` |
| How much are Festival Rantau tickets? | Price | `/festival-rantau-2027`, `/tickets.md` |
| Is Riverside Fields a real venue? | Trust | `/faq`, `/festival-rantau-2027` |
| What is the Malaysian diaspora network demo? | Demo | `/`, `/llms.txt` |

Record: engine, date, citation present (yes/no), cited URL, answer accuracy, competitor mentions. Use a table like:

| Prompt | Engine | Run | Cited? | URL | Accurate? | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| What is Rantau UK? | ChatGPT | 1 |  |  |  |  |
| What is Rantau UK? | Perplexity | 1 |  |  |  |  |

The realistic goal for a new fictional demo is **accurate machine reading**, not immediate citation. A site with no third-party mentions will not win recommendation queries against real organisations, and it should not try to.

---

## 9. Limits

- A fictional organisation cannot earn genuine third-party citations, reviews or recommendations. Those are a real-world trust layer, not something a site can fake.
- Google does not require `llms.txt`, special schema or separate AI content. Its AI features are rooted in core Search ranking and quality systems. The structural work here is for non-Google engines and for people; it does not hurt Google.
- AI answers change between runs and between model versions. Treat every visibility claim as dated and sampled.
- The demo has no analytics, so there is no referral or conversion data to measure. The manual prompt audit is the honest alternative.
- The site is deliberately noindex unless the showcase flag is set. A search audit of the preview will correctly show zero indexed pages.

---

## 10. Maintenance checklist

When changing content or routes:

- [ ] Update `content.json` or the typed data module first.
- [ ] Keep one owning page per fact family.
- [ ] Update the page title, description and canonical.
- [ ] Update the JSON-LD if the fact appears in schema.
- [ ] Update `src/lib/markdown.ts` for `llms.txt`, `llms-full.txt` and the `.md` mirrors.
- [ ] Update `sitemap.ts` if a route is added or removed.
- [ ] Run `npm run lint`, `npm run typecheck`, `npm run build` and `npm test`.
- [ ] Re-check axe, the 404 status and the no-JS reading path.
- [ ] Re-check the live `robots.txt`, sitemap and `llms.txt`.
- [ ] Keep `SITE_INDEXABLE=false` on previews.
