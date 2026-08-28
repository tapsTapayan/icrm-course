import type { Audience, MaterialMeta, MaterialStatus, MaterialType } from "@/content/types";

const STUDENT_VISIBLE: MaterialStatus[] = ["published", "revised"];

/** Only these types appear on the student site. */
export const STUDENT_MATERIAL_TYPES: MaterialType[] = [
  "discussion",
  "learning-material",
  "laboratory",
];

export function isStudentMaterialType(type: MaterialType): boolean {
  return STUDENT_MATERIAL_TYPES.includes(type);
}

export function isStudentVisible(meta: MaterialMeta): boolean {
  if (meta.audience === "teacher") return false;
  if (!isStudentMaterialType(meta.type)) return false;
  return STUDENT_VISIBLE.includes(meta.status);
}

export function canAccessMaterial(
  meta: MaterialMeta,
  opts: { isTeacher: boolean },
): boolean {
  if (opts.isTeacher) return true;
  return isStudentVisible(meta);
}

export function audienceLabel(audience: Audience): string {
  if (audience === "teacher") return "Teacher only";
  if (audience === "both") return "Student + Teacher";
  return "Student";
}

export function statusLabel(status: MaterialStatus): string {
  const map: Record<MaterialStatus, string> = {
    planned: "Planned",
    "in-development": "In Development",
    "ready-for-review": "Ready for Review",
    published: "Published",
    revised: "Revised",
    archived: "Archived",
  };
  return map[status];
}

export function typeLabel(type: string): string {
  const map: Record<string, string> = {
    discussion: "Discussion (slides)",
    presentation: "Discussion (slides)",
    "learning-material": "Learning material",
    laboratory: "Laboratory",
    activity: "Activity (teacher)",
    assessment: "Assessment (teacher)",
    review: "Review (teacher)",
    resource: "Teacher resource",
    "teacher-guide": "Teacher guide",
  };
  return map[type] ?? type;
}
