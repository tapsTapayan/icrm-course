import { notFound } from "next/navigation";
import { getMaterialsForWeek, getUnit, getWeek, weeks } from "@/content";
import { MaterialCard } from "@/components/layout/MaterialCard";
import { PageShell } from "@/components/layout/PageShell";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { statusLabel } from "@/lib/access";

export function generateStaticParams() {
  return weeks.map((w) => ({ weekId: w.id }));
}

export default async function TeacherWeekPage({
  params,
}: {
  params: Promise<{ weekId: string }>;
}) {
  const { weekId } = await params;
  const week = getWeek(weekId);
  if (!week) notFound();
  const unit = getUnit(week.unitId);
  const materials = getMaterialsForWeek(week.id, { includeTeacher: true });

  return (
    <PageShell>
      <Breadcrumbs
        items={[
          { href: "/teacher", label: "Teacher" },
          { label: week.id },
        ]}
      />
      <div className="week-detail-badges">
        <span className="badge">{statusLabel(week.status)}</span>
        <span className="badge badge-muted">{week.delivery}</span>
      </div>
      <SectionHeader
        as="h1"
        eyebrow={unit ? `${unit.id} · ${unit.title}` : week.id}
        title={`Week ${String(week.number).padStart(2, "0")}: ${week.title}`}
        description={week.overview}
      />

      {week.teacherNotes?.length ? (
        <section className="page-section">
          <SectionHeader title="Teacher notes" />
          <ul className="plain-list">
            {week.teacherNotes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="page-section">
        <SectionHeader title="All materials (student + teacher)" />
        {materials.length === 0 ? (
          <div className="callout callout-warning">No materials registered for this week yet.</div>
        ) : (
          <div className="material-grid">
            {materials.map((m) => (
              <MaterialCard
                key={m.meta.id}
                meta={m.meta}
                href={`/teacher/materials/${m.meta.id}`}
              />
            ))}
          </div>
        )}
      </section>
    </PageShell>
  );
}
