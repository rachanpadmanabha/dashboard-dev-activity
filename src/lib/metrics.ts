import { data } from "../data";
import { displayName, longestRun } from "./logic";

export interface Activity {
  /** Label used in the data source. */
  key: string;
  one: string;
  many: string;
  /** CSS colour; the same activity keeps its colour on every page. */
  color: string;
  onColor: string;
}

type Counts = Record<string, number>;

export interface Day {
  date: string;
  counts: Counts;
  total: number;
}

export interface Person {
  email: string;
  name: string;
  totals: Counts;
  total: number;
  days: Day[];
  activeDays: number;
  burnout: boolean;
  run: { start: number; length: number };
}

const { activityMeta, rows } = data.AuthorWorklog;

// Display order doubles as stacking order: neighbours stay distinguishable
// under the common forms of colour blindness.
const known: Activity[] = (
  [
    ["Commits", "commit", "commits", "commits"],
    ["PR Reviewed", "PR reviewed", "PRs reviewed", "reviewed"],
    ["PR Comments", "PR comment", "PR comments", "comments"],
    ["PR Open", "PR opened", "PRs opened", "opened"],
    ["PR Merged", "PR merged", "PRs merged", "merged"],
    ["Incidents Resolved", "incident resolved", "incidents resolved", "resolved"],
    ["Incident Alerts", "incident alert", "incident alerts", "alerts"],
  ] as const
).map(([key, one, many, token]) => ({
  key,
  one,
  many,
  color: `var(--act-${token})`,
  onColor: token === "commits" ? "var(--on-commits)" : "var(--on-act)",
}));

const inData = (key: string) => activityMeta.some((m) => m.label === key);

/** Activity types in the data; ones the UI has no wording for use their own label and colour. */
export const activities: Activity[] = [
  ...known.filter((a) => inData(a.key)),
  ...activityMeta
    .filter((m) => !known.some((a) => a.key === m.label))
    .map((m) => ({
      key: m.label,
      one: m.label,
      many: m.label,
      color: m.fillColor,
      onColor: "#1b1b1a",
    })),
];

export const title = (a: Activity) => a.many[0].toUpperCase() + a.many.slice(1);

const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);

const toCounts = (entries: [string, string][]): Counts => {
  const counts: Counts = {};
  entries.forEach(([key, value]) => {
    counts[key] = parseInt(value, 10) || 0;
  });
  return counts;
};

export const people: Person[] = rows.map((row) => {
  const totals = toCounts(row.totalActivity.map((a) => [a.name, a.value]));
  const days = row.dayWiseActivity.map((day) => {
    const counts = toCounts(
      day.items.children.map((item) => [item.label, item.count])
    );
    return { date: day.date, counts, total: sum(Object.values(counts)) };
  });
  return {
    email: row.name,
    name: displayName(row.name),
    totals,
    total: sum(Object.values(totals)),
    days,
    activeDays: row.activeDays.days,
    burnout: row.activeDays.isBurnOut,
    run: longestRun(days.map((day) => day.total)),
  };
});

export const byTotal = people.slice().sort((a, b) => b.total - a.total);

export const teamTotal = (key: string) =>
  sum(people.map((p) => p.totals[key] ?? 0));

/** Every row covers the same dates, so the first row defines the period. */
export const dates = people[0]?.days.map((day) => day.date) ?? [];

export const teamOnDay = (key: string, day: number) =>
  sum(people.map((p) => p.days[day]?.counts[key] ?? 0));

/** Work the source counts in totals but never assigns to a day. */
export const undated = activities
  .map((a) => ({
    activity: a,
    count: teamTotal(a.key) - sum(dates.map((_, i) => teamOnDay(a.key, i))),
  }))
  .filter((u) => u.count > 0);

export const plural = (count: number, a: Activity) =>
  `${count} ${count === 1 ? a.one : a.many}`;

/** "12 commits, 1 PR merged", or an empty string for a day off. */
export const describe = (counts: Counts) =>
  activities
    .filter((a) => counts[a.key])
    .map((a) => plural(counts[a.key], a))
    .join(", ");

// Dates are plain days, so format them in UTC or they shift west of Greenwich.
const format = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { ...options, timeZone: "UTC" }).format(
    new Date(`${date}T00:00:00Z`)
  );

export const dayOfMonth = (date: string) => format(date, { day: "numeric" });
export const weekday = (date: string) => format(date, { weekday: "short" });
export const shortDate = (date: string) =>
  format(date, { weekday: "short", day: "numeric", month: "short" });
export const longDate = (date: string) =>
  format(date, { weekday: "long", day: "numeric", month: "long" });
/** Monday is 0. */
export const weekdayIndex = (date: string) =>
  (new Date(`${date}T00:00:00Z`).getUTCDay() + 6) % 7;
export const isWeekend = (date: string) => weekdayIndex(date) > 4;

export const period = dates.length
  ? new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).formatRange(
      new Date(`${dates[0]}T00:00:00Z`),
      new Date(`${dates[dates.length - 1]}T00:00:00Z`)
    )
  : "";
