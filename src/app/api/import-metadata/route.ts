import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ADMIN_COOKIE, verifyCookieValue } from "@/lib/auth";
import { fetchVideoMetadata } from "@/lib/youtube";

type ImportRequest = {
  url?: string;
};

export async function POST(request: Request) {
  // Only the admin "Add content" form uses this. The proxy guards /admin pages,
  // not /api, so the sign-in has to be checked here.
  const jar = await cookies();
  if (!verifyCookieValue(jar.get(ADMIN_COOKIE)?.value)) {
    return NextResponse.json({ error: "Sign in as admin first." }, { status: 401 });
  }

  let body: ImportRequest;
  try {
    body = (await request.json()) as ImportRequest;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body.url) {
    return NextResponse.json({ error: "URL is required." }, { status: 400 });
  }

  const metadata = await fetchVideoMetadata(body.url);
  if (!metadata) {
    return NextResponse.json(
      { error: "Could not import metadata from that URL." },
      { status: 422 }
    );
  }

  return NextResponse.json(metadata);
}
