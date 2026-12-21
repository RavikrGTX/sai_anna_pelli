/**
 * What the landing page shows off: past orders and what families said about them.
 * Edit here; app/page.tsx only reads from this file.
 */

export type Order = {
  /** The invitation's path on this site: joinourmarriage.com/<slug>. */
  slug: string;
  couple: string;
  coupleTe: string;
  side: string;
  date: string;
  /** The printed card it was made from, shown as the cover. */
  card: { src: string; width: number; height: number };
  portraits: [string, string];
};

/** Newest first. */
export const orders: Order[] = [
  {
    slug: "ramyawedssai",
    couple: "Ramya & Sai Kumar",
    coupleTe: "రమ్య & సాయి కుమార్",
    side: "Bride's side · Gummadidala family",
    date: "13 December 2026",
    card: { src: "/ramyawedssai/card/card-telugu.jpg", width: 1240, height: 1560 },
    portraits: ["/ramyawedssai/photos/bride.jpg", "/ramyawedssai/photos/groom.jpg"],
  },
  {
    slug: "sairamyam",
    couple: "Sai Kumar & Ramya",
    coupleTe: "సాయి కుమార్ & రమ్య",
    side: "Groom's side · Sangani family",
    date: "13 December 2026",
    card: { src: "/sairamyam/card/card1.jpg", width: 1400, height: 1898 },
    portraits: ["/sairamyam/photos/groom.jpg", "/sairamyam/photos/bride.jpg"],
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  /** e.g. "Bride's father, Hyderabad" or "Sai & Ramya, Dec 2026". */
  detail: string;
  /**
   * true for layout placeholders. Drafts show only in `npm run dev` (with a "sample" badge)
   * and never on the live site, so no made-up review is ever published.
   */
  draft?: boolean;
};

// TODO: replace these dummy quotes with real words from families, then remove `draft`.
export const testimonials: Testimonial[] = [
  {
    quote:
      "Our guests kept messaging us just to say how beautiful the invitation was. It set the mood for the whole wedding.",
    name: "Sample couple",
    detail: "Dummy testimonial",
    draft: true,
  },
  {
    quote:
      "The elders loved that the map opened in one tap, and our friends abroad felt part of it from day one.",
    name: "Sample family",
    detail: "Dummy testimonial",
    draft: true,
  },
  {
    quote:
      "We just sent a photo of our card. What came back felt like a little film of our wedding.",
    name: "Sample couple",
    detail: "Dummy testimonial",
    draft: true,
  },
];
