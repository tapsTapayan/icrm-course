import { NextResponse } from "next/server";
import {
  createTeacherSessionToken,
  teacherCookieOptions,
  verifyTeacherPassword,
} from "@/lib/auth";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const password = typeof body.password === "string" ? body.password : "";

  if (!verifyTeacherPassword(password)) {
    return NextResponse.json({ ok: false, error: "Invalid password" }, { status: 401 });
  }

  const token = await createTeacherSessionToken();
  const response = NextResponse.json({ ok: true });
  response.cookies.set(teacherCookieOptions(token));
  return response;
}
