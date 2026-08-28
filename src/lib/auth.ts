const TEACHER_COOKIE = "icrm_teacher_session";
const SESSION_TTL_SECONDS = 60 * 60 * 12;

export { TEACHER_COOKIE };

function getSecret() {
  return (
    process.env.TEACHER_SESSION_SECRET ||
    process.env.TEACHER_PASSWORD ||
    "dev-only-change-me"
  );
}

export function getTeacherPassword() {
  return process.env.TEACHER_PASSWORD || "icrm-teacher-dev";
}

function timingSafeEqualString(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let out = 0;
  for (let i = 0; i < a.length; i += 1) {
    out |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return out === 0;
}

export function verifyTeacherPassword(password: string): boolean {
  return timingSafeEqualString(password, getTeacherPassword());
}

async function hmacHex(message: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(getSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function createTeacherSessionToken(): Promise<string> {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = `teacher:${exp}`;
  const sig = await hmacHex(payload);
  return `${payload}.${sig}`;
}

export async function isValidTeacherSessionToken(
  token: string | undefined | null,
): Promise<boolean> {
  if (!token) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  const expected = await hmacHex(payload);
  if (!timingSafeEqualString(sig, expected)) return false;
  const [, expRaw] = payload.split(":");
  const exp = Number(expRaw);
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) return false;
  return payload.startsWith("teacher:");
}

export function teacherCookieOptions(token: string) {
  return {
    name: TEACHER_COOKIE,
    value: token,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  };
}
