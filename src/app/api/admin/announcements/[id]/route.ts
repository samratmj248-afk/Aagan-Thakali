import { hasAdminSession, adminConfigurationReady } from "@/lib/admin-auth";
import { removeAnnouncement } from "@/lib/database";
import { NextRequest, NextResponse } from "next/server";

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  if (!adminConfigurationReady()) {
    return NextResponse.json({ error: "Admin access is not configured." }, { status: 503 });
  }
  if (!hasAdminSession(request)) {
    return NextResponse.json({ error: "Sign in to manage announcements." }, { status: 401 });
  }

  const { id } = await context.params;
  if (!removeAnnouncement(id)) {
    return NextResponse.json({ error: "Announcement not found." }, { status: 404 });
  }

  return NextResponse.json({ deleted: true });
}
