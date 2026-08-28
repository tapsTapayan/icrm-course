"use client";

import { clearTeacherSessionCookie } from "@/lib/teacherClientAuth";

export function TeacherLogoutButton() {
  return (
    <button
      type="button"
      className="btn btn-secondary"
      onClick={() => {
        clearTeacherSessionCookie();
        window.location.href = "/teacher/login";
      }}
    >
      Sign out
    </button>
  );
}
