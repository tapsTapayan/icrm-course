import Link from "next/link";
import {
  getAllMaterials,
  getCurrentWeek,
  getMaterialsForWeek,
  getWeek,
  weeks,
} from "@/content";
import { MaterialCard } from "@/components/layout/MaterialCard";
import { TeacherLogoutButton } from "@/components/layout/TeacherLogoutButton";
import { PageShell } from "@/components/layout/PageShell";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { statusLabel } from "@/lib/access";

export const metadata = { title: "Teacher Home" };

export default function TeacherHomePage() {
  const current = getCurrentWeek();
  const upcoming =
    getWeek(`W${String(current.number + 1).padStart(2, "0")}`) ??
    weeks.find((w) => w.number === current.number + 1);
  const all = getAllMaterials();
  const drafts = all.filter(
    (m) =>
      m.meta.status === "in-development" ||
      m.meta.status === "ready-for-review" ||
      m.meta.status === "planned",
  );
  const published = all.filter(
    (m) => m.meta.status === "published" || m.meta.status === "revised",
  );
  const teacherOnly = all.filter((m) => m.meta.audience === "teacher");
  const currentMats = getMaterialsForWeek(current.id, { includeTeacher: true });

  const checklist = (weekId: string) => {
    const mats = getMaterialsForWeek(weekId, { includeTeacher: true });
    const types = [
      "discussion",
      "learning-material",
      "laboratory",
      "teacher-guide",
    ] as const;
    return types.map((t) => ({
      type: t,
      done: mats.some((m) => m.meta.type === t),
    }));
  };

  const weekPanels = [current, upcoming].filter(
    (w): w is NonNullable<typeof w> => Boolean(w),
  );

  return (
    <PageShell>
      <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap", marginBottom: "0.5rem" }}>
        <SectionHeader
          as="h1"
          eyebrow="Teacher area"
          title="Course development desk"
          description="Published student materials, drafts, and teacher-only guides in one place."
        />
        <TeacherLogoutButton />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "0.85rem",
          margin: "1rem 0 1.5rem",
        }}
      >
        <div className="card-surface" style={{ padding: "1rem" }}>
          <p className="eyebrow">Current week</p>
          <p style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 600 }}>
            {current.id} — {current.title}
          </p>
          <p style={{ margin: "0.35rem 0 0", color: "var(--muted)" }}>{statusLabel(current.status)}</p>
        </div>
        <div className="card-surface" style={{ padding: "1rem" }}>
          <p className="eyebrow">Upcoming week</p>
          <p style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 600 }}>
            {upcoming ? `${upcoming.id} — ${upcoming.title}` : "—"}
          </p>
          <p style={{ margin: "0.35rem 0 0", color: "var(--muted)" }}>
            {upcoming ? statusLabel(upcoming.status) : ""}
          </p>
        </div>
        <div className="card-surface" style={{ padding: "1rem" }}>
          <p className="eyebrow">Inventory</p>
          <p style={{ margin: 0 }}>
            Published {published.length} · Drafts {drafts.length} · Teacher-only {teacherOnly.length}
          </p>
        </div>
      </div>

      <section className="page-section">
        <SectionHeader title="Week status checklists" />
        <div className="req-panels">
          {weekPanels.map((w) => (
            <div key={w.id} className="meta-panel">
              <p className="eyebrow">
                {w.id} · {statusLabel(w.status)}
              </p>
              <h3 style={{ margin: "0.2rem 0 0.6rem", fontSize: "1.05rem" }}>{w.title}</h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {checklist(w.id).map((c) => (
                  <li key={c.type} style={{ marginBottom: "0.25rem" }}>
                    {c.done ? "✓" : "□"} {c.type}
                  </li>
                ))}
              </ul>
              <Link href={`/teacher/weeks/${w.id}`} className="btn btn-secondary" style={{ marginTop: "0.75rem" }}>
                Open week desk
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="page-section">
        <SectionHeader title="Current week materials (incl. teacher)" />
        <div className="material-grid">
          {currentMats.map((m) => (
            <MaterialCard
              key={m.meta.id}
              meta={m.meta}
              href={
                m.meta.audience === "teacher"
                  ? `/teacher/materials/${m.meta.id}`
                  : m.meta.route
              }
            />
          ))}
        </div>
      </section>

      <section className="page-section">
        <SectionHeader title="Teacher-only resources" />
        <div className="material-grid">
          {teacherOnly.map((m) => (
            <MaterialCard
              key={m.meta.id}
              meta={m.meta}
              href={`/teacher/materials/${m.meta.id}`}
            />
          ))}
        </div>
      </section>
    </PageShell>
  );
}
