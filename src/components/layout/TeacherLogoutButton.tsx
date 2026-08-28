"use client";

export function TeacherLogoutButton() {
  return (
    <button
      type="button"
      className="btn btn-secondary"
      onClick={async () => {
        await fetch("/api/auth/logout", { method: "POST" });
        window.location.href = "/teacher/login";
      }}
    >
      Sign out
    </button>
  );
}
