"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { hasTeacherSessionCookie } from "@/lib/teacherClientAuth";

export function TeacherAuthGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (pathname === "/teacher/login") {
      setReady(true);
      return;
    }
    if (!hasTeacherSessionCookie()) {
      const next = encodeURIComponent(pathname || "/teacher");
      router.replace(`/teacher/login?next=${next}`);
      return;
    }
    setReady(true);
  }, [pathname, router]);

  if (pathname === "/teacher/login") return <>{children}</>;
  if (!ready) {
    return (
      <p className="empty-note" style={{ padding: "2rem" }}>
        Checking teacher session…
      </p>
    );
  }
  return <>{children}</>;
}
