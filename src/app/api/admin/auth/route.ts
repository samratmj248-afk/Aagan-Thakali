import {
  ADMIN_COOKIE_NAME,
  adminConfigurationReady,
  createAdminSession,
  passwordMatches,
} from "@/lib/admin-auth";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  if (!adminConfigurationReady()) {
    return NextResponse.json(
      {
        error:
          "Admin access is not configured. Set an ADMIN_PASSWORD (16+ characters) and ADMIN_SESSION_SECRET (32+ characters) in .env.local.",
      },
      { status: 503 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const password =
    typeof payload === "object" &&
    payload !== null &&
    "password" in payload &&
    typeof payload.password === "string"
      ? payload.password
      : "";

  if (!password || !passwordMatches(password)) {
    return NextResponse.json({ error: "The password was not accepted." }, { status: 401 });
  }

  const { token, maxAge } = createAdminSession();
  const response = NextResponse.json({ authenticated: true });
  response.cookies.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge,
  });
  return response;
}

export function DELETE() {
  const response = NextResponse.json({ authenticated: false });
  response.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 0,
  });
  return response;
}
