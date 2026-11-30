import { timingSafeEqual } from "node:crypto";

import { revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";

function isValidSecret(provided: string | null, expected: string | undefined): boolean {
  if (!provided || !expected) return false;

  const providedBuffer = Buffer.from(provided);
  const expectedBuffer = Buffer.from(expected);

  return (
    providedBuffer.length === expectedBuffer.length &&
    timingSafeEqual(providedBuffer, expectedBuffer)
  );
}

// POST /api/revalidate
export function POST(request: NextRequest) {
  const secret = request.headers.get("x-revalidate-secret");

  if (!isValidSecret(secret, process.env.REVALIDATE_SECRET)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  revalidateTag("github", "max");
  return NextResponse.json({ revalidated: true });
}
