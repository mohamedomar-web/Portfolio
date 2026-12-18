import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  getAdminPassword,
  verifyCredentials,
} from "@/lib/admin-auth";

export async function POST(request: NextRequest) {
  if (!getAdminPassword()) {
    return NextResponse.json(
      { ok: false, error: "PORTFOLIO_ADMIN_PASSWORD is not configured." },
      { status: 400 }
    );
  }

  const body = (await request.json().catch(() => ({}))) as {
    username?: string;
    password?: string;
  };
  if (
    !body.username ||
    !body.password ||
    !verifyCredentials(body.username, body.password)
  ) {
    return NextResponse.json(
      { ok: false, error: "Invalid username or password." },
      { status: 401 }
    );
  }

  const token = createAdminSessionToken();
  const response = NextResponse.json({ ok: true });
  if (token) {
    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
  }
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.delete(ADMIN_COOKIE_NAME);
  return response;
}
