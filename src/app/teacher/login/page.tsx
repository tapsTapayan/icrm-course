"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useEffect, useState } from "react";
import { PageShell } from "@/components/layout/PageShell";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SectionHeader } from "@/components/layout/SectionHeader";
import {
  hasTeacherSessionCookie,
  setTeacherSessionCookie,
  verifyTeacherPasswordClient,
} from "@/lib/teacherClientAuth";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") || "/teacher";
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (hasTeacherSessionCookie()) {
      router.replace(next);
    }
  }, [next, router]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const ok = await verifyTeacherPasswordClient(password);
    setLoading(false);
    if (!ok) {
      setError("Invalid password. Check TEACHER_PASSWORD in .env.local before building.");
      return;
    }
    setTeacherSessionCookie();
    router.replace(next);
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="meta-panel" style={{ maxWidth: 420 }}>
      <label className="search-field" style={{ marginBottom: 0 }}>
        <span className="eyebrow">Teacher password</span>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoFocus
          autoComplete="current-password"
        />
      </label>
      {error ? (
        <p style={{ color: "var(--danger)", marginTop: "0.75rem" }} role="alert">
          {error}
        </p>
      ) : (
        <p className="empty-note" style={{ marginTop: "0.75rem" }}>
          Cookie-protected session. Teacher-only materials stay off student routes.
        </p>
      )}
      <button type="submit" className="btn btn-primary" style={{ marginTop: "1rem" }} disabled={loading}>
        {loading ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}

export default function TeacherLoginPage() {
  return (
    <PageShell>
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Teacher sign-in" }]} />
      <SectionHeader
        as="h1"
        eyebrow="Instructor area"
        title="Teacher sign-in"
        description="Access drafts, teaching guides, and unpublished weekly packages."
      />
      <Suspense fallback={<p className="empty-note">Loading…</p>}>
        <LoginForm />
      </Suspense>
    </PageShell>
  );
}
