export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function getInitials(name: string): string {
  const initials = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return initials || "?";
}

const relativeFormatter = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

const relativeUnits: Array<[Intl.RelativeTimeFormatUnit, number]> = [
  ["year", 365 * 24 * 60 * 60 * 1000],
  ["month", 30 * 24 * 60 * 60 * 1000],
  ["week", 7 * 24 * 60 * 60 * 1000],
  ["day", 24 * 60 * 60 * 1000],
  ["hour", 60 * 60 * 1000],
  ["minute", 60 * 1000],
];

export function formatRelativeDate(input: string | Date, now: Date = new Date()): string {
  const date = typeof input === "string" ? new Date(input) : input;
  const diff = now.getTime() - date.getTime();
  const absolute = Math.abs(diff);

  for (const [unit, milliseconds] of relativeUnits) {
    if (absolute >= milliseconds || unit === "minute") {
      const value = Math.round(diff / milliseconds);
      return relativeFormatter.format(-value, unit);
    }
  }

  return "just now";
}

const fullDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export function formatFullDate(input: string | Date): string {
  const date = typeof input === "string" ? new Date(input) : input;
  return fullDateFormatter.format(date);
}

const monthYearFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function formatMonthYear(input: string | Date): string {
  const date = typeof input === "string" ? new Date(input) : input;
  return monthYearFormatter.format(date);
}

function parseYearMonth(value: string): { year: number; month: number } {
  const match = /^(\d{4})-(\d{2})$/.exec(value);
  if (!match) {
    throw new Error(`Invalid date "${value}", expected YYYY-MM`);
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  if (month < 1 || month > 12) {
    throw new Error(`Invalid month "${match[2]}" in "${value}"`);
  }

  return { year, month };
}

/**
 * Returns an inclusive duration label such as "1 yr 10 mo".
 */
export function calculateDuration(start: string, end: string): string {
  const from = parseYearMonth(start);
  const to = parseYearMonth(end);
  const totalMonths = (to.year - from.year) * 12 + (to.month - from.month) + 1;

  if (totalMonths < 1) {
    throw new Error(`End "${end}" is before start "${start}"`);
  }

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const parts: string[] = [];

  if (years > 0) parts.push(`${years} yr`);
  if (months > 0) parts.push(`${months} mo`);

  return parts.join(" ");
}

export function toYearMonth(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${date.getFullYear()}-${month}`;
}

/**
 * Deterministic 7-character hex hash used as a decorative commit hash.
 */
export function deterministicHash(input: string): string {
  let hash = 0x811c9dc5;

  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }

  return (hash >>> 0).toString(16).padStart(8, "0").slice(0, 7);
}
