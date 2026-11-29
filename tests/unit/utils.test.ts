import { describe, expect, it } from "vitest";

import { cn, formatFullDate, formatMonthYear, formatRelativeDate, getInitials } from "@/lib/utils";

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
