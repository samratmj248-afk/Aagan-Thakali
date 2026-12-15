import { getVapidPublicKey, pushConfigurationReady } from "@/lib/push";
import { connection, NextResponse } from "next/server";

export async function GET() {
  await connection();
  if (!pushConfigurationReady()) {
    return NextResponse.json(
      { error: "Browser notifications are not configured on this site yet." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  return NextResponse.json(
    { publicKey: getVapidPublicKey() },
    { headers: { "Cache-Control": "no-store" } },
  );
}
