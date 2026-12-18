import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "portfolio_admin_session";

function signToken(password: string): string {
  return createHmac("sha256", password)
    .update("mohamed-omar-portfolio-admin-v1")
    .digest("hex");
}

export function getAdminPassword(): string | null {
  const pwd = process.env.PORTFOLIO_ADMIN_PASSWORD?.trim();
  return pwd && pwd.length > 0 ? pwd : null;
}

export function verifyPasswordInput(input: string): boolean {
  const expected = getAdminPassword();
  if (!expected) return false;
  const a = Buffer.from(input);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function createAdminSessionToken(): string | null {
  const pwd = getAdminPassword();
  if (!pwd) return null;
  return signToken(pwd);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const pwd = getAdminPassword();
  if (!pwd) return false;
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return false;

  const expected = signToken(pwd);
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}
