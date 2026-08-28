import type { DocumentContent } from "../types";

/** ICRM-W02-TG01 — Teacher guide */
export const ICRM_W02_TG01: DocumentContent = {
  meta: {
    id: "ICRM-W02-TG01",
    title: "Week 02 Teacher Guide — Foundations",
    type: "teacher-guide",
    weekId: "W02",
    unitId: "U01",
    audience: "teacher",
    status: "published",
    learningOutcomes: [
      "CLO-01",
      "CLO-02",
      "ILO-T1-01",
      "ILO-T1-02",
      "ILO-T1-03",
      "ILO-T1-04",
    ],
    dependencies: [
      "ICRM-W02-PPT01",
      "ICRM-W02-D01",
      "ICRM-W02-LM01",
      "ICRM-W02-LAB01",
      "ICRM-W02-ACT01",
      "ICRM-W02-REV01",
    ],
    route: "/teacher/materials/ICRM-W02-TG01",
    revision: 4,
    revisedAt: "2026-08-28",
    summary:
      "Topic 1 facilitation. Student site: discussion slides + handout + lab. ACT/REV administered off-site.",
  },
  subtitle: "Teacher-only",
  sections: [
    {
      id: "goals",
      title: "Session goals",
      bullets: [
        "Students can explain industrial cyber risk scope and IT vs industrial distinction.",
        "Students build complete scenario chains before scoring.",
        "Students produce a simple L×C model with inherent/residual views and uncertainty notes.",
      ],
    },
    {
      id: "package",
      title: "Materials",
      bullets: [
        "Student site: ICRM-W02-PPT01 (discussion slides), ICRM-W02-LM01 (handout), ICRM-W02-LAB01 (lab manual)",
        "Teacher-only: this guide; optional D01 notes; ACT01/REV01 drafts for off-site use",
      ],
    },
    {
      id: "pacing",
      title: "Suggested pacing (online ≈ 3 hours + async lab finish)",
      bullets: [
        "0:00–0:50 Discussion slides through criteria / inherent-residual / uncertainty",
        "0:50–1:20 Handout hotspots (criteria + chain quality)",
        "1:20–2:40 Lab Parts 1–4 live; Part 5 optional async",
        "2:40–3:00 Assign off-site guided case if desired; preview Topic 2",
      ],
    },
    {
      id: "discussion",
      title: "Facilitating from the discussion slides",
      paragraphs: [
        "Student discussion is the slide deck (PPT01). Optional D01 notes are teacher-only.",
      ],
      bullets: [
        "Open with chain-before-score; use Apex or domain maps.",
        "Reject “PLC is risky” without a function.",
        "Gate Lab scoring on complete chains.",
      ],
    },
    {
      id: "lab-facilitate",
      title: "Laboratory facilitation notes",
      bullets: [
        "Block scoring until three chains exist — enforce Part 2 gate.",
        "Common failure: consequence = “bad.” Push for dimension + operational description.",
        "Accept L/C disagreements if rationale and criteria are explicit.",
        "Optional Python is enrichment only; do not grade it this week.",
      ],
      callout: {
        tone: "tip",
        text: "Showcase one strong student chain on screen before unlocking Scoring sheet work.",
      },
    },
    {
      id: "act-key",
      title: "Activity answer cues (ICRM-W02-ACT01)",
      bullets: [
        "Chain should center filler setpoints / OEM remote path / unauthorized change / quality-ops (and possibly safety via overfill pressure on interlocks).",
        "IT vs industrial: emphasize process/quality/stoppage pathway, not only account compromise.",
        "Inherent: typically High/Critical if remote shared account + no MFA + demonstrated setpoint impact.",
        "Residual: depends on credited controls (disable standing remote access, MFA, monitored jump host). If none credited, residual ≈ inherent.",
        "Recommendation: Treat or Investigate — Accept is weak unless strong compensating controls are evidenced.",
        "Ops sentence: focus on line stability/quality/safety. Management sentence: focus on exposure, priority, and next action/cost of inaction.",
      ],
    },
    {
      id: "review-key",
      title: "Review cues (ICRM-W02-REV01)",
      bullets: [
        "A1 — Must mention industrial/OT consequences or operations/safety.",
        "A2 — Same technique, different consequence pathway.",
        "A3 — Asset, threat, vuln/exposure, OT effect, consequence (+ confidence).",
        "A4 — Before vs after realistic control credit.",
        "B1 — Comparability and clear rationale.",
        "B2 — Assumptions and what evidence would raise confidence.",
        "B3 — Critical residual with remote abuse potential → not Accept.",
      ],
    },
    {
      id: "next",
      title: "Prepare Week 03",
      bullets: [
        "Governance / ownership / appetite framing slides",
        "Asset inventory + criticality dataset for analysis activity",
        "Collect anonymized student chains that illustrate dependency thinking",
      ],
    },
  ],
};
