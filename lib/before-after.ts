import { LONG_FORM, SHORT_FORM } from "./work-data";

export type GalleryCategory =
  | "Talks"
  | "Founder videos"
  | "Podcasts"
  | "Shorts"
  | "Product videos";

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "Talks",
  "Founder videos",
  "Podcasts",
  "Shorts",
  "Product videos",
];

/**
 * Single source of truth for the before-and-after gallery on /editing-system.
 * Add a new entry here whenever you have a new video (or a real raw + edited pair).
 * Only include `raw` when you have real raw footage — never simulate raw clips.
 */
export type BeforeAfterItem = {
  id: string;
  category: GalleryCategory;
  title: string;
  person: string;
  raw?: string;
  edited: string;
  poster: string;
  sourceLength?: string;
  finalLength?: string;
  permission: boolean;
  /** Optional stacked compare file (raw top half, edited bottom half) for synced slider */
  compareVideo?: string;
  comparePoster?: string;
  /** Optional vertical aspect flag for Shorts */
  vertical?: boolean;
};

/** Real kept intervals (seconds) from the 31-minute keynote edit list (used inside the workflow visual). */
export const KEYNOTE_TOTAL_SECONDS = 1854;
export const KEYNOTE_KEPT_SEGMENTS: [number, number][] = [
  [9.6, 14.3],
  [18.4, 26],
  [26.9, 32.2],
  [37.6, 50.25],
  [312.3, 318.4],
  [340.6, 344],
  [345.6, 354],
  [607.2, 613.5],
  [614.5, 624.85],
  [631.8, 636.95],
  [896.6, 902.5],
  [926.95, 932],
  [1569.5, 1573.83],
  [1574.62, 1580.9],
  [1782.6, 1789.85],
  [1793.6, 1801],
];

function findLong(id: string) {
  return LONG_FORM.find((v) => v.id === id);
}

function findShort(id: string) {
  return SHORT_FORM.find((v) => v.id === id);
}

function fromYouTube(
  category: GalleryCategory,
  vid: ReturnType<typeof findLong>,
  vertical = false
): BeforeAfterItem | null {
  if (!vid) return null;
  return {
    id: vid.id,
    category,
    title: vid.title,
    person: vid.client,
    edited: vid.id,
    poster: `https://img.youtube.com/vi/${vid.id}/${vertical ? "hq720.jpg" : "maxresdefault.jpg"}`,
    permission: true,
    vertical,
  };
}

/** Curated to only the strongest founder/business-relevant videos (easy to swap later). */
const editedOnlyEntries: (BeforeAfterItem | null)[] = [
  // Founder videos — crisp talking-head & AI walkthroughs
  fromYouTube("Founder videos", findLong("mHOLzwe4sMQ")),
  fromYouTube("Founder videos", findLong("-DB8-7eLsTY")),
  fromYouTube("Founder videos", findLong("pcfFzxnhwUE")),

  // Podcasts — high-trust founder & creator interviews
  fromYouTube("Podcasts", findLong("-SYqXdaZXl8")),
  fromYouTube("Podcasts", findLong("S0_avIHBPMQ")),

  // Shorts — vertical founder clips
  fromYouTube("Shorts", findShort("Bp1p4Nqb0CA"), true),
  fromYouTube("Shorts", findShort("uztrtGDjZxE"), true),
  fromYouTube("Shorts", findShort("KVehhWioXcQ"), true),
];

export const BEFORE_AFTER_ITEMS: BeforeAfterItem[] = [
  // Real before-and-after pair (local private preview until public permission is confirmed)
  {
    id: "speaker-reel-keynote",
    category: "Talks",
    title: "Speaker reel",
    person: "Keynote highlight cut",
    raw: "/editing-system/private/raw.jpg",
    edited: "/editing-system/private/g1.mp4",
    poster: "/editing-system/private/g1.jpg",
    compareVideo: "/editing-system/private/compare.mp4",
    comparePoster: "/editing-system/private/compare.jpg",
    sourceLength: "31 min",
    finalLength: "2 min",
    permission: false,
  },
  ...editedOnlyEntries.filter((item): item is BeforeAfterItem => item !== null),
];
