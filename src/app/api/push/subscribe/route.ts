import { savePushSubscription } from "@/lib/database";
import { pushConfigurationReady } from "@/lib/push";
import { NextRequest, NextResponse } from "next/server";

type BrowserPushSubscription = {
  endpoint: string;
  expirationTime: number | null;
  keys: {
    p256dh: string;
    auth: string;
  };
};

function isBrowserPushSubscription(value: unknown): value is BrowserPushSubscription {
  if (typeof value !== "object" || value === null) return false;
  if (!("endpoint" in value) || typeof value.endpoint !== "string") return false;
  let endpoint: URL;
  try {
    endpoint = new URL(value.endpoint);
  } catch {
    return false;
  }
  const allowedPushHosts = [
    "fcm.googleapis.com",
    "updates.push.services.mozilla.com",
    "web.push.apple.com",
  ];
  if (
    endpoint.protocol !== "https:" ||
    endpoint.username ||
    endpoint.password ||
    endpoint.port ||
    !allowedPushHosts.includes(endpoint.hostname)
  ) {
    return false;
  }
  if (!("keys" in value) || typeof value.keys !== "object" || value.keys === null) {
    return false;
  }
  return (
    "p256dh" in value.keys &&
    typeof value.keys.p256dh === "string" &&
    "auth" in value.keys &&
    typeof value.keys.auth === "string"
  );
}

export async function POST(request: NextRequest) {
  if (!pushConfigurationReady()) {
    return NextResponse.json(
      { error: "Browser notifications are not configured on this site yet." },
      { status: 503 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid subscription data." }, { status: 400 });
  }

  if (!isBrowserPushSubscription(payload)) {
    return NextResponse.json(
      { error: "The browser returned an invalid push subscription." },
      { status: 400 },
    );
  }

  savePushSubscription(payload.endpoint, payload);
  return NextResponse.json({ subscribed: true }, { status: 201 });
}
