# Sai Kumar & Ramya — శుభ పత్రిక

A digital wedding patrika for 13 December 2026, served at https://joinourmarriage.com/sairamyam. Next.js 16 (App Router), Tailwind v4, Motion.

Everything for this invitation lives in this folder (`app/sairamyam/`) and its assets in `public/sairamyam/`. Run the site from the repo root (see the root README) and open http://localhost:3000/sairamyam.

## The story

The site tells the story of a single auspicious moment, the sumuhurtham. Each chapter is numbered in Telugu numerals, the way the pages of a patrika are.

| | Chapter | What happens |
|---|---|---|
| — | Threshold | The guest opens carved doors under a mango-leaf toranam. This first tap also starts the music. |
| ౦ | Invocation | The card's opening lines: the three blessings, Vinayaka, the title and the two names. |
| ౧ | Shloka | The navagraha shloka. Each word lights up as you scroll. |
| ౨ | Two Families | The Sangani and Gummadidala houses, joined by a thread that ties at the monogram. |
| ౩ | The Moment | A panchangam dial turns until Dhanussu lagnam reaches the pointer. The panchangam details and the countdown follow. |
| ౪ | The Rites | Kanyadanam, Jeelakarra Bellam, Mangalya Dharana, Talambralu and Saptapadi. These scroll sideways on desktop and down a vertical thread on phones. |
| ౫ | Celebrations | The morning kalyanam and the evening reception, each with directions and a calendar file. |
| ౬ | The Patrika | Both printed sides of the real card, with a full-size view and a download. |
| ౭ | With Blessings | The hosts, and the family names that close the card. |
| — | Finale | The guest showers akshintalu by a lit deepam, then shares the invitation on WhatsApp. |

## Editing

- **All wedding facts** are in [`lib/wedding.ts`](lib/wedding.ts) (in this folder). They were transcribed from both sides of the printed card in `source-card/`. Components never hard-code a fact.
- **Music** is set in `wedding.music.src` and points to `public/sairamyam/music/seetha-kalyana-vaibhogame.mp3` (a ~29 s clip that loops). To change it, drop another MP3 into `public/sairamyam/music/` (use a plain filename: no spaces, `#` or emoji) and update the path. If the file is missing, the music control hides itself.
- **Photos** under the akshintalu shower are set in `wedding.photos`. Put two portraits in `public/sairamyam/photos/` (portrait orientation, about 3:4) and set each `src`, e.g. `"/sairamyam/photos/sai.jpg"`. An empty `src` shows the framed placeholder.
- **Couple tag** (`#SaiRamyam`) is `wedding.hashtag`. It appears on the doors, at the families' knot, at the close and in the WhatsApp message.
- **Site URL**: share previews, the OG url and the WhatsApp/copy-link buttons all use `SITE_URL` from the root `lib/site.ts` plus `SLUG` from `lib/wedding.ts`.

## Artwork provenance

- **Ornaments** (toranam, lotus, mandala, corners, paisley, deepam, kalasham, ritual marks, sun and moon) are hand-built SVG in [`components/ornaments.tsx`](components/ornaments.tsx). They share one stroke weight and one set of foil gradients.
- **Monogram**: the S and R are vector outlines of Cormorant Garamond Italic (SIL Open Font License), interlaced in [`components/Monogram.tsx`](components/Monogram.tsx). The same glyphs make up `icon.svg` in this folder.
- **Vinayaka** (`public/sairamyam/art/`) was lifted from the family's own card and recoloured. The card scans in `public/sairamyam/card/` are shown exactly as they were printed.
- **Fonts**: Playfair Display, Cormorant Garamond, Noto Serif Telugu, Ramaraja and Inter. All are self-hosted through `next/font`.
- `opengraph-image.jpg` (this folder) is the WhatsApp/social preview, rendered from the threshold screen.
