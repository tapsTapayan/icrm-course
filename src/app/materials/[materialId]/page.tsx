import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getAllMaterials, getMaterial, getWeek } from "@/content";
import { MaterialViewer } from "@/components/viewers/MaterialViewer";
import { DownloadPdfButton } from "@/components/viewers/DownloadPdfButton";
import { PageShell } from "@/components/layout/PageShell";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { canAccessMaterial, typeLabel } from "@/lib/access";

export function generateStaticParams() {
  return getAllMaterials()
    .filter((m) => m.meta.audience !== "teacher")
    .map((m) => ({ materialId: m.meta.id }));
}

export default async function MaterialPage({
  params,
}: {
  params: Promise<{ materialId: string }>;
}) {
  const { materialId } = await params;
  const material = getMaterial(materialId);
  if (!material) notFound();

  // Student site is statically exported; teacher-only items live under /teacher.
  if (!canAccessMaterial(material.meta, { isTeacher: false })) {
    if (material.meta.audience === "teacher") {
      redirect(`/teacher/login?next=/teacher/materials/${materialId}`);
    }
    notFound();
  }

  if (material.meta.audience === "teacher") {
    redirect(`/teacher/materials/${materialId}`);
  }

  const week = getWeek(material.meta.weekId);

  return (
    <PageShell width="wide">
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: "/weeks", label: "Weeks" },
          {
            href: `/weeks/${material.meta.weekId}`,
            label: week ? `Week ${String(week.number).padStart(2, "0")}` : material.meta.weekId,
          },
          { label: typeLabel(material.meta.type) },
        ]}
      />
      <div className="viewer-toolbar no-print">
        <p className="viewer-id">{material.meta.id}</p>
        <div className="viewer-toolbar-actions">
          <DownloadPdfButton
            fileName={material.meta.id}
            mode={"slides" in material ? "deck" : "document"}
          />
          <Link href={`/weeks/${material.meta.weekId}`} className="btn btn-secondary">
            Back to week
          </Link>
        </div>
      </div>
      <MaterialViewer content={material} />
    </PageShell>
  );
}
