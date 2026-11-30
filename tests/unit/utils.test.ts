import { describe, expect, it } from "vitest";

import {
  calculateDuration,
  cn,
  deterministicHash,
  formatFullDate,
  formatMonthYear,
  formatRelativeDate,
  getInitials,
  toYearMonth,
} from "@/lib/utils";

describe("cn", () => {
  it("joins truthy class names", () => {
    expect(cn("a", "b", false, null, undefined, "c")).toBe("a b c");
  });
});

describe("getInitials", () => {
  it("uses the first letter of the first two words", () => {
    expect(getInitials("Satria Mahatama")).toBe("SM");
  });

  it("falls back to a question mark for empty names", () => {
    expect(getInitials("   ")).toBe("?");
  });
});

describe("date formatting", () => {
  const now = new Date("2026-11-29T12:00:00Z");

  it("formats relative dates for repository timestamps", () => {
    expect(formatRelativeDate("2026-11-26T12:00:00Z", now)).toBe("3 days ago");
    expect(formatRelativeDate("2026-11-29T10:00:00Z", now)).toBe("2 hours ago");
  });

  it("formats full dates for tooltips", () => {
    expect(formatFullDate("2026-11-29T12:00:00Z")).toBe("Nov 29, 2026");
  });

  it("formats month and year labels", () => {
    expect(formatMonthYear("2025-06-01T00:00:00Z")).toBe("Jun 2025");
  });
});

describe("calculateDuration", () => {
  it("counts months inclusively", () => {
    expect(calculateDuration("2022-03", "2023-12")).toBe("1 yr 10 mo");
    expect(calculateDuration("2024-01", "2024-01")).toBe("1 mo");
  });

  it("omits zero months for exact year spans", () => {
    expect(calculateDuration("2020-01", "2021-12")).toBe("2 yr");
    expect(calculateDuration("2024-01", "2025-01")).toBe("1 yr 1 mo");
  });

  it("rejects an end date before the start date", () => {
    expect(() => calculateDuration("2024-06", "2024-05")).toThrow(/before start/);
  });

  it("rejects malformed dates", () => {
    expect(() => calculateDuration("2024", "2025-01")).toThrow(/expected YYYY-MM/);
    expect(() => calculateDuration("2024-13", "2025-01")).toThrow(/Invalid month/);
  });
});

describe("deterministicHash", () => {
  it("returns a stable 7-character hex hash", () => {
    const first = deterministicHash("independent-ai-consultant");
    const second = deterministicHash("independent-ai-consultant");

    expect(first).toBe(second);
    expect(first).toMatch(/^[0-9a-f]{7}$/);
  });

  it("returns different hashes for different inputs", () => {
    expect(deterministicHash("role-a")).not.toBe(deterministicHash("role-b"));
  });
});

describe("toYearMonth", () => {
  it("formats a date as YYYY-MM", () => {
    expect(toYearMonth(new Date(2024, 0, 15))).toBe("2024-01");
    expect(toYearMonth(new Date(2024, 11, 1))).toBe("2024-12");
  });
});
