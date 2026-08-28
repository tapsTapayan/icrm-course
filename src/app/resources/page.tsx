import { PageShell } from "@/components/layout/PageShell";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SectionHeader } from "@/components/layout/SectionHeader";

export const metadata = { title: "Resources" };

const resources = [
  {
    title: "Glossary (industrial cyber risk)",
    status: "Planned",
    note: "Cross-week terminology: OT, ICS, inherent/residual risk, appetite, CyberPHA, and more.",
  },
  {
    title: "General laboratory information",
    status: "Planned",
    note: "Shared lab norms, operational constraints, and submission conventions.",
  },
  {
    title: "Tool setup guide (Python / Jupyter / Colab)",
    status: "Planned",
    note: "Environment setup used across quantitative and modeling weeks.",
  },
  {
    title: "Course policies summary",
    status: "Available in Week 01",
    note: "See ICRM-W01-LM01 Course Information Pack.",
  },
  {
    title: "Industrial cyber risk management handbook 2025",
    status: "Course Guide reference",
    note: "Primary bibliographic reference listed in the Course Guide.",
  },
];

export default function ResourcesPage() {
  return (
    <PageShell>
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Resources" }]} />
      <SectionHeader
        as="h1"
        eyebrow="Cross-week"
        title="Resources"
        description="Materials that apply across multiple weeks. Entries fill in as the semester develops."
      />
      <div className="stack-list">
        {resources.map((r) => (
          <article key={r.title} className="resource-item">
            <div className="resource-item-top">
              <h3>{r.title}</h3>
              <span className="badge badge-muted">{r.status}</span>
            </div>
            <p>{r.note}</p>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
