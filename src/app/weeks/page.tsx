import { weeks, units } from "@/content";
import { WeekCard } from "@/components/layout/WeekCard";
import { PageShell } from "@/components/layout/PageShell";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { statusLabel } from "@/lib/access";

export const metadata = { title: "Weeks" };

export default function WeeksPage() {
  const published = weeks.filter((w) => w.status === "published" || w.status === "revised").length;

  return (
    <PageShell width="wide">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Weeks" }]} />
      <SectionHeader
        as="h1"
        eyebrow="Semester plan"
        title="Weekly packages"
        description={`Each week is a self-contained materials set. ${published} of ${weeks.length} weeks are published; planned weeks keep their architecture slots ready.`}
      />

      <div className="status-legend" aria-label="Status legend">
        <span>
          <i className="legend-dot legend-live" /> Published
        </span>
        <span>
          <i className="legend-dot legend-planned" /> Planned
        </span>
        <span>
          <i className="legend-dot legend-exam" /> Exam week
        </span>
      </div>

      <div className="unit-band-stack">
        {units.map((unit) => {
          const unitWeeks = weeks.filter((w) => w.unitId === unit.id);
          return (
            <section key={unit.id} className="unit-band" aria-labelledby={`unit-${unit.id}`}>
              <header className="unit-band-header">
                <div>
                  <p className="eyebrow">
                    {unit.id} · {unit.phase}
                  </p>
                  <h2 id={`unit-${unit.id}`} className="section-title">
                    {unit.title}
                  </h2>
                  <p className="section-desc">{unit.description}</p>
                </div>
                <ul className="unit-week-pills" aria-label={`Weeks in ${unit.title}`}>
                  {unitWeeks.map((w) => (
                    <li key={w.id}>
                      <span
                        className={`week-pill ${
                          w.delivery === "exam"
                            ? "week-pill-exam"
                            : w.status === "published" || w.status === "revised"
                              ? "week-pill-live"
                              : "week-pill-planned"
                        }`}
                        title={`${w.id}: ${statusLabel(w.status)}`}
                      >
                        {String(w.number).padStart(2, "0")}
                      </span>
                    </li>
                  ))}
                </ul>
              </header>
              <div className="week-grid">
                {unitWeeks.map((week) => (
                  <WeekCard key={week.id} week={week} href={`/weeks/${week.id}`} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </PageShell>
  );
}
