import type { DocumentContent } from "../types";

/** ICRM-W01-TG01 — Teacher-only orientation teaching guide */
export const ICRM_W01_TG01: DocumentContent = {
  meta: {
    id: "ICRM-W01-TG01",
    title: "Week 01 Teacher Guide — Orientation",
    type: "teacher-guide",
    weekId: "W01",
    unitId: "U00",
    audience: "teacher",
    status: "revised",
    learningOutcomes: ["CLO-01"],
    dependencies: [
      "ICRM-W01-PPT01",
      "ICRM-W01-LM01",
      "ICRM-W01-LM02",
      "ICRM-W01-ACT01",
      "ICRM-W01-REV01",
    ],
    route: "/teacher/materials/ICRM-W01-TG01",
    revision: 6,
    revisedAt: "2026-08-28",
    summary:
      "Orientation facilitation. Student site: discussion slides + handouts only. Worksheets administered off-site.",
  },
  subtitle: "Teacher-only — do not publish to students",
  sections: [
    {
      id: "goals",
      title: "Session goals",
      bullets: [
        "Students can explain what the course is about (and is not).",
        "Students know each core tool: what it is and how this course uses it.",
        "Students can name major concepts, technical skills, and final deliverables.",
        "Brief industrial vs office IT framing from the slides.",
        "Do not begin Topic 1 technical depth (save for Week 02).",
      ],
    },
    {
      id: "package",
      title: "Materials",
      bullets: [
        "Student site: ICRM-W01-PPT01 (discussion slides), ICRM-W01-LM01, ICRM-W01-LM02 (handouts)",
        "Teacher-only on site: this guide; optional D01 notes; ACT01/REV01 drafts",
        "Administer worksheets/quizzes face-to-face or via Teams — not as student web pages",
      ],
    },
    {
      id: "pacing",
      title: "Suggested pacing (≈ 3 hours)",
      bullets: [
        "0:00–0:20 Welcome + what the course is / is not + industrial vs office (brief)",
        "0:20–0:45 Concepts + skills + CLOs",
        "0:45–1:20 Tools deep-dive",
        "1:20–1:50 Deliverables / final project / grading",
        "1:50–2:40 Teach from discussion slides; live Q&A",
        "2:40–3:00 Point to handouts; Teams check; Topic 1 preview",
      ],
    },
    {
      id: "tools-facilitation",
      title: "Tools block",
      bullets: [
        "Live-demo: Teams, blank Sheets columns, Colab notebook, diagrams.net (2–3 min each).",
        "Collect setup blockers before dismissing class.",
      ],
    },
    {
      id: "offsite",
      title: "Off-site worksheet / review cues",
      bullets: [
        "ACT01: purpose is/is-not; CLO verbs; toolkit what/how; concepts/skills/final package; setup Ready/Blocked.",
        "REV01: purpose, IT vs industrial, tools, terminology, Week 02 readiness.",
      ],
    },
    {
      id: "next",
      title: "Prepare Week 02",
      bullets: [
        "Confirm Sheets template for Lab 01.",
        "Student package next week: discussion slides + LM01 handout + LAB01.",
      ],
    },
  ],
};
