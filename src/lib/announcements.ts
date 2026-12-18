import { BookOpen, Star, type LucideIcon } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Weekly announcements — the single place to update each week.        */
/* Used by the /announcements page and the homepage callout.           */
/* ------------------------------------------------------------------ */

/** Shown on the homepage callout and the announcements page. */
export const ANNOUNCEMENTS_UPDATED = "December 18, 2026";

export type Announcement = {
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  body: string;
  meta?: { label: string; value: string }[];
  disk: string;
  /** Short one-line summary used in the homepage callout. */
  chip: string;
};

export const ANNOUNCEMENTS: Announcement[] = [
  {
    icon: BookOpen,
    eyebrow: "Ladies' Ministry",
    title: "Ladies Bible Study",
    body: "Ladies of the church, join us for Bible study.",
    meta: [{ label: "When", value: "Tuesday, December 22 · 10:30 a.m." }],
    disk: "#2F5D4A",
    chip: "Ladies Bible Study Dec 22",
  },
  {
    icon: Star,
    eyebrow: "Christmas Eve",
    title: "Christmas Eve Candle-light Service",
    body: "Close out Christmas Eve with a candle-light service at IBC.",
    meta: [
      { label: "When", value: "Thursday, December 24 · 6:30 p.m." },
      { label: "Where", value: "Independent Baptist Church" },
    ],
    disk: "#C14E33",
    chip: "Christmas Eve Service Dec 24",
  },
];
