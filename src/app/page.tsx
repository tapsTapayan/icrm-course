import Link from "next/link";
import {
  courseMeta,
  getCurrentWeek,
  getMaterialsForWeek,
  getStudentAnnouncements,
  units,
  weeks,
} from "@/content";
import { WeekCard } from "@/components/layout/WeekCard";
import { MaterialCard } from "@/components/layout/MaterialCard";
import { PageShell } from "@/components/layout/PageShell";
import { SectionHeader } from "@/components/layout/SectionHeader";

export default function HomePage() {
  const current = getCurrentWeek();
  const currentMaterials = getMaterialsForWeek(current.id, { publishedOnly: true });
  const announcements = getStudentAnnouncements();
  const publishedCount = weeks.filter(
    (w) => w.status === "published" || w.status === "revised",
  ).length;
  const publishedUnits = units.filter((u) =>
    u.weekIds.some((id) => {
      const w = weeks.find((x) => x.id === id);
      return w?.status === "published" || w?.status === "revised";
    }),
  );

  return (
    <PageShell>
      <section className="home-hero">
        <div className="home-hero-copy">
          <p className="eyebrow">
            {courseMeta.code} · {courseMeta.term}
          </p>
          <h1 className="page-title home-title">{courseMeta.title}</h1>
          <p className="home-lead">
            One place for discussion slides, learning handouts, and laboratory manuals — embedded for
            study.
          </p>
          <div className="cta-row">
            <Link href={`/weeks/${current.id}`} className="btn btn-primary">
              Continue Week {String(current.number).padStart(2, "0")}
            </Link>
            <Link href="/weeks" className="btn btn-secondary">
              Browse weeks
            </Link>
          </div>
        </div>
        <aside className="home-hero-aside" aria-label="Course snapshot">
          <div className="snapshot-card">
            <p className="eyebrow">At a glance</p>
            <dl className="snapshot-grid">
              <div>
                <dt>Credits</dt>
                <dd>{courseMeta.creditUnits}</dd>
              </div>
              <div>
                <dt>Hours</dt>
                <dd>{courseMeta.totalHours}</dd>
              </div>
              <div>
                <dt>Weeks live</dt>
                <dd>
                  {publishedCount}/{weeks.length}
                </dd>
              </div>
              <div>
                <dt>Current</dt>
                <dd>{current.id}</dd>
              </div>
            </dl>
            <div className="path-rail" aria-hidden>
              <span>Identify</span>
              <span>Assess</span>
              <span>Quantify</span>
              <span>Treat</span>
              <span>Justify</span>
            </div>
          </div>
        </aside>
      </section>

      <section className="page-section">
        <SectionHeader
          eyebrow="Start here"
          title={`Week ${String(current.number).padStart(2, "0")} — ${current.title}`}
          description={current.overview}
          action={{ href: `/weeks/${current.id}`, label: "Open week" }}
        />
        <div className="current-week-panel">
          <WeekCard week={current} href={`/weeks/${current.id}`} compact />
          <div className="material-grid">
            {currentMaterials.map((m) => (
              <MaterialCard key={m.meta.id} meta={m.meta} href={m.meta.route} />
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <SectionHeader
          eyebrow="Quick access"
          title="Find materials by type"
          description="Jump to cross-week collections when you know what you need."
        />
        <div className="quick-access-grid">
          {[
            { href: "/weeks", title: "Weekly packages", note: "Primary study path" },
            { href: "/laboratories", title: "Laboratories", note: "Hands-on manuals" },
            { href: "/assessments", title: "Assessments", note: "Reviews & exam weeks" },
            { href: "/resources", title: "Resources", note: "Glossary & guides" },
            { href: "/course", title: "Course information", note: "CLOs, grading, policies" },
            { href: "/search", title: "Search", note: "Week, topic, keyword" },
          ].map((item) => (
            <Link key={item.href} href={item.href} className="quick-tile card-interactive">
              <h3>{item.title}</h3>
              <p>{item.note}</p>
            </Link>
          ))}
        </div>
      </section>

      {announcements.length ? (
        <section className="page-section">
          <SectionHeader eyebrow="Updates" title="Announcements" />
          <div className="stack-list">
            {announcements.map((a) => (
              <article key={a.id} className="announce-item">
                <time className="eyebrow" dateTime={a.date}>
                  {a.date}
                </time>
                <h3>{a.title}</h3>
                <p>{a.body}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section className="page-section">
        <SectionHeader
          eyebrow="Learning path"
          title="Units with published weeks"
          description="Units unlock as weekly packages are published."
          action={{ href: "/weeks", label: "Full semester map" }}
        />
        <div className="unit-grid">
          {publishedUnits.map((u) => (
            <div key={u.id} className="unit-tile">
              <p className="eyebrow">
                {u.id} · {u.phase}
              </p>
              <h3>{u.title}</h3>
              <p>{u.description}</p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
