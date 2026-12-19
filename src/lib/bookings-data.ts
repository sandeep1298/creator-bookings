// Mock bookings data. All copy comes from the Figma Bookings frames (C1, C23, C36, C32, C48–C51b).

export interface Avatar {
  /** Ellipse fill behind the photo */
  bg: string;
  /** Masked photo: either an exact Figma crop (src at the Intersect box) or a cover-fit image rect */
  src: string;
  box: { x: number; y: number; w: number; h: number };
  fit?: "cover";
  /** Letter shown in the other frames' avatars (C23, C36, C48–C50 use initials) */
  initial: string;
}

export interface CallRequest {
  id: string;
  name: string;
  firstName: string;
  kind: "Video" | "Voice";
  duration: string; // "30 min"
  handle: string; // "@priya.wellness · First-time booking"
  price: string; // "₹1,500"
  respondIn: string; // "Respond in 22h"
  when: string; // "Thu, Oct 8 · 4:00 – 4:30 PM"
  whenPanel: string; // side panel: "Thu, Oct 8 · 4:00 – 4:30 PM IST"
  whenShort: string; // decline modal: "Thu, Oct 8 · 4:00 PM"
  conflict?: string;
  message: string;
  /** Side panel quote (C23). */
  panelMessage: string;
  fanSince: string;
  tags: string[];
  avatar: Avatar;
}

export const REQUESTS: CallRequest[] = [
  {
    id: "priya",
    name: "Priya Sharma",
    firstName: "Priya",
    kind: "Video",
    duration: "30 min",
    handle: "@priya.wellness · First-time booking",
    price: "₹1,500",
    respondIn: "Respond in 22h",
    when: "Thu, Oct 8 · 4:00 – 4:30 PM",
    whenPanel: "Thu, Oct 8 · 4:00 – 4:30 PM IST",
    whenShort: "Thu, Oct 8 · 4:00 PM",
    conflict: "1 other request for this time · the first one you accept gets the slot",
    message: "Excited to chat about my wellness routine — first time booking!",
    panelMessage: "“Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit.”",
    fanSince: "@priya.wellness · Fan since Aug 2026",
    tags: ["First-time booking"],
    avatar: { bg: "#FFE8CC", src: "/images/img-intersect-24c030.png", box: { x: -2.04, y: 1.2, w: 29.76, h: 22.8 }, fit: "cover", initial: "P" },
  },
  {
    id: "rohan",
    name: "Rohan Mehta",
    firstName: "Rohan",
    kind: "Voice",
    duration: "15 min",
    handle: "@rohan.lifts · Booked 2 calls before",
    price: "₹800",
    respondIn: "Respond in 40h",
    when: "Fri, Oct 9 · 11:00 – 11:15 AM",
    whenPanel: "Fri, Oct 9 · 11:00 – 11:15 AM IST",
    whenShort: "Fri, Oct 9 · 11:00 AM",
    message: "Quick fitness Q&A, following up on your last reel.",
    panelMessage: "“Quick fitness Q&A, following up on your last reel.”",
    fanSince: "@rohan.lifts · Booked 2 calls before",
    tags: [],
    avatar: { bg: "#C6EDE5", src: "/images/img-intersect-i3-3986-409-6568@3x.png", box: { x: 1.2, y: 0.84, w: 21.6, h: 23.16 }, initial: "R" },
  },
];

export interface UpcomingCall {
  id: string;
  dayLabel: string; // "TODAY" / "WED"
  day: string; // "5"
  today?: boolean;
  name: string;
  kind: "Video" | "Voice";
  meta: string; // "4:00 – 4:30 PM · Video · 30 min · ₹1,500"
  avatar: Avatar;
}

export const UPCOMING: UpcomingCall[] = [
  {
    id: "kabir",
    dayLabel: "TODAY",
    day: "5",
    today: true,
    name: "Kabir Singh",
    kind: "Video",
    meta: "4:00 – 4:30 PM · Video · 30 min · ₹1,500",
    avatar: { bg: "#E1D7FD", src: "/images/img-intersect-i3-4024-409-6578@3x.png", box: { x: 3.12, y: 0, w: 19.2, h: 24 }, initial: "K" },
  },
  {
    id: "ananya",
    dayLabel: "WED",
    day: "7",
    name: "Ananya Rao",
    kind: "Voice",
    meta: "6:00 – 6:15 PM · Voice · 15 min · ₹800",
    avatar: { bg: "#C6EDE5", src: "/images/img-intersect-i3-4042-409-6633@3x.png", box: { x: 2.16, y: 0, w: 19.68, h: 24 }, initial: "A" },
  },
  {
    id: "meera",
    dayLabel: "SAT",
    day: "10",
    name: "Meera Iyer",
    kind: "Video",
    meta: "12:00 – 12:30 PM · Video · 30 min · ₹1,500",
    avatar: { bg: "#E7DEFD", src: "/images/img-intersect-i3-4059-409-6678@3x.png", box: { x: 0.24, y: 2.52, w: 22.8, h: 21.48 }, initial: "M" },
  },
];

export const STATS = [
  { label: "Total live streams", value: "1,000" },
  { label: "Total video calls", value: "1,000" },
  { label: "Total audio calls", value: "1,000" },
  { label: "Total bookings", value: "1,000" },
];

/**
 * Next call phases (time-based states). Reached through the documented demo parameter `?call=` (see README):
 *  scheduled = C1 ("in 2h 15m", Opens at 3:50 PM) · soon = C48 (join window, "in 8 min") · live = C50 ("Started 2 min ago").
 */
export type CallPhase = "scheduled" | "soon" | "live";
