import { getAnnouncements } from "@/lib/database";
import { connection, NextResponse } from "next/server";

export async function GET() {
  await connection();
  return NextResponse.json(
    { announcements: getAnnouncements(5) },
    { headers: { "Cache-Control": "no-store" } },
  );
}
