# Design

**Rantau UK · WEB '26 · December 2026**

## World

**A table laid for everyone.** The page is a long communal table: warm cream linen, coral serving dishes, mustard light, mint tiled walls and a midnight-blue evening. It keeps Rantau's songket grid, but the grid is now a selvedge, a dotted rule, a hand-cut paper edge and a chapter composition rather than a visible cage around every section.

The redesign takes its confidence from [Giving Kitchen](https://givingkitchen.org/): one huge idea per screen, people before policy, a warm print palette, clipped ticket corners, curved paper transitions and a clear two-door header. It does not copy Giving Kitchen's photography, page architecture or brand marks. Rantau UK remains a fictional, one-page, hybrid photographic and illustrated demonstration.

## Palette

| Token | Value | Role |
| --- | --- | --- |
| `--paper` | `#F8F2E4` | Daylight ground |
| `--paper-2` | `#F0E6D2` | Alternate warm ground |
| `--ink` | `#14224B` | Type, navigation, night chapter |
| `--ink-2` | `#3E4B6B` | Body copy |
| `--ink-3` | `#5B6780` | Metadata that still passes AA |
| `--cream` | `#FFF8EC` | Type on ink and coral |
| `--coral` | `#C8471F` | Primary action, key words |
| `--coral-bright` | `#E85B2A` | Large decorative numerals only |
| `--mustard` | `#EFB13C` | Thread, lanterns, festival light |
| `--mint` | `#CFE2D6` | Stats and impact panels |
| `--sky` | `#C6E3F6` | Vision, stories, notices |
| `--blush` | `#F3D8CB` | Newsletter and warm insets |
| `--night` | `#101C3E` | Hero, festival, footer |
| `--night-2` | `#1A2A57` | Night panels |
| `--line` | `#DFD5C2` | Rules on cream |

No gradient text. Backgrounds are flat colour plus a small number of authored patterns: songket dot lattice, concentric night-market linework and the selvedge stripe.

## Type

- **Fraunces** — display serif, headlines, pull quotes, names, ticket numerals. Weights 500–700, italic for one word or one quote. This is the warm editorial voice.
- **Manrope** — body, navigation, labels and the giant chapter mastheads. Extended to 800 for display caps. It keeps the interface plainspoken.
- **Geist Mono** — facts, dates, routes, coordinates and captions. Used as data, never as a costume.

Hierarchy:

- Hero: `clamp(3.15rem, 7.2vw, 6.3rem)`, line-height 0.92.
- Chapter mastheads: `clamp(2.7rem, 6.4vw, 5.8rem)`, uppercase, 800, tight tracking, with the first word in coral.
- Section decks: Fraunces 600, `clamp(1.65rem, 3vw, 2.55rem)`.
- Body: 17px, 1.65 line-height, 55ch maximum.
- Quotes: Fraunces italic, 28–44px.
- Captions: 9–11px mono, but never the only place a fact appears.

`text-wrap: balance` on headings and `pretty` on body copy.

## Shape and surface

- **Two opposite cut corners** on buttons, media frames and feature cards (top-left and bottom-right, 14–36px). This is the site's signature, replacing the generic rounded card. Focus outlines stay rectangular and visible.
- **Paper edges**: an irregular hand-cut wave in the colour of the incoming section, drawn with a CSS mask. Stats, vision, committee, festival, voices, involvement and footer each arrive on their own edge.
- **Selvedge stripe**: a three-colour coral/mustard/ink ribbon used under feature media and at the footer. Repeated media use a quieter two-colour ribbon.
- **Songket dot lattice**: tiny diamonds at 4–8% opacity on the hero, vision and stories. One or two rooms, not every room.
- **Dotted rules** in mint/ink replace thin solid dividers in stats, commitments and values.
- **Concentric night linework** and a dot field give the festival chapter depth without a gradient.

## Layout

- 1280px maximum, fluid 20–48px gutters, 72–120px section rhythm.
- Chapter mastheads use a two-column editorial split: the huge label on the left, the Fraunces deck and body on the right. On mobile they stack.
- Hero: a dark opening with a two-column editorial split. The copy carries the headline, actions and language note; the visual is a photo collage (communal table, teh tarik, rainy London) above the chapter map postcard, with a coral `42` seal.
- History: a full-width masthead, then a sticky year index beside a vertical print archive. Each milestone is an image-led spread, not a card.
- Vision: a sky room with a midnight manifesto card and a four-cell numbered ledger.
- Committee: a four-column portrait index (three, two, one at breakpoints) with colour-block portrait plates and editorial captions.
- Festival: a midnight poster chapter, the deliberate change of light. Countdown, site plan, programme and tickets keep their existing interactions.
- Stories: one large midnight feature quote and one cream aside, on a dotted sky panel.
- Involvement: four cut-corner invitation cards on paper, followed by a two-door closing band.
- Footer: newsletter panel above a night footer with a curved top and a selvedge baseline.

## Components

- **Buttons:** uppercase 11–12px, 800 weight, 0.075em tracking, 48px minimum height, double-cut corners. Primary coral, secondary ink outline, gold on night, cream outline on night. Arrows move 3px on hover.
- **Header:** midnight bar, coral mark, cream nav, a quiet “Join free” link and a coral “Festival tickets” button. It sits at `top: 0`; the fixed demo strip was removed at the client's request and the notice now lives in the footer, menu and forms.
- **Chapter mastheads:** label + deck + body, with a rule beneath. No small eyebrow kickers.
- **Stats:** a mint band with four giant coral numerals, dotted dividers, short captions and two actions.
- **History:** coral year, Fraunces title, an archive photograph in a cut-corner frame with a selvedge edge, and a full-width mission quote between milestones.
- **Vision:** midnight manifesto card with a mustard label, a numbered commitment ledger and a three-column values row.
- **Committee:** illustration plates, coral role, Fraunces name, mono route, short bio, italic pull quote, filter tags.
- **Festival:** mustard countdown poster, coral/mustard ticket cards, cream site plan, dotted programme rows, gold actions.
- **Stories:** midnight feature card with a coral quote mark and mustard selvedge; cream aside with a dotted rule.
- **Involvement:** pastel icon plates, Fraunces titles, coral arrows, honest demo footer.
- **Two doors:** coral “Join the network” and navy “Come to the festival” panels with full-width action rows.
- **Newsletter:** blush panel with a plain-language demo notice and an inline success state. Nothing is sent or stored.
- **Photo viewer:** every hero/history photo is a button. It lifts from its frame into a cream print viewer with a caption and AI disclosure. Native `<dialog>`, focus return, Escape and light dismiss.
- **Paper lift:** hero photos, history prints, the `42` seal and the two-door panels cast a paper edge and rise on hover/focus. The clipped frames sit inside unclipped shadow wrappers so the cut corners keep their shadow.
- **Dialogs:** native `<dialog>`, cream shell, cut corners, Fraunces title. Forms keep their existing validation and success states.

## Motion

- Base curve `cubic-bezier(0.22, 1, 0.36, 1)`. Layout 300–500ms; colour 200–300ms; hover lifts 2–5px, never theatrical.
- One authored scroll moment remains: the tagline illuminates word by word. Sections reveal once on entry, then stay readable.
- The countdown has a pause control and a static sentence for assistive technology.
- Photo prints lift 6–8px on hover/focus and open from their own frame into the print viewer; the lift is a shadow-and-transform effect, never a layout shift.
- `prefers-reduced-motion: reduce` removes parallax, entrance transforms, collage rotation, hover lifts, photo lifts and the viewer’s scale-in, and reveals all content immediately.

## Illustration and photography

The build is deliberately hybrid. **All 27 image slots use AI-generated documentary photographs** of fictional people and places: three hero images, eight history photographs, eight committee portraits, two festival photographs, two story portraits and four involvement photographs. The chapter map, festival site plan, brand marks and icons remain authored vector.

The hero photo strip is a three-frame collage above the map postcard: the communal table, the teh tarik pour and the rainy London street. History photographs sit inside the same cut-corner frame and selvedge as the old illustrations. Committee portraits replace the vector plates, story portraits sit inside the voice cards, involvement cards carry a photographic banner, and the festival adds a night-market and satay pair. The history and committee notes say the images are AI-generated depictions of fictional people.

Alt text, captions and intrinsic dimensions live in `src/data/images.ts`. Do not use a real person's face, a real organisation's logo, a flag or a real venue's signage.

## Copy

- English, with Malay used naturally and explained in place: *merantau*, *anak rantau*, *kampung*, *gotong-royong*, *muhibbah*, *hormat*, *balik kampung*, *Jalan Makan*, *Pentas Utama*, *Pasar Malam*.
- Every number and name comes from `content.json`. No customer, sponsor, award or proof is invented beyond the supplied fictional brief.
- System messages are calm and specific: “Demo only — nothing is sent or stored.” Forms never send data.

## Accessibility

- Semantic landmarks, one `main`, one `h1`, ordered headings, labelled sections, skip link.
- Native dialogs and popovers, focus return, light dismiss and `overscroll-behavior: contain`.
- Tabs keep roving tabindex, arrow/Home/End keys and `hidden="until-found"` panels.
- Forms keep visible labels, required fields, native validation, inline status and a focused success heading.
- All text passes 4.5:1; display text at 3:1 or better. Coral is used for large type or paired with cream at 4.54:1. `coral-deep` is used for small coral text. Axe (WCAG 2.1/2.2 AA) reports 0 violations in the final pass.
- Focus rings are 3px mustard with 3px offset. Selection is mustard on ink.
- Every motion, filter, plan, map and glossary interaction has a keyboard and reduced-motion path.
- 320px is the minimum width; no horizontal overflow.

## Next.js page shells

The one-page story is preserved. The topic pages reuse the same tokens and add a small set of editorial shells:

- **Page hero** — midnight field, dotted texture, breadcrumbs, a mustard mono label, a Fraunces headline with one italic accent, a 62ch lede, mono metadata and two actions. Primary coral, secondary cream outline.
- **Answer block** — a white panel with a coral left rule, a mono label and a 40–60 word direct answer. It is the first content block on topic pages.
- **Fact grid** — four cells on a hairline grid, coral display numerals and mono labels.
- **FAQ** — native `<details>` rows on dotted rules. The summary uses Fraunces; the answer is body copy. No JavaScript is required to read an answer.
- **Chapter cards** — three-column cut-corner cards with a mono city label, Fraunces chapter name and an “Open chapter” arrow.
- **Profile cards** — a portrait plate and a compact committee profile for chapter pages.
- **Glossary grid** — two-column definition cards on a hairline grid, each with a stable anchor.
- **Page CTA** — a paper panel with a display question and two actions, closing every topic page.
- **Footer** — a fourth “More” column for topic pages, accessibility and the AI-readable files. The demo notice remains in the brand column.

## SEO and AI-search surfaces

These are part of the design system, not an afterthought:

- Every page has one `h1`, a unique title, a canonical URL and a description that says what the page is for.
- The structured data is generated from the same data as the visible page. FAQ answers in JSON-LD are the same strings as the visible answers.
- `llms.txt`, `llms-full.txt` and the `.md` mirrors use the site's own voice and facts; they are not a separate marketing surface.
- The visible “Demo content — fictional organisation” label, the sample contact details and the fictional venue are repeated in metadata and schema descriptions.
- Discovery files are linked from the footer so people and agents can find them without guessing a path.

## Contrast repairs

The axe pass found two marginal cases in the original palette. They are fixed in `pages.css`, not by changing the tokens:

- The venue note on the night panel uses 0.55 cream instead of 0.50.
- The feature ticket card uses `--coral-deep` with cream labels, so the small label passes 4.5:1.

## Rules for future work

1. Keep the demo notice visible in the footer, menu, forms and map note. It is part of the design system, not a footnote.
2. Do not introduce official crests, the Jata Negara or real BPN UK assets.
3. Keep the page readable without JavaScript; interactions may enhance, never gate the facts.
4. Use the chapter masthead and the cut-corner language before adding another row of floating cards.
5. Use one giant display moment per viewport. Do not stack two competing shouts.
6. Keep coral for action and large numerals; use `coral-deep` for small text. Never mustard for body text on cream.
7. Any new illustration should be authored vector in the same flat, warm, two-tone-plus-mustard language. Any new photograph must be AI-generated, depict fictional people/places, and carry the “AI-generated image” label.
8. Any new form must say what it does, send nothing, and show a calm success state.
9. Prefer paper edges, dotted rules and selvedge over generic rounded cards and drop shadows.
10. If a section starts to feel like a dashboard, reduce it to one headline, one number or one image and let it breathe.
11. Indexing follows the deployment: on for production, off for previews, with `ALLOW_INDEXING` as the override. Repeat the fictional-demo label in titles, descriptions and schema descriptions.
12. Give each fact family one owning page. If a page summarises another, link to the owner instead of duplicating the full fact set.
13. When you add a page or a fact family, update the sitemap, the Markdown generators and `llms.txt` in the same change.
14. Do not write separate content “for AI”, invent third-party authority or add schema that the visible page does not support.
