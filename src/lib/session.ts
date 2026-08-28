import { cookies } from "next/headers";
import { TEACHER_COOKIE, isValidTeacherSessionToken } from "@/lib/auth";

export async function isTeacherAuthenticated(): Promise<boolean> {
  const jar = await cookies();
  return isValidTeacherSessionToken(jar.get(TEACHER_COOKIE)?.value);
}
