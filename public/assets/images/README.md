# Image assets

All 27 AI-generated photographs of fictional people and places are integrated. Alt text, captions and intrinsic dimensions live in `src/data/images.ts`.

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

1. Export at 2x the largest CSS size.
2. Use high-quality JPEG under 350 KB per image where possible.
3. Keep explicit `width` and `height` to prevent layout shift.
4. Use `loading="lazy"` for everything below the hero; eager for the hero image.
5. Keep the cut-corner frames and selvedge edges; the image replaces only the artwork inside the frame.
6. Keep alt text and captions in `src/data/images.ts`.
7. Label every image as "AI-generated image of a fictional person/place".
8. Do not use a real person's face, a real organisation's logo, a flag or a real venue's signage.

## Status

**Integrated (27 of 27).** The original supplied JPGs are preserved outside the shipped asset folder at `.shots/user-originals/`.
