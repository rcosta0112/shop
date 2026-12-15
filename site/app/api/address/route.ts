import { NextResponse } from "next/server";

// Kept out of the server-rendered HTML (and thus out of search/AI-crawler indexes) — the
// legal-notice/terms pages fetch it client-side only after the visitor clicks "reveal address".
// The address itself lives in env vars, not source, so it isn't committed to the repo.
export async function GET() {
  const lines = [process.env.REGISTERED_ADDRESS_LINE1, process.env.REGISTERED_ADDRESS_LINE2].filter(
    (line): line is string => Boolean(line)
  );
  return NextResponse.json({ lines });
}
