import Link from "next/link";
import { notFound } from "next/navigation";
import { getMaterialsForWeek, getTopic, getUnit, getWeek, weeks } from "@/content";
import { MaterialCard } from "@/components/layout/MaterialCard";
import { PageShell } from "@/components/layout/PageShell";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { statusLabel, typeLabel } from "@/lib/access";
import type { MaterialType } from "@/content/types";

export function generateStaticParams() {
  return weeks.map((w) => ({ weekId: w.id }));
}

const typeOrder: MaterialType[] = [
  "discussion",
  "learning-material",
  "laboratory",
];

export default async function WeekDetailPage({
  params,
}: {
  params: Promise<{ weekId: string }>;
}) {
  const { weekId } = await params;
  const week = getWeek(weekId);
  if (!week) notFound();

  const unit = getUnit(week.unitId);
  const isOpen = week.status === "published" || week.status === "revised";
  const materials = getMaterialsForWeek(week.id, { publishedOnly: true });
  const prev = weeks.find((w) => w.number === week.number - 1);
  const next = weeks.find((w) => w.number === week.number + 1);

  const grouped = typeOrder
    .map((type) => ({
      type,
      items: materials.filter((m) => m.meta.type === type),
    }))
    .filter((g) => g.items.length > 0);

  return (
    <PageShell>
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: "/weeks", label: "Weeks" },
          { label: week.id },
        ]}
      />

      <header className="week-detail-header">
        <div className="week-detail-badges">
          <span className={`badge ${isOpen ? "" : "badge-muted"}`}>{statusLabel(week.status)}</span>
          <span className="badge badge-muted">{week.delivery}</span>
          {unit ? <span className="badge badge-muted">{unit.phase}</span> : null}
        </div>
        <SectionHeader
          as="h1"
          eyebrow={unit ? `${unit.id} · ${unit.title}` : week.id}
          title={`Week ${String(week.number).padStart(2, "0")}: ${week.title}`}
          description={week.overview}
        />
      </header>

      <div className="week-meta-grid">
        <section className="meta-panel">
          <h2 className="meta-panel-title">Learning outcomes</h2>
          <ul>
            {week.learningOutcomes.map((lo) => (
              <li key={lo}>{lo}</li>
            ))}
          </ul>
        </section>
        {week.topicIds.length ? (
          <section className="meta-panel">
            <h2 className="meta-panel-title">Topics</h2>
            <ul>
              {week.topicIds.map((tid) => {
                const t = getTopic(tid);
                return <li key={tid}>{t ? `${t.id} — ${t.title}` : tid}</li>;
              })}
            </ul>
          </section>
        ) : null}
      </div>

      <section className="page-section">
        <SectionHeader
          title="Materials"
          description={
            isOpen
              ? "Student materials: discussion slides, learning handouts, and laboratory manuals when assigned."
              : "This week is reserved in the architecture. Content will appear here when published."
          }
        />
        {!isOpen ? (
          <div className="callout callout-warning">
            Not published yet. Earlier weeks stay unchanged when this package is added later.
          </div>
        ) : materials.length === 0 ? (
          <p className="empty-note">No student materials linked yet.</p>
        ) : (
          <div className="material-groups">
            {grouped.map((g) => (
              <div key={g.type} className="material-group">
                <h3 className="material-group-title">{typeLabel(g.type)}</h3>
                <div className="material-grid">
                  {g.items.map((m) => (
                    <MaterialCard key={m.meta.id} meta={m.meta} href={m.meta.route} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
        {isOpen ? (
          <p className="empty-note" style={{ marginTop: "1.25rem" }}>
            Quizzes, exams, worksheets, and other deliverables are administered by the instructor
            face-to-face or remotely — not through this student site.
          </p>
        ) : null}
      </section>

      {week.preparationForNext ? (
        <section className="page-section">
          <SectionHeader title="Prepare for next week" description={week.preparationForNext} />
        </section>
      ) : null}

      <nav className="week-pager no-print" aria-label="Adjacent weeks">
        {prev ? (
          <Link href={`/weeks/${prev.id}`} className="week-pager-link">
            <span className="eyebrow">Previous</span>
            <span>
              W{String(prev.number).padStart(2, "0")} — {prev.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/weeks/${next.id}`} className="week-pager-link week-pager-next">
            <span className="eyebrow">Next</span>
            <span>
              W{String(next.number).padStart(2, "0")} — {next.title}
            </span>
          </Link>
        ) : null}
      </nav>
    </PageShell>
  );
}
