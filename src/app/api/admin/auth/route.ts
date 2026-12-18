import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  getAdminPassword,
  verifyPasswordInput,
} from "@/lib/admin-auth";

export async function POST(request: NextRequest) {
  if (!getAdminPassword()) {
    return NextResponse.json(
      { ok: false, error: "PORTFOLIO_ADMIN_PASSWORD is not configured." },
      { status: 400 }
    );
  }

  const body = (await request.json().catch(() => ({}))) as {
    password?: string;
  };
  if (!body.password || !verifyPasswordInput(body.password)) {
    return NextResponse.json(
      { ok: false, error: "Invalid password." },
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
