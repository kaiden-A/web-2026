# Image assets

This folder is ready for the 27 generated photographs specified in `../../../IMAGE-PROMPTS.md`.

## Naming

| Group | Files | Ratio |
| --- | --- | --- |
| Hero | `hero-communal-table.jpg`, `hero-teh-tarik.jpg`, `hero-london-rain.jpg` | 4:5, 1:1, 4:5 |
| History | `history-1998-bloomsbury.jpg`, `history-2001-festival.jpg`, `history-2006-network.jpg`, `history-2012-welfare.jpg`, `history-2017-arrival.jpg`, `history-2020-home.jpg`, `history-2023-field.jpg`, `history-2026-associations.jpg` | 3:2 |
| Committee | `committee-haris.jpg`, `committee-mei-ling.jpg`, `committee-kavitha.jpg`, `committee-adam.jpg`, `committee-siti-hajar.jpg`, `committee-daniel.jpg`, `committee-arvin.jpg`, `committee-jessica.jpg` | 4:5 |
| Festival | `festival-night-market.jpg`, `festival-satay.jpg` | 3:2, 4:5 |
| Stories | `story-aina.jpg`, `story-ravi.jpg` | 4:5 |
| Involvement | `involved-member.jpg`, `involved-volunteer.jpg`, `involved-affiliate.jpg`, `involved-partner.jpg` | 4:3 |

## Integration rules

1. Export at 2Ã— the largest CSS size.
2. Prefer WebP or high-quality JPEG, under 350 KB per image where possible.
3. Use explicit `width` and `height` to prevent layout shift.
4. `loading="lazy"` for everything below the hero; eager for the hero image.
5. Keep the existing cut-corner frames and selvedge edges; the image replaces only the vector scene inside the frame.
6. Use the alt text supplied in `IMAGE-PROMPTS.md`.
7. Change the caption from â€œauthored illustrationâ€ to â€œAI-generated image of a fictional person/placeâ€.
8. Do not use a real person's face, a real organisation's logo, a flag or a real venue's signage.

## Status

**Integrated (10):** `hero-communal-table.jpg`, `hero-teh-tarik.jpg`, `hero-london-rain.jpg`, `history-1998-bloomsbury.jpg`, `history-2001-festival.jpg`, `history-2006-network.jpg`, `history-2012-welfare.jpg`, `history-2017-arrival.jpg`, `history-2020-home.jpg`, `history-2023-field.jpg`.

**Pending (17):** all eight committee portraits, both festival images, both story portraits, all four involvement images and `history-2026-associations.jpg`. The 2026 network diagram is currently an authored illustration.

The original supplied JPGs are preserved outside the shipped asset folder at `.shots/user-originals/`.

