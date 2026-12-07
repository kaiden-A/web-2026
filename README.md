# Rantau UK — WEB '26 hackathon

A fictional Malaysian diaspora network in Britain, built as a one-page website for the **WEB '26 hackathon**. The site is a demonstration: every person, place, figure and contact detail is invented.

**Demo notice:** the fixed top strip was removed at the client's request. “Demo content — fictional organisation” remains in the footer, the mobile menu, every form, the map note and the page metadata; the newsletter has its own plain-language demo note.

---

## Run it

There is no build step and no backend. Any static server works:

```powershell
cd C:\Users\Kaiden-A\projects\web-2026
python -m http.server 4173
```

Then open `http://localhost:4173/`.

The site can also be opened directly from `index.html` in most browsers, but a local server is recommended so the Google Fonts and relative assets resolve consistently.

---

## What is inside

| Path | Purpose |
| --- | --- |
| `content.json` | Supplied source of truth for all copy and facts. |
| `index.html` | Semantic one-page site with all required sections and a Phosphor icon sprite. |
| `404.html` | Branded not-found page. |
| `css/tokens.css` | Palette, type, spacing, radius, edge, motion and map-surface tokens. |
| `css/base.css` | Reset, type roles, buttons, navigation, dialogs, forms, toast, glossary. |
| `css/sections.css` | Original section layout, retained for progressive structure. |
| `css/festival.css` | The night chapter, site map illustration, programme and tickets. |
| `css/responsive.css` | Original breakpoints from 1180px down to 320px. |
| `css/redesign.css` | The current visual layer: header, hero collage, stats, mastheads, paper edges, cards, newsletter, footer and responsive overrides. Loaded last. |
| `js/app.js` | Chapter explorer, filters, countdown, day/night map, tabs, plan, dialogs, photo viewer, glossary and the demo newsletter. |
| `assets/` | Custom logo, favicon, OG card (SVG and PNG). |
| `assets/images/` | Integrated photos plus naming, ratios and integration notes. Ten of 27 slots are live. |
| `IMAGE-PROMPTS.md` | 27 production-ready Gemini prompts for the photo phase, with filenames, ratios and alt text. |
| `PRODUCT.md` | Durable product truth for future work. |
| `DESIGN.md` | The current visual system and its rules. |
| `REDESIGN.md` | The Giving Kitchen reference audit, screenshot index and change plan. |
| `.shots/` | Local review captures, including the reference site and before/after builds (not required by the site; safe to delete). |

### Sections

1. **About / hero** — a midnight opening, Fraunces headline, a three-photo community collage, the seven-chapter map as a layered postcard and `42` seal.
2. **Stats band** — 42 associations, 7 chapters, 5,800+ members and 100% volunteer-run on a mint paper edge.
3. **Tagline moment** — word-by-word illumination on scroll.
4. **History** — all eight milestones, with a sticky year rail, seven AI-generated archive photographs, a 2026 network diagram and a mission pull quote.
5. **Vision & mission** — a sky room, a midnight manifesto, four numbered commitments and three values.
6. **Committee** — all eight members, portrait plates, hometown-to-UK-base routes, filterable by chapter.
7. **Festival Rantau 2027** — a night-market poster with countdown, 2026 proof, the interactive fictional site plan with a day / 18:00 Pasar Malam toggle, two-day programme with an in-memory weekend plan, ticket tiers and demo forms.
8. **Voices** — both supplied testimonials as a feature story spread.
9. **Get involved** — membership, volunteering, affiliation and partnership paths, followed by the two-door CTA band.
10. **Newsletter** — a blush demo sign-up panel that sends and stores nothing.
11. **Footer** — contact details, demo social handles, legal placeholders and the demo notice.

---

## Demo rules compliance

- **No backend, no data collection.** Forms never call a network, never store data, and never create an account. The weekend plan lives in an in-memory `Map` and is discarded when the tab closes.
- **Social links.** All social links are `href="#"` and show a demo toast. Handles are displayed as text.
- **No real map.** Riverside Fields, London is an authored illustration. The UK outline is a stylised network illustration, not a venue map and not a live map embed.
- **No official symbols.** The Rantau UK mark is an original wau-inspired crescent. No Jata Negara, official crest, government seal or real BPN UK mark is used.
- **Fictional content.** Every name, role, quote, number and contact detail is from `content.json` and is fictional. The footer, menu, forms and map note carry the demo label.
- **UK time.** Festival dates and times are labelled `Europe/London`; the countdown targets 12 June 2027, 11:00 BST (10:00 UTC).
- **English with Malay terms.** *Merantau*, *anak rantau*, *kampung*, *gotong-royong*, *muhibbah*, *hormat*, *balik kampung*, *Jalan Makan*, *Pentas Utama* and *Pasar Malam* are used naturally. No language toggle is present.

---

## Interactions

- **Chapter explorer** — choose one of seven chips (or a dot on the map) to update the chapter readout.
- **Committee filter** — filter all eight members by regional chapter; the live count updates.
- **History rail** — the active year follows the milestone in view; the rail progress tracks the scroll.
- **Countdown** — live to 12 June 2027, 11:00 BST, with a pause/resume control and a static description for assistive technology.
- **Festival site plan** — five interactive zones; selecting Pasar Malam switches the illustration to its night-market lighting. The 11:00 / 18:00 toggle previews both states.
- **Programme tabs** — accessible tab pattern with roving tabindex, arrow/Home/End behaviour and `hidden="until-found"` panels so find-in-page can reach Sunday's programme.
- **Weekend plan** — save any programme event; view, remove or clear it. Stored in memory only.
- **Demo forms** — ticket tier calculator with a generated demo reference; join, volunteer, stall, affiliation and partnership mock forms with native validation and success states.
- **Newsletter** — first name and email validate locally, then show “nothing was sent or stored”. No network request, no storage.
- **Photo viewer** — every hero and history photograph is a button. Click or tap to lift it into a larger print viewer; Escape, the close button or a backdrop click returns focus to the photo.
- **Paper lift** — hero photos, history prints, the `42` seal and the two-door panels rise and cast a paper edge on hover/focus. All transforms are disabled under reduced motion.
- **Malay glossary** — dotted-underlined words open a small definition popover on the page.
- **Mobile menu** — a full-height native dialog with animated burger/close icon and staggered links.

---

## Accessibility

- Target: **WCAG 2.2 AA**.
- Semantic landmarks, a skip link, one `main`, one `h1`, ordered headings and named sections.
- Visible focus rings on every control.
- Native `<dialog>` modals with `closedby="any"`, focus containment and return focus built in, plus `overscroll-behavior` and a pointer-bounds light-dismiss fallback for browsers without `closedby`.
- Form fields have visible labels; errors use native validation plus an inline status message.
- The selected tab, active chip and saved state use both colour and shape/text.
- Motion is opt-in: `prefers-reduced-motion: reduce` reveals all content immediately, lights all tagline words, stops the countdown and removes spatial hovers.
- The countdown digits are hidden from assistive technology; a static sentence gives the exact opening time.
- Contrast is verified with axe (0 violations in the final pass). All text is at least 4.5:1 against its surface.

---

## Responsive behaviour

Tested at **320, 390, 768, 1280, 1440 and 1920px** with zero horizontal overflow. Key adaptations:

- Desktop nav becomes a full-height dialog menu below 1080px.
- Hero becomes a single column at 980px; the map stays full width.
- History rail becomes a horizontal year scroller at 980px.
- Committee cards go 4 → 3 → 2 → 1 columns.
- The festival site plan moves its zone controls below the illustration at 720px.
- Ticket cards stack; forms become single-column; the plan bar spans the bottom.

---

## Image phase

The current build integrates **ten of the 27 images**: the three hero photographs and the 1998–2023 history photographs. The 2026 network diagram, the committee portraits, the festival images, the two story portraits and the four involvement photographs are still pending or use vector fallbacks.

`IMAGE-PROMPTS.md` specifies all 27 slots — hero, eight history scenes, eight committee portraits, two festival images, two stories and four involvement images — with a single self-contained Gemini prompt, aspect ratio, filename and alt text for each.

To finish the photo-led version:

1. Generate each remaining image with the prompt and ratio in `IMAGE-PROMPTS.md`.
2. Save it under `assets/images/` using the exact filename in `assets/images/README.md`.
3. Replace the matching inline SVG with an `<img>` (keep the cut-corner frame and selvedge around it).
4. Change the caption to “AI-generated image of a fictional person/place”.
5. Keep the demo notice in the footer, menu, forms and map note.

The functional map, site plan, logo, favicon, icons and OG card stay vector.

## Assets and credits

- **Icons:** [Phosphor Icons](https://phosphoricons.com/) (MIT), fetched from the Iconify API and inlined as an SVG sprite. No emoji or Material icons are used.
- **Wau mark:** original SVG, authored for this project.
- **Archive photographs:** ten AI-generated documentary images (three hero, seven history) of fictional people and events, supplied for this demo. The 2026 network diagram remains an authored SVG.
- **Committee portraits:** original inline SVG, authored for this project. They are illustrations of fictional people, not photographs.
- **UK outline:** derived from [Natural Earth](https://www.naturalearthdata.com/) 1:50m Admin 0 countries (public domain), simplified and projected for the chapter map.
- **Type:** [Fraunces](https://fonts.google.com/specimen/Fraunces), [Manrope](https://fonts.google.com/specimen/Manrope) and [Geist Mono](https://fonts.google.com/specimen/Geist+Mono) via Google Fonts (SIL Open Font License).
- **OG card:** rendered from the authored `assets/og.svg` into `assets/og.png`.
- AI-generated images are used only for the hero and history archive. They depict fictional people and are labelled as such. They are not photographs of real people or events.

---

## Notes for the next editor

- `content.json` is the canonical copy. The HTML is intentionally static so every fact is readable without JavaScript. If you change a fact, change it in `content.json` first, then mirror it in `index.html`.
- The page is marked `noindex` on purpose: it describes a fictional organisation and should not compete with real results. Remove the robots meta only if the demo is replaced with a real organisation.
- The header is `position: sticky` at `top: 0`. If you change its height, update `--header-h` and `--anchor-offset` in `css/tokens.css` and `scroll-padding-top`. The top demo strip was removed; `--demo-h` is kept at `0` so the history rail and anchor offsets still resolve.
- The visual layer lives in `css/redesign.css`, loaded after the original styles. Add new visual rules there first; only change the older files if you are changing structure or interaction.
- Section transitions use the `.edge-top` class and `--edge-fill`. Each incoming section paints its own paper edge over the previous one. Add the class to the section and set the fill to its background colour.
- The mobile map's zone controls become a static legend after 720px by CSS only; the same buttons remain keyboard operable.
- All interactions are progressive: reading content and all facts work with JavaScript disabled; the forms, newsletter, plan, tabs, map and countdown need JavaScript.
- Reference captures and redesign review shots are in `.shots/reference/` and `.shots/redesign/`. They are not shipped.
