/**
 * Single source of truth for every wedding fact shown on the site.
 * Everything here is transcribed from the printed invitation (English + Telugu sides,
 * kept in /source-card). Edit here — components only read from this file.
 */

import { SITE_URL } from "@/lib/site";

/** This couple's path on the site: joinourmarriage.com/<slug>. Assets live in /public/<slug>/. */
export const SLUG = "sairamyam";

/** The address guests share: always the public domain, whichever host the page was opened on. */
export const INVITE_URL = `${SITE_URL}/${SLUG}`;

export const wedding = {
  groom: {
    name: "Sai Kumar",
    nameTe: "సాయి కుమార్",
    honorific: "Chi.",
    honorificTe: "చి॥",
    qualification: "B.Tech.",
    initial: "S",
    relation: "Youngest son of",
    relationTe: "మా కనిష్ఠ పుత్రుడు",
    family: "Sangani",
    familyTe: "సంగని",
    parents: "Smt. & Sri Sangani Anjamma – Venkatesham",
    parentsTe: "శ్రీమతి & శ్రీ సంగని అంజమ్మ – వెంకటేశం",
  },
  bride: {
    name: "Ramya",
    nameTe: "రమ్య",
    honorific: "Chi. La. Sow.",
    honorificTe: "చి॥ ల॥ సౌ॥",
    qualification: "MBA",
    initial: "R",
    relation: "Eldest daughter of",
    relationTe: "ప్రథమ పుత్రిక",
    family: "Gummadidala",
    familyTe: "గుమ్మడిదల",
    parents: "Smt. & Sri Gummadidala Uma – Bhaskar",
    parentsTe: "శ్రీమతి & శ్రీ గుమ్మడిదల ఉమ – భాస్కర్ గార్ల",
  },

  blessings: [
    { en: "Srirasthu", te: "శ్రీరస్తు" },
    { en: "Shubhamasthu", te: "శుభమస్తు" },
    { en: "Avighnamasthu", te: "అవిఘ్నమస్తు" },
  ],

  titleTe: "వివాహ మహోత్సవ ఆహ్వాన శుభ పత్రిక",
  titleEn: "Wedding Invitation",

  shloka: {
    lines: [
      "ఆదిత్యాది గ్రహాస్సర్వే స్వనక్షత్ర స్వరాశయః ।",
      "కుర్వంతు మంగళం తాభ్యాం యయోరుద్వాహ పత్రికా ॥",
    ],
    meaning:
      "May the Sun and all the planets, each in its own star and sign, bring auspiciousness to the two whose wedding this patrika announces.",
  },

  inviteEn:
    "We solicit your gracious presence with family and friends on the auspicious occasion of the marriage of our youngest son",
  inviteTe:
    "ఇచ్చి వివాహము జరిపించుటకు పెద్దలచే నిశ్చయించడమైనది. కావున తామెల్లరు సకుటుంబ సపరివార సమేతముగా విచ్చేసి నూతన వధూవరులను ఆశీర్వదించి, భోజన తాంబూలాదులను స్వీకరించి మమ్మానందింపజేయ ప్రార్థన.",

  /** The panchangam line exactly as the Telugu card states it. */
  panchangamTe:
    "స్వస్తిశ్రీ చాంద్రమాన శ్రీ పరాభవ నామ సంవత్సర కార్తీక మాస శుద్ధ చవితి ఆదివారం తేది 13-12-2026 ఉదయం గం॥ 10:30 ని॥లకు శ్రవణా నక్షత్రయుక్త ధనుస్సు లగ్న పుష్కరాంశ సుముహూర్తమున",
  panchangam: [
    { label: "Samvatsaram", labelTe: "సంవత్సరం", value: "Parabhava", valueTe: "శ్రీ పరాభవ" },
    { label: "Masam", labelTe: "మాసం", value: "Kartika", valueTe: "కార్తీక" },
    { label: "Tithi", labelTe: "తిథి", value: "Shuddha Chavithi", valueTe: "శుద్ధ చవితి" },
    { label: "Vaaram", labelTe: "వారం", value: "Sunday", valueTe: "ఆదివారం" },
    { label: "Nakshatram", labelTe: "నక్షత్రం", value: "Shravana", valueTe: "శ్రవణా" },
    { label: "Lagnam", labelTe: "లగ్నం", value: "Dhanussu · Pushkaramsha", valueTe: "ధనుస్సు · పుష్కరాంశ" },
  ],

  events: [
    {
      id: "kalyanam",
      kind: "day" as const,
      title: "Sumuhurtham",
      titleTe: "కళ్యాణ వేదిక",
      dayLabel: "Sunday",
      dayLabelTe: "ఆదివారం",
      dateLabel: "13 December 2026",
      dateTe: "13-12-2026",
      timeLabel: "10:30 a.m.",
      timeTe: "ఉదయం గం॥ 10:30 ని॥లకు",
      note: "Dhanussu Lagnam",
      start: "2026-12-13T10:30:00+05:30",
      // No end time is printed on the card; calendar entries use a modest 3-hour block.
      calendarHours: 3,
      venue: "Indrasena Reddy Gardens",
      venueTe: "ఇంద్రసేనా రెడ్డి గార్డెన్స్",
      address: ["Vill. & Mdl. Jinnaram", "Sangareddy Dist."],
      addressTe: ["గ్రా॥ & మం॥ జిన్నారం", "సంగారెడ్డి జిల్లా"],
      mapsQuery: "Indrasena Reddy Gardens, Jinnaram, Sangareddy, Telangana",
    },
    {
      id: "reception",
      kind: "night" as const,
      title: "Reception",
      titleTe: "రిసెప్షన్",
      dayLabel: "Tuesday",
      dayLabelTe: "మంగళవారం",
      dateLabel: "15 December 2026",
      dateTe: "15-12-2026",
      timeLabel: "7:00 p.m. onwards",
      timeTe: "రాత్రి 7:00 గం॥ల నుండి",
      note: "",
      start: "2026-12-15T19:00:00+05:30",
      calendarHours: 3,
      venue: "Devi Gardens",
      venueTe: "దేవి గార్డెన్స్",
      address: ["Toopran", "Medak Dist."],
      addressTe: ["తూప్రాన్", "మెదక్ జిల్లా"],
      mapsQuery: "Devi Gardens, Toopran, Medak, Telangana",
    },
  ],

  /** The moment the countdown runs to. */
  muhurtham: "2026-12-13T10:30:00+05:30",

  invitedBy: {
    label: "Invited by",
    labelTe: "ఆహ్వానించువారు",
    names: "Smt. & Sri Sangani Anjamma – Venkatesham",
    namesTe: "శ్రీమతి & శ్రీ సంగని అంజమ్మ – వెంకటేశం",
  },

  compliments: {
    label: "With best compliments from",
    labelTe: "అభినందనలతో",
    names: [
      { en: "S. Kavya – Rajesh Kumar", te: "సంగని కావ్య – రాజేష్ కుమార్" },
      { en: "M. Rani – Srinivas", te: "మంచాల రాణి – శ్రీనివాస్" },
      { en: "K. Lavanya – Shekar", te: "కంటెం లావణ్య – శేఖర్" },
      { en: "S. Swapna – Kondal", te: "సుబ్బూరి స్వప్న – కొండల్" },
      { en: "S. Nagaraju", te: "సంగని నాగరాజు" },
    ],
    closing: "Near & Dear",
    closingTe: "మరియు బంధుమిత్రులు",
  },

  card: {
    english: { src: "/sairamyam/card/card1.jpg", width: 1400, height: 1898, alt: "The printed wedding invitation, English side" },
    telugu: { src: "/sairamyam/card/card2.jpg", width: 1400, height: 1958, alt: "The printed wedding invitation, Telugu side" },
  },

  /** The couple's wedding tag, shown on the doors, at the knot and at the finale. */
  hashtag: "SaiRamyam",

  /**
   * Two photographs shown under the akshintalu shower. Leave `src` empty to show the
   * framed placeholder; drop images in /public/sairamyam/photos and set the path, e.g. "/sairamyam/photos/sai.jpg".
   */
  photos: [
    { src: "/sairamyam/photos/groom.jpg", alt: "Sai Kumar, the groom", caption: "Sai Kumar", captionTe: "సాయి కుమార్" },
    { src: "/sairamyam/photos/bride.jpg", alt: "Ramya, the bride", caption: "Ramya", captionTe: "రమ్య" },
  ],

  music: {
    src: "/sairamyam/music/seetha-kalyana-vaibhogame.mp3",
    title: "Seetha Kalyana Vaibhogame",
  },
} as const;

export type WeddingEvent = (typeof wedding.events)[number];

export const coupleLine = `${wedding.groom.name} & ${wedding.bride.name}`;

export function mapsUrl(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function directionsUrl(query: string) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
}
