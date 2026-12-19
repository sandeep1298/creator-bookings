// Availability model + mock data (values from Figma C5 / C27).

export interface Block {
  start: number; // minutes from midnight
  end: number;
}

export interface Day {
  name: string; // "Monday"
  short: string; // "Mon"
  on: boolean;
  blocks: Block[];
}

export interface Override {
  id: string;
  month: string; // "OCT"
  range: string; // "15–18"
  title: string; // "Travelling"
  sub: string; // "Unavailable all day"
  from: number; // day of month (Oct 2026)
  to: number;
}

export interface Rules {
  breakBetween: string;
  notice: string;
  bookUpTo: string;
}

export interface Availability {
  days: Day[];
  overrides: Override[];
  rules: Rules;
  timezone: string;
}

const t = (h: number, m = 0) => h * 60 + m;

export const RECOMMENDED_RULES: Rules = { breakBetween: "15 min", notice: "24 hours", bookUpTo: "30 days ahead" };

export const INITIAL_AVAILABILITY: Availability = {
  days: [
    { name: "Monday", short: "Mon", on: true, blocks: [{ start: t(10), end: t(13) }, { start: t(15), end: t(18) }] },
    { name: "Tuesday", short: "Tue", on: true, blocks: [{ start: t(10), end: t(13) }, { start: t(14), end: t(18) }] },
    { name: "Wednesday", short: "Wed", on: true, blocks: [{ start: t(10), end: t(18) }] },
    { name: "Thursday", short: "Thu", on: true, blocks: [{ start: t(11), end: t(13) }, { start: t(14), end: t(18) }] },
    { name: "Friday", short: "Fri", on: true, blocks: [{ start: t(10), end: t(16) }] },
    { name: "Saturday", short: "Sat", on: true, blocks: [{ start: t(11), end: t(14) }] },
    { name: "Sunday", short: "Sun", on: false, blocks: [] },
  ],
  overrides: [{ id: "travel", month: "OCT", range: "15–18", title: "Travelling", sub: "Unavailable all day", from: 15, to: 18 }],
  rules: RECOMMENDED_RULES,
  timezone: "Asia/Kolkata (IST)",
};

export const RULE_OPTIONS: Record<keyof Rules, string[]> = {
  breakBetween: ["0 min", "5 min", "10 min", "15 min", "30 min"],
  notice: ["2 hours", "12 hours", "24 hours", "48 hours"],
  bookUpTo: ["7 days ahead", "14 days ahead", "30 days ahead", "60 days ahead"],
};

export const TIMEZONES = ["Asia/Kolkata (IST)", "Asia/Dubai (GST)", "Europe/London (GMT)", "America/New_York (ET)"];

/** "7:00 PM" */
export function formatTime(min: number) {
  const h = Math.floor(min / 60) % 24;
  const m = min % 60;
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

/** "10:00 AM – 1:00 PM" or "3:00 – 6:00 PM" (period shown once when both ends share it), as in the design. */
export function formatBlock(b: Block) {
  const s = formatTime(b.start);
  const e = formatTime(b.end);
  return s.slice(-2) === e.slice(-2) ? `${s.slice(0, -3)} – ${e}` : `${s} – ${e}`;
}

export const sameBlocks = (a: Day, b: Day) =>
  a.on === b.on && a.blocks.length === b.blocks.length && a.blocks.every((x, i) => x.start === b.blocks[i].start && x.end === b.blocks[i].end);

/** 30-minute options for the time selects. */
export const TIME_OPTIONS = Array.from({ length: 48 }, (_, i) => i * 30);

/** Calendar mock: October 2026 (starts on a Thursday). Today = Mon, Oct 12, 2026; earlier days are past. */
export const CALENDAR = { year: 2026, month: 9, label: "October 2026", today: 12, daysInMonth: 31, firstWeekday: 3 /* Mon=0 */ };

/** Booked calls the unavailable-days modal checks against (C27). */
export const BOOKED_CALLS = [
  { name: "Ananya Rao", day: 21, detail: "Wed, Oct 21 · 6:00 PM · Voice" },
  { name: "Mamaearth", day: 22, detail: "Thu, Oct 22 · 2:00 PM · Video" },
];

const WEEKDAY = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
/** "Tue, Oct 20" */
export const calendarLabel = (d: number) => `${WEEKDAY[(CALENDAR.firstWeekday + d - 1) % 7]}, Oct ${d}`;
