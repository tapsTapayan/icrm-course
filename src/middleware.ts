import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { TEACHER_COOKIE, isValidTeacherSessionToken } from "@/lib/auth";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/teacher/login" || pathname.startsWith("/api/auth/")) {
    return NextResponse.next();
  }

  if (pathname.startsWith("/teacher")) {
    const token = request.cookies.get(TEACHER_COOKIE)?.value;
    if (!(await isValidTeacherSessionToken(token))) {
      const url = request.nextUrl.clone();
      url.pathname = "/teacher/login";
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }
  }

  if (pathname.startsWith("/materials/")) {
    const id = pathname.split("/")[2] ?? "";
    if (id.includes("-TG") || id.includes("-KEY") || id.includes("-RUBRIC")) {
      const token = request.cookies.get(TEACHER_COOKIE)?.value;
      if (!(await isValidTeacherSessionToken(token))) {
        const url = request.nextUrl.clone();
        url.pathname = "/teacher/login";
        url.searchParams.set("next", pathname);
        return NextResponse.redirect(url);
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/teacher/:path*", "/materials/:path*"],
};
