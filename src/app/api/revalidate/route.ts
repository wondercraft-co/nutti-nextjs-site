import { SIGNATURE_HEADER_NAME, isValidSignature } from "@sanity/webhook";
import { revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { isCacheTag } from "@/sanity/fetch";

/**
 * Sanity GROQ webhook target. Configure in sanity.io/manage → API → Webhooks:
 * URL https://www.nutti.co/api/revalidate, POST, create/update/delete, projection `{_type}`,
 * secret = SANITY_REVALIDATE_SECRET.
 */
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return NextResponse.json({ error: "Missing SANITY_REVALIDATE_SECRET" }, { status: 500 });

  const signature = req.headers.get(SIGNATURE_HEADER_NAME);
  const body = await req.text();
  if (!signature || !(await isValidSignature(body, signature, secret))) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  const type = parseType(body);
  if (!isCacheTag(type)) {
    return NextResponse.json({ revalidated: false, reason: `Untracked type: ${String(type)}` });
  }

  revalidateTag(type, "max");
  return NextResponse.json({ revalidated: true, tag: type });
}

function parseType(body: string): unknown {
  try {
    const parsed: unknown = JSON.parse(body);
    return typeof parsed === "object" && parsed !== null && "_type" in parsed ? parsed._type : undefined;
  } catch {
    return undefined;
  }
}
