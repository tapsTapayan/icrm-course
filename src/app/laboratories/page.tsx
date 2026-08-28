import Link from "next/link";
import { getAllMaterials, weeks } from "@/content";
import { MaterialCard } from "@/components/layout/MaterialCard";
import { PageShell } from "@/components/layout/PageShell";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { isStudentVisible } from "@/lib/access";

export const metadata = { title: "Laboratories" };

export default function LaboratoriesPage() {
  const labs = getAllMaterials().filter(
    (m) => m.meta.type === "laboratory" && isStudentVisible(m.meta),
  );

  return (
    <PageShell>
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Laboratories" }]} />
      <SectionHeader
        as="h1"
        eyebrow="Hands-on"
        title="Laboratories"
        description="Foundation-first manuals with procedures, verification, and debrief — opened in the laboratory viewer."
      />

      {labs.length === 0 ? (
        <div className="callout">
          No published laboratory manuals yet. Week 01 is orientation. Labs begin with Topic 1
          foundations (Week 02+).
        </div>
      ) : (
        <div className="material-grid">
          {labs.map((m) => (
            <MaterialCard key={m.meta.id} meta={m.meta} href={m.meta.route} />
          ))}
        </div>
      )}

      <section className="page-section">
        <SectionHeader title="Lab-capable weeks" description="Architecture slots likely to include laboratory work." />
        <ul className="plain-list">
          {weeks
            .filter((w) => w.delivery === "onsite" || w.number === 2)
            .map((w) => (
              <li key={w.id}>
                <Link href={`/weeks/${w.id}`}>
                  Week {String(w.number).padStart(2, "0")} — {w.title}
                </Link>{" "}
                <span className="list-meta">({w.status})</span>
              </li>
            ))}
        </ul>
      </section>
    </PageShell>
  );
}
