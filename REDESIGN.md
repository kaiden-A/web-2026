# Rantau UK — redesign plan
### Inspired by Giving Kitchen (givingkitchen.org)

**Reviewed:** 7 December 2026
**Reference capture:** 32 desktop pages + 5 mobile pages in `.shots/reference/`
**Current-site capture:** `.shots/final-desktop-full.png`, `.shots/final-mobile-full.png` and section crops in `.shots/current-sheets/`

---

## 1. What was captured

Every main Giving Kitchen template was screenshotted full-page at 1440px, plus mobile views at 390px.

| Group | Pages |
| --- | --- |
| Home | `/` |
| Story | `/our-story/`, `/team-members/`, `/board-members/`, `/news-and-press/` |
| Help | `/how-we-help/`, `/how-we-help/financial-assistance/`, `/how-we-help/stability-network/`, `/how-we-help/mental-health-resources/`, `/how-we-help/qpr/`, `/clinic-comps/`, `/how-we-help/who-we-help/`, `/help/` |
| Proof | `/stories/`, story detail, `/why-giving-kitchen/`, `/why-giving-kitchen/our-impact/`, `/news-and-press/`, news detail |
| Action | `/get-involved/`, `/donate/`, `/get-involved/volunteer/`, `/get-involved/partner/`, `/get-involved/fundraise/`, `/get-involved/other-ways-to-give/`, `/get-involved/host-an-event/`, `/patron-society-giving/`, `/national-food-service-worker-day/` |
| Events | `/events/`, event detail |
| Contact | `/contact-us/`, `/careers/`, `/privacy-policy/` |

Contact sheets: `.shots/reference/sheets/tops-1.jpg` to `tops-5.jpg`
Readable strips: `.shots/reference/sheets/<page>-01.png` onwards
Settled viewport captures: `.shots/reference/live/`

---

## 2. What makes Giving Kitchen work

1. **It leads with people, not policy.** Every section begins with a face, a plate, a room, a quote. The organisation's facts arrive after the feeling.
2. **One huge idea per screen.** A single oversized statement, one number, or one image. Nothing competes.
3. **A warm, print-like palette.** Deep navy, coral, mustard, mint, sky blue and cream. Flat colour, no gradients. Colour is used as a room, not as decoration on cards.
4. **Two type voices in tension.** An extremely condensed, heavy display face for shouts; a soft serif for explanations and quotes. The mix makes the site feel edited rather than generated.
5. **A recognisable cut.** Buttons and photos have opposite corners clipped. The shape reads as a ticket, a label, a kitchen prep tag. It is repeated everywhere and never explained.
6. **Organic edges.** Sections end in hand-drawn waves and torn curves, like sheets of paper laid on a table. The page never feels like a stack of rectangles.
7. **Kitchen materials as pattern.** Subway tile, dotted paper, wavy line textures, hazard stripes and striped selvedge replace generic gradients.
8. **Generous, confident whitespace.** Sections are allowed to breathe. Text columns stay short; images get room.
9. **A clear two-door header.** “Donate” and “Ask for help” are always visible. The most important action is never more than one click away.
10. **Human proof is visual.** Numbers are enormous, captions are plain, and stories are given the same weight as the mission.

What we should **not** copy: the exact photography, the specific brand marks, the density of partner logos, or the exact page architecture. Rantau UK is a fictional one-page demo; it needs the warmth and confidence, not an imitation of the surface.

---

## 3. What the current Rantau UK site does well

Keep these:

- The **demo honesty** system (bar, footer note, form notes, illustration captions).
- The **woven-grid idea** and songket/batik world.
- The **one-page architecture** that lets a reviewer find every required section quickly.
- The **real interactions**: chapter explorer, committee filter, history rail, countdown, site-plan day/night toggle, programme tabs, weekend plan, demo forms, glossary.
- The **authored vector portraits** and the original archive scenes - distinctive and honest. The archive scenes have since been replaced by ten AI-generated photographs; the portraits remain vector.
- The **accessibility work**: semantics, focus, dialogs, reduced motion.
- The **copy voice**: warm, specific, a little playful, never bureaucratic.

The redesign is a change of temperature and hierarchy, not a rebuild of the product.

---

## 4. Design direction

### “A table laid for everyone.”

The page becomes a long communal table: cream linen, coral serving dishes, mustard light, midnight-blue evening, mint tiled walls. Giving Kitchen's editorial confidence is translated into Rantau's songket world rather than copied literally.

Three rules:

1. **Warmth before information.** Every major section opens with a human statement or a human image before its data.
2. **One shout, one explanation.** A huge display line or number, followed by a short serif paragraph.
3. **Cut, curve and weave.** Cards are clipped like tickets; sections end in woven/torn edges; the selvedge stripe replaces the generic border.

### Palette

| Role | New value | Use |
| --- | --- | --- |
| Paper | `#F8F2E4` | Main daylight ground |
| Paper deep | `#F0E6D2` | Alternate warm ground |
| Ink | `#14224B` | Type, navy chapters |
| Ink soft | `#3E4B6B` | Body copy |
| Coral | `#C8471F` | Primary action, large numbers, key words |
| Coral bright | `#E85B2A` | Large decorative numerals only |
| Mustard | `#EFB13C` | Thread, highlights, festival light |
| Mint | `#CFE2D6` | Stats band, impact panels |
| Sky | `#C6E3F6` | Notices, secondary panels |
| Blush | `#F3D8CB` | Warm inset panels |
| Night | `#101C3E` | Festival and footer |
| Night raised | `#1A2A57` | Night cards |
| Line | `#DFD5C2` | Rules on cream |

Contrast is checked: coral text uses `#B83B18` where it is small; mustard is never used for body text on cream.

### Type

- **Fraunces** (variable serif) for headlines, pull quotes and big numbers. It is warm, slightly literary, and has an italic that can carry a single word.
- **Manrope** (existing) for body, navigation and UI. Extended to 800 for the giant chapter labels.
- **Geist Mono** stays for facts, dates, routes and labels.

Hierarchy:

- Hero and chapter labels: `clamp(3.5rem, 8vw, 7rem)`, uppercase, 800, tight tracking, two-tone.
- Section decks: Fraunces 600, `clamp(1.6rem, 2.8vw, 2.5rem)`.
- Body: 17–18px, 1.65 line-height, 62–68ch maximum.
- Quotes: Fraunces 500 italic, 28–44px.
- Never more than one giant element per viewport.

### Shape and surface

- **Double-cut corners** on buttons, media frames and feature cards: top-left and bottom-right clipped 14–22px. Implemented with pseudo-element clip paths so focus outlines stay rectangular and visible.
- **Paper edges** between sections: an irregular, hand-cut wave mask, 28–44px tall. The wave is authored once as SVG and reused with different fills.
- **Selvedge stripe**: a 12–18px repeating diagonal or vertical stripe in coral/cream/navy, used under media, at section edges, and in the footer. This replaces Giving Kitchen's hazard stripe with a songket selvedge.
- **Songket dot lattice**: a tiny diamond dot grid at 4–6% opacity on cream and sky panels. Used on one or two sections only, never everywhere.
- **Dotted rules**: 2px spaced dots in mint/ink, replacing thin solid dividers in stats and story grids.
- **Night texture**: very low-contrast concentric wave lines on the festival chapter, like a batik ground.

### Buttons

- Primary: coral fill, cream text, double-cut corners, uppercase 12px 800 with 0.08em tracking.
- Secondary: transparent, 1.5px ink or cream border, same cut.
- Text links: coral, 12px 800 uppercase, arrow that moves 3px on hover.
- Minimum target 44px; focus ring 3px mustard offset 3px.

### Motion

- Keep the existing reveal and countdown systems. Add only two authored moments:
  - a 6–10px parallax drift on the hero collage and festival poster;
  - a gentle lift/fade on story and involvement cards.
- All motion off under `prefers-reduced-motion`, and no essential content depends on it.

---

## 5. Page-by-page changes

### Header and top strip

- The top demo strip was removed after review at the client's request. The header now begins at the top of the viewport; the demo notice remains in the footer, mobile menu, forms and map note.
- Header becomes **deep navy**, with a coral mark and cream navigation. This immediately signals the new temperature and frames the hero.
- Add a quiet “Join free” text link beside the coral “Festival tickets” button, giving the site the same two-door clarity as Giving Kitchen.
- Mobile menu becomes a navy chapter sheet with enormous Fraunces links, coral numerals and a footer CTA.

### Hero

- Replace the polite two-column card layout with a **full-bleed midnight-blue opening** and a warm collage:
  - left: a place line, a huge Fraunces headline with italic coral/gold emphasis, a short serif lede, two clear actions, and the `anak rantau` note;
  - right: the chapter map as a cream **postcard**, tilted 1–2°, with a clipped corner;
  - above it: a three-photo community collage (communal table, teh tarik, rainy London);
  - overlapping the postcard: a circular **42 associations** seal.
- Add a caption: “AI-generated images of a fictional network” to keep the honesty visible.
- End the hero on a curved edge into the mint stats band.

### New stats band

- Turn the thin fact strip into a full-width **mint, curved stats band** directly after the hero.
- Four giant coral numerals: 42 associations, 7 chapters, 5,800+ members, 100% volunteer-run.
- Dotted dividers, short navy captions, and two quiet actions: “Read our story” and “Why we exist”.
- This is the clearest Giving Kitchen borrow, and it gives the page an immediate emotional proof point.

### Tagline moment

- Promote the scroll-lit sentence to a **full editorial spread**: Fraunces 48–72px, centered-left, with the first few words in coral and a large coral quote mark.
- Keep the word-by-word illumination, but make the unlit state a warm ink-3 so the whole sentence remains readable.
- Add the “merantau” glossary interaction here as the page's one moment of language.

### History

- Add a **chapter masthead**: a two-tone “OUR STORY” label, with the existing sentence as the Fraunces deck and the intro as body.
- Remove the heading from the narrow sticky rail; the rail becomes a pure year index with a mustard progress line.
- Milestone cards lose their white box and thin border. Each becomes a **print spread**: large clipped illustration, a selvedge stripe, a giant coral year, a Fraunces title and a short body.
- Stagger image heights slightly (not alignment) to avoid a monotonous column.
- Add one full-width pull quote from the founders' story between milestones 4 and 5.

### Vision and mission

- Chapter masthead: “WHY RANTAU”.
- The big statement becomes a **Fraunces italic manifesto** on cream, with a coral underline and a short mission paragraph.
- Commitments become four **numbered ledger cells** with coral 01–04, Fraunces titles and dotted separators. No icon tiles.
- Values become a horizontal three-column band with large Malay words, small definitions and a subtle songket motif, separated by dotted rules.
- Background shifts to sky-blue for this section, then back to cream, giving the page a clear “why” room.

### Committee

- Chapter masthead: “THE PEOPLE”.
- Portraits get larger and lose the white card shell. Each becomes a **colour-block portrait plate** with a clipped corner, a selvedge strip, and the name/role/bio beneath on cream.
- Role becomes coral uppercase; name becomes Fraunces; route stays mono.
- The pull quote becomes italic serif, set off by a mustard rule.
- Filter chips become square-cut tags; selected state uses ink fill and a coral dot.
- Keep an honesty note. It now says the archive images are AI-generated, the 2026 network diagram is an illustration, and all people/places are fictional.

### Festival chapter

- Keep the midnight world, but make it feel like a **night market poster**, not a dashboard:
  - irregular curved top and bottom edges;
  - low-contrast concentric wave lines in the navy;
  - a mustard “FESTIVAL RANTAU 2027” label, a Fraunces headline with a coral italic phrase, and a tilted poster card with the dates and venue;
  - countdown as four giant numerals on the open ground, not in a boxed card.
- Restyle the 2026 stats as a coral/mustard ledger row.
- Enlarge the site plan and give it a clipped cream frame; keep the day/night toggle and zones exactly as they are.
- Programme rows get dotted dividers and coral times; ticket cards get double-cut corners, one coral feature card, and mustard buttons.
- Add a selvedge strip at the top and bottom of the chapter.

### Voices

- Chapter masthead: “STORIES”.
- Replace the two equal white cards with a **story spread**:
  - a large navy feature card with a clipped portrait/illustration, coral quote mark, big Fraunces quote, cream attribution and a mustard “Read more” arrow;
  - a smaller cream card for the second voice, with a circular avatar and dotted rule.
- Place the section on a sky dotted-lattice panel with organic edges.
- Keep both supplied testimonials, verbatim.

### Get involved

- Chapter masthead: “GET INVOLVED”.
- Four paths become **large cut-corner cards** on warm paper, each with a coloured top plate (mint, blush, sky, mustard), a bespoke line icon at 56px, a Fraunces title, short body and coral arrow.
- Keep the existing ledgers' honesty, but make the cards feel like invitations rather than form rows.
- Close with a **two-door CTA band**: coral “Join the network” and navy “Get festival tickets”, with large Fraunces headings, exactly the pattern Giving Kitchen uses for Ask/Donate.

### Footer

- Add a curved top edge and a deep navy ground with a low-contrast wave texture.
- Big coral “Rantau” wordmark; “Far from home, close at heart.” in Fraunces italic.
- Add a **demo newsletter** block: first name + email, one button, a plain note that nothing is sent or stored, and an inline success message. This is a design pattern from the reference, implemented honestly.
- Keep contact, social and explore columns; set headings in mustard mono and links in cream.
- Add a bottom selvedge strip in coral/cream/navy and a clear demo credit line.

### 404

- Rebuild in the new world: midnight background, enormous Fraunces “Far from home?”, a tiny map/thread motif, a coral “Back to the table” button and the demo note.
- Keep `noindex`.

---

## 6. What changes in code

- `css/tokens.css`: new palette, type families, cut/edge tokens, larger display scale.
- `css/redesign.css` (new, loaded last): the full visual layer — header, hero, stats, mastheads, history, vision, committee, festival, voices, involvement, footer, 404, responsive adjustments.
- `index.html`: new hero composition, stats band, section mastheads, story spread, involvement CTA, footer newsletter; existing content and interactions preserved.
- `js/app.js`: demo newsletter handler (no network, no storage), plus safe no-op guards.
- `404.html`: new layout and shared styles.
- `DESIGN.md`, `PRODUCT.md`, `README.md`: updated to describe the new system and the reason for the change.

No build step, no backend and no new dependencies. Ten of the 27 image slots are integrated (three hero, seven history); the remaining 17 keep their vector fallbacks. The prompts for the whole set are in `IMAGE-PROMPTS.md`. The demo notice stays visible in the footer, menu, forms and map note.

---

## 7. Quality gates

- Screenshot every major section at 1440, 768 and 390 after the build.
- No horizontal overflow at 320px.
- All text ≥ 4.5:1 against its surface; large display text ≥ 3:1.
- Keyboard: skip link, nav, filters, tabs, dialogs, forms, newsletter, glossary, back-to-top.
- Reduced motion: no parallax, no reveal delay, countdown static.
- Forms and newsletter send/store nothing; success copy says so.
- Demo notice visible in the menu, forms, footer and map note; the fixed top strip was removed at the client's request.
- Compare before/after full-page captures and keep the captures in `.shots/`.

---

## 8. What is deliberately not changing

- One-page architecture and section order (hero → story → why → people → festival → stories → involvement).
- All factual copy and figures from `content.json`.
- The chapter explorer, filters, countdown, site plan, programme tabs, weekend plan, ticket calculator and mock forms.
- The authored illustrations and the "illustration, not photograph" honesty.
- The noindex / fictional-organisation positioning.

---

## 9. Build result

The redesign is implemented in `css/redesign.css`, with supporting changes to `index.html`, `js/app.js`, `404.html`, `assets/favicon.svg` and `assets/og.png`.

Final verification:

| Check | Result |
| --- | --- |
| Desktop full page | 1440 × 16,345 |
| Tablet full page | 768 × 20,769 |
| Mobile full page | 390 × 24,011 |
| Horizontal overflow at 320 / 360 / 768 / 1024 / 1100 / 1280 / 1920 | None |
| Axe WCAG 2.1/2.2 A + AA | 0 violations on desktop, mobile and 404 |
| Reduced motion | All 27 tagline words lit, no reveal opacity, countdown static, no card animations |
| Interactions | Chapter explorer, committee filter, history rail, plan save, day/night toggle, programme tabs, glossary, ticket modal, newsletter, photo viewer, paper lifts and countdown pause all pass |
| Console errors | None |
| Demo honesty | No network requests from forms; newsletter success states “nothing was sent or stored” |

Final captures:

- `.shots/redesign/desktop-full.png`, `tablet-full.png`, `mobile-full.png`
- `.shots/redesign/desktop-hero.png`, `mobile-hero.png`, `mobile-menu-new.png`
- `.shots/redesign/popup-hover2.png`, `popup-portrait-fit.png`, `popup-landscape-fit.png`, `popup-mobile-final.png`, `popup-doors.png`, `popup-history.png`, `popup-history-open.png`
- `.shots/redesign/404.png`, `404-320.png`
- `.shots/redesign/320-hero.png`, `320-festival.png`
- `.shots/compare-hero.jpg`, `.shots/compare-full.jpg`
- Reference audit sheets in `.shots/reference/sheets/` and `.shots/reference/live/`
