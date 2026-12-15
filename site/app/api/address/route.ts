import { NextResponse } from "next/server";

// Kept out of the server-rendered HTML (and thus out of search/AI-crawler indexes) — the
// legal-notice/terms pages fetch it client-side only after the visitor clicks "reveal address".
const REGISTERED_ADDRESS_LINES = ["Rua Vila Correia, 15 R/C Direito", "Belém Lisboa 1400-074"];

export async function GET() {
  return NextResponse.json({ lines: REGISTERED_ADDRESS_LINES });
}
