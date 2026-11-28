import { describe, expect, it } from "vitest";

import { cn, getInitials } from "@/lib/utils";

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
