const TEACHER_COOKIE = "icrm_teacher_session";
const SESSION_TTL_SECONDS = 60 * 60 * 12;

export { TEACHER_COOKIE };

function getExpectedSessionValue() {
  const hash = process.env.NEXT_PUBLIC_TEACHER_PASSWORD_HASH || "";
  return hash ? `static.${hash.slice(0, 24)}` : "";
}

async function sha256Hex(value: string): Promise<string> {
  const data = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function verifyTeacherPasswordClient(password: string): Promise<boolean> {
  const expected = process.env.NEXT_PUBLIC_TEACHER_PASSWORD_HASH || "";
  if (!expected) return false;
  const actual = await sha256Hex(password);
  if (actual.length !== expected.length) return false;
  let out = 0;
  for (let i = 0; i < actual.length; i += 1) {
    out |= actual.charCodeAt(i) ^ expected.charCodeAt(i);
  }
  return out === 0;
}

export function setTeacherSessionCookie() {
  const value = getExpectedSessionValue();
  if (!value || typeof document === "undefined") return;
  const secure = typeof location !== "undefined" && location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${TEACHER_COOKIE}=${value}; Path=/; Max-Age=${SESSION_TTL_SECONDS}; SameSite=Lax${secure}`;
}

export function clearTeacherSessionCookie() {
  if (typeof document === "undefined") return;
  document.cookie = `${TEACHER_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`;
}

export function hasTeacherSessionCookie(): boolean {
  if (typeof document === "undefined") return false;
  const expected = getExpectedSessionValue();
  if (!expected) return false;
  const match = document.cookie
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${TEACHER_COOKIE}=`));
  if (!match) return false;
  return match.slice(TEACHER_COOKIE.length + 1) === expected;
}
