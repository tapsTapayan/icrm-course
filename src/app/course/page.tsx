import { courseMeta, gradingSystem, technicalRequirements, topics, units } from "@/content";
import { PageShell } from "@/components/layout/PageShell";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SectionHeader } from "@/components/layout/SectionHeader";

export const metadata = { title: "Course Information" };

export default function CoursePage() {
  return (
    <PageShell>
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Course" }]} />
      <SectionHeader
        as="h1"
        eyebrow={courseMeta.code}
        title={courseMeta.title}
        description={courseMeta.description}
      />

      <div className="fact-grid">
        {[
          ["Credits", `${courseMeta.creditUnits}`],
          ["Hours", `${courseMeta.totalHours}`],
          ["Term", courseMeta.term],
          ["Instructor", courseMeta.instructor],
          ["Pre-req", courseMeta.prerequisites],
          ["Co-req", courseMeta.corequisites],
        ].map(([k, v]) => (
          <div key={k} className="fact-tile">
            <p className="eyebrow">{k}</p>
            <p className="fact-value">{v}</p>
          </div>
        ))}
      </div>

      <section className="page-section">
        <SectionHeader title="Course learning outcomes" />
        <div className="clo-list">
          {courseMeta.clos.map((clo) => (
            <article key={clo.id} className="clo-item">
              <span className="badge">{clo.id}</span>
              <p>{clo.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section">
        <SectionHeader
          title="Topics / modules"
          description="Nine instructional modules from the Course Guide, with intended learning outcomes."
        />
        <div className="topic-list">
          {topics.map((t) => (
            <article key={t.id} className="topic-item">
              <p className="eyebrow">
                {t.id} · Topic {t.number}
              </p>
              <h3>{t.title}</h3>
              <p className="eyebrow" style={{ marginTop: "0.75rem" }}>
                ILOs
              </p>
              <ul>
                {t.ilos.map((ilo) => (
                  <li key={ilo.id}>
                    <strong>{ilo.id}.</strong> {ilo.text}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section">
        <SectionHeader title="Unit structure" />
        <div className="unit-grid">
          {units.map((u) => (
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

      <section className="page-section">
        <SectionHeader title="Technical requirements" />
        <div className="req-panels">
          <div className="meta-panel">
            <h3 className="meta-panel-title">Hardware</h3>
            <ul>
              {technicalRequirements.hardware.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div className="meta-panel">
            <h3 className="meta-panel-title">Software</h3>
            <ul>
              {technicalRequirements.software.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div className="meta-panel">
            <h3 className="meta-panel-title">Communication</h3>
            <ul>
              {technicalRequirements.communication.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="page-section">
        <SectionHeader title="Grading system" />
        <div className="req-panels">
          <div className="meta-panel">
            <h3 className="meta-panel-title">Midterm grade</h3>
            <ul>
              {gradingSystem.midterm.map((g) => (
                <li key={g.component}>
                  {g.component} — {(g.weight * 100).toFixed(0)}%
                </li>
              ))}
            </ul>
          </div>
          <div className="meta-panel">
            <h3 className="meta-panel-title">Final grade</h3>
            <ul>
              {gradingSystem.final.map((g) => (
                <li key={g.component}>
                  {g.component} — {(g.weight * 100).toFixed(0)}%
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
