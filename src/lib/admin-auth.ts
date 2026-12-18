import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "portfolio_admin_session";

function signToken(username: string, password: string): string {
  return createHmac("sha256", password)
    .update(`${username.toLowerCase()}:mohamed-omar-portfolio-admin-v2`)
    .digest("hex");
}

export function getAdminUsername(): string {
  return process.env.PORTFOLIO_ADMIN_USERNAME?.trim() || "mohamedomar-web";
}

export function getAdminPassword(): string | null {
  const pwd = process.env.PORTFOLIO_ADMIN_PASSWORD?.trim();
  return pwd && pwd.length > 0 ? pwd : null;
}

export function verifyCredentials(username: string, password: string): boolean {
  const expectedUser = getAdminUsername().toLowerCase();
  const expectedPwd = getAdminPassword();
  if (!expectedPwd) return false;

  const userA = Buffer.from(username.trim().toLowerCase());
  const userB = Buffer.from(expectedUser);
  if (userA.length !== userB.length || !timingSafeEqual(userA, userB)) {
    return false;
  }

  const pwdA = Buffer.from(password);
  const pwdB = Buffer.from(expectedPwd);
  if (pwdA.length !== pwdB.length) return false;
  return timingSafeEqual(pwdA, pwdB);
}

export function createAdminSessionToken(): string | null {
  const pwd = getAdminPassword();
  if (!pwd) return null;
  return signToken(getAdminUsername(), pwd);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const pwd = getAdminPassword();
  if (!pwd) return false;
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return false;

  const expected = signToken(getAdminUsername(), pwd);
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}
