import { PageShell } from "@/components/layout/PageShell";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export default function AssessmentsPage() {
  return (
    <PageShell>
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { label: "Assessments" },
        ]}
      />
      <SectionHeader
        as="h1"
        title="Assessments & deliverables"
        description="Quizzes, exams, worksheets, and graded deliverables are not published on this student site."
      />
      <div className="callout">
        Your instructor administers assessments face-to-face or via MS Teams when
        assigned. Use this website for discussion slides, learning handouts, and
        laboratory manuals only.
      </div>
    </PageShell>
  );
}
