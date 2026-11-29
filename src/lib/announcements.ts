import {
  BookOpen,
  Flame,
  GraduationCap,
  Music,
  Snowflake,
  Star,
  Utensils,
  type LucideIcon,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Weekly announcements — the single place to update each week.        */
/* Used by the /announcements page and the homepage callout.           */
/* ------------------------------------------------------------------ */

/** Shown on the homepage callout and the announcements page. */
export const ANNOUNCEMENTS_UPDATED = "November 29, 2026";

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
    icon: Flame,
    eyebrow: "Today · Advent",
    title: "First Sunday of Advent: Hope",
    body: "Join us as we begin the Advent season together with the theme of Hope.",
    meta: [{ label: "When", value: "Today, Sunday, November 29" }],
    disk: "#C14E33",
    chip: "First Sunday of Advent: Hope Today",
  },
  {
    icon: GraduationCap,
    eyebrow: "Membership",
    title: "Membership Class",
    body: "Interested in joining the church family? Come to the membership class.",
    meta: [{ label: "When", value: "Today, Sunday, November 29 · 10:00 a.m." }],
    disk: "#5B4B8A",
    chip: "Membership Class Today",
  },
  {
    icon: BookOpen,
    eyebrow: "Ladies' Ministry",
    title: "Ladies Bible Study",
    body: "Ladies of the church, join us for Bible study.",
    meta: [{ label: "When", value: "Tuesday, December 8 · 10:30 a.m." }],
    disk: "#2F5D4A",
    chip: "Ladies Bible Study Dec 8",
  },
  {
    icon: Music,
    eyebrow: "Christmas Caroling",
    title: "Christmas Caroling",
    body: "Come sing Christmas carols with the church family at two stops around Keeseville.",
    meta: [
      { label: "6:00 p.m.", value: "Apple Valley" },
      { label: "7:00 p.m.", value: "Keeseville Country Gardens" },
      { label: "When", value: "Tuesday, December 8" },
    ],
    disk: "#3E6B8A",
    chip: "Christmas Caroling Dec 8",
  },
  {
    icon: Snowflake,
    eyebrow: "Community Outreach",
    title: "Christmas Booth Downtown Keeseville",
    body: "Stop by our booth before the parade at 5 p.m. for warm drinks, a fire pit, and gospel handouts.",
    meta: [
      { label: "When", value: "Saturday, December 12 · 2:00 – 5:00 p.m." },
      { label: "Where", value: "Downtown Keeseville" },
    ],
    disk: "#D9A13B",
    chip: "Christmas Booth Dec 12",
  },
  {
    icon: Utensils,
    eyebrow: "Fellowship",
    title: "Christmas Luncheon",
    body: "Gather with the church family for a Christmas meal together.",
    meta: [
      { label: "When", value: "Sunday, December 13 · After the morning service" },
    ],
    disk: "#2F5D4A",
    chip: "Christmas Luncheon Dec 13",
  },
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
