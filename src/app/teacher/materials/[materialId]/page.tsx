import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllMaterials, getMaterial, getWeek } from "@/content";
import { MaterialViewer } from "@/components/viewers/MaterialViewer";
import { DownloadPdfButton } from "@/components/viewers/DownloadPdfButton";
import { PageShell } from "@/components/layout/PageShell";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { typeLabel } from "@/lib/access";

export function generateStaticParams() {
  return getAllMaterials().map((m) => ({ materialId: m.meta.id }));
}

export default async function TeacherMaterialPage({
  params,
}: {
  params: Promise<{ materialId: string }>;
}) {
  const { materialId } = await params;
  const material = getMaterial(materialId);
  if (!material) notFound();
  const week = getWeek(material.meta.weekId);

  return (
    <PageShell width="wide">
      <Breadcrumbs
        items={[
          { href: "/teacher", label: "Teacher" },
          {
            href: `/teacher/weeks/${material.meta.weekId}`,
            label: week ? `Week ${String(week.number).padStart(2, "0")}` : material.meta.weekId,
          },
          { label: typeLabel(material.meta.type) },
        ]}
      />
      {material.meta.audience === "teacher" ? (
        <div className="callout callout-warning no-print" style={{ marginBottom: "1rem" }}>
          Teacher-only material — not visible on student routes.
        </div>
      ) : null}
      <div className="viewer-toolbar no-print">
        <p className="viewer-id">{material.meta.id}</p>
        <div className="viewer-toolbar-actions">
          <DownloadPdfButton
            fileName={material.meta.id}
            mode={"slides" in material ? "deck" : "document"}
          />
          <Link href={`/teacher/weeks/${material.meta.weekId}`} className="btn btn-secondary">
            Back to week desk
          </Link>
        </div>
      </div>
      <MaterialViewer content={material} />
    </PageShell>
  );
}
