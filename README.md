# Join Our Marriage — joinourmarriage.com

Printed wedding cards turned into mobile-first invitation websites, shared on WhatsApp.
Next.js 16 (App Router).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Layout

| Path | What it is |
|---|---|
| `app/layout.tsx` | Bare shared root: `<html>`, `<body>`, `metadataBase`. No fonts or global CSS. |
| `app/page.tsx`, `app/page.module.css`, `app/opengraph-image.tsx`, `app/icon.svg` | The business landing page at `/`. |
| `lib/site.ts` | `SITE_URL` and the WhatsApp order `PHONE`. The only place the domain is written. |
| `app/<slug>/` | One couple's invitation: its own layout, metadata, fonts, CSS, components, data, OG image and icon. |
| `public/<slug>/` | That couple's images, card scans and music. |

Invitations so far (both for the same wedding on 13 Dec 2026):

- [`sairamyam`](app/sairamyam/README.md): Sai Kumar & Ramya, the groom's side.
- [`ramyawedssai`](app/ramyawedssai/README.md): Ramya & Sai Kumar, the bride's side.

## Adding a couple

Copy `app/sairamyam/` to `app/<newslug>/` and `public/sairamyam/` to `public/<newslug>/`, set `SLUG` and
the facts in `app/<newslug>/lib/wedding.ts`, the metadata constants at the top of its `layout.tsx`, and
replace the assets. Imports inside a couple's folder are relative, so the copy works as is.
Then search the new folder for anything still mentioning the previous couple (for example `lib/calendar.ts`).
