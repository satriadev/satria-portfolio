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
