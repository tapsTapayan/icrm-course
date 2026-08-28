import type { MaterialContent, MaterialMeta, WeekPackage } from "./types";
import {
  announcements,
  courseMeta,
  gradingSystem,
  technicalRequirements,
  topics,
  units,
  weeks,
} from "./course";
import { ICRM_W01_PPT01 } from "./materials/ICRM-W01-PPT01";
import { ICRM_W01_D01 } from "./materials/ICRM-W01-D01";
import { ICRM_W01_LM01 } from "./materials/ICRM-W01-LM01";
import { ICRM_W01_LM02 } from "./materials/ICRM-W01-LM02";
import { ICRM_W01_ACT01 } from "./materials/ICRM-W01-ACT01";
import { ICRM_W01_REV01 } from "./materials/ICRM-W01-REV01";
import { ICRM_W01_TG01 } from "./materials/ICRM-W01-TG01";
import { ICRM_W02_PPT01 } from "./materials/ICRM-W02-PPT01";
import { ICRM_W02_D01 } from "./materials/ICRM-W02-D01";
import { ICRM_W02_LM01 } from "./materials/ICRM-W02-LM01";
import { ICRM_W02_LAB01 } from "./materials/ICRM-W02-LAB01";
import { ICRM_W02_ACT01 } from "./materials/ICRM-W02-ACT01";
import { ICRM_W02_REV01 } from "./materials/ICRM-W02-REV01";
import { ICRM_W02_TG01 } from "./materials/ICRM-W02-TG01";

const materialRegistry: Record<string, MaterialContent> = {
  [ICRM_W01_PPT01.meta.id]: ICRM_W01_PPT01,
  [ICRM_W01_D01.meta.id]: ICRM_W01_D01,
  [ICRM_W01_LM01.meta.id]: ICRM_W01_LM01,
  [ICRM_W01_LM02.meta.id]: ICRM_W01_LM02,
  [ICRM_W01_ACT01.meta.id]: ICRM_W01_ACT01,
  [ICRM_W01_REV01.meta.id]: ICRM_W01_REV01,
  [ICRM_W01_TG01.meta.id]: ICRM_W01_TG01,
  [ICRM_W02_PPT01.meta.id]: ICRM_W02_PPT01,
  [ICRM_W02_D01.meta.id]: ICRM_W02_D01,
  [ICRM_W02_LM01.meta.id]: ICRM_W02_LM01,
  [ICRM_W02_LAB01.meta.id]: ICRM_W02_LAB01,
  [ICRM_W02_ACT01.meta.id]: ICRM_W02_ACT01,
  [ICRM_W02_REV01.meta.id]: ICRM_W02_REV01,
  [ICRM_W02_TG01.meta.id]: ICRM_W02_TG01,
};

export function getAllMaterials(): MaterialContent[] {
  return Object.values(materialRegistry);
}

export function getMaterial(id: string): MaterialContent | undefined {
  return materialRegistry[id];
}

export function getMaterialMeta(id: string): MaterialMeta | undefined {
  return materialRegistry[id]?.meta;
}

export function getWeek(id: string): WeekPackage | undefined {
  return weeks.find((w) => w.id === id);
}

export function getWeekByNumber(n: number): WeekPackage | undefined {
  return weeks.find((w) => w.number === n);
}

export function getCurrentWeek(): WeekPackage {
  return getWeek(courseMeta.currentWeekId) ?? weeks[0];
}

export function getUnit(id: string) {
  return units.find((u) => u.id === id);
}

export function getTopic(id: string) {
  return topics.find((t) => t.id === id);
}

export function getMaterialsForWeek(
  weekId: string,
  opts?: { includeTeacher?: boolean; publishedOnly?: boolean },
): MaterialContent[] {
  const week = getWeek(weekId);
  if (!week) return [];
  return week.materialIds
    .map((id) => getMaterial(id))
    .filter((m): m is MaterialContent => Boolean(m))
    .filter((m) => {
      if (opts?.publishedOnly && m.meta.status !== "published" && m.meta.status !== "revised") {
        return false;
      }
      if (!opts?.includeTeacher && m.meta.audience === "teacher") {
        return false;
      }
      return true;
    });
}

export function getStudentVisibleWeeks(): WeekPackage[] {
  return weeks.filter(
    (w) => w.status === "published" || w.status === "revised",
  );
}

export function getStudentAnnouncements() {
  return announcements.filter(
    (a) => a.audience === "student" || a.audience === "both",
  );
}

export function searchMaterials(query: string, includeTeacher = false) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return getAllMaterials()
    .filter((m) => {
      if (includeTeacher) return true;
      if (m.meta.audience === "teacher") return false;
      if (m.meta.type !== "discussion" && m.meta.type !== "learning-material" && m.meta.type !== "laboratory") {
        return false;
      }
      return m.meta.status === "published" || m.meta.status === "revised";
    })
    .filter((m) => {
      const hay = [
        m.meta.id,
        m.meta.title,
        m.meta.type,
        m.meta.weekId,
        m.meta.summary ?? "",
        ...m.meta.learningOutcomes,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
}

export {
  courseMeta,
  topics,
  units,
  weeks,
  announcements,
  gradingSystem,
  technicalRequirements,
};
