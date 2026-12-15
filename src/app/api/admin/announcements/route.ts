import { hasAdminSession, adminConfigurationReady } from "@/lib/admin-auth";
import {
  createAnnouncement,
  getAnnouncements,
  getPushSubscriptionCount,
} from "@/lib/database";
import { pushConfigurationReady, sendAnnouncementPush } from "@/lib/push";
import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";

export async function GET(request: NextRequest) {
  if (!adminConfigurationReady()) {
    return NextResponse.json(
      { error: "Admin access is not configured. Set the required environment variables." },
      { status: 503 },
    );
  }
  if (!hasAdminSession(request)) {
    return NextResponse.json({ error: "Sign in to manage announcements." }, { status: 401 });
  }

  return NextResponse.json(
    {
      announcements: getAnnouncements(),
      subscriberCount: getPushSubscriptionCount(),
      pushReady: pushConfigurationReady(),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: NextRequest) {
  if (!adminConfigurationReady()) {
    return NextResponse.json(
      { error: "Admin access is not configured. Set the required environment variables." },
      { status: 503 },
    );
  }
  if (!hasAdminSession(request)) {
    return NextResponse.json({ error: "Sign in to manage announcements." }, { status: 401 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const title =
    typeof payload === "object" &&
    payload !== null &&
    "title" in payload &&
    typeof payload.title === "string"
      ? payload.title.trim()
      : "";
  const body =
    typeof payload === "object" &&
    payload !== null &&
    "body" in payload &&
    typeof payload.body === "string"
      ? payload.body.trim()
      : "";

  if (!title || title.length > 80 || !body || body.length > 280) {
    return NextResponse.json(
      { error: "Add a title (1–80 characters) and message (1–280 characters)." },
      { status: 400 },
    );
  }

  const announcement = {
    id: randomUUID(),
    title,
    body,
    createdAt: new Date().toISOString(),
  };
  createAnnouncement(announcement);

  try {
    const delivery = await sendAnnouncementPush(announcement);
    return NextResponse.json({ announcement, delivery }, { status: 201 });
  } catch (error) {
    console.error("Announcement was saved, but push delivery could not start.", error);
    return NextResponse.json(
      {
        announcement,
        delivery: {
          configured: true,
          sent: 0,
          failed: 1,
          message: "The site announcement is live, but push delivery failed. Check the VAPID configuration.",
        },
      },
      { status: 201 },
    );
  }
}
