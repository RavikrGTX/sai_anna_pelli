# Ramya & Sai Kumar — bride's side · శుభ పత్రిక

The Gummadidala family's invitation for the same wedding as [`/sairamyam`](../sairamyam/README.md) (13 December 2026),
served at https://joinourmarriage.com/ramyawedssai.

It is a copy of the groom's-side site with these differences:

- **Content** from the bride's printed card (Telugu only, original photo in `source-card/ramyawedssai/`):
  Ramya is named first everywhere, "our eldest daughter", the hosts are Smt. & Sri Gummadidala Uma – Bhaskar,
  and the With Blessings chapter opens with the card's dedication to Smt. Gummadidala Suvarna and Late Sri Yadaiah.
- **The Patrika** chapter shows the single Telugu card (cropped from the family's photo) on an envelope.
- **Look**: an emerald-and-gold palette instead of maroon (the token names in `ramyawedssai.css` are unchanged),
  the seal is R · S instead of S · R, and Vinayaka is recoloured to match (`public/ramyawedssai/art/`).
- The card's "with best compliments" list is in `lib/wedding.ts` but not shown, as on the groom's side.

Everything else (chapters, animations, music, countdown, rites, maps, calendar files, share buttons) works as
on the groom's side. Edit facts in [`lib/wedding.ts`](lib/wedding.ts) and the metadata constants at the top of
[`layout.tsx`](layout.tsx). `opengraph-image.jpg` is the WhatsApp preview, rendered from the threshold screen.
