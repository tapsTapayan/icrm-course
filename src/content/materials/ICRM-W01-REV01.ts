import type { DocumentContent } from "../types";

/** ICRM-W01-REV01 — Orientation review / self-check */
export const ICRM_W01_REV01: DocumentContent = {
  meta: {
    id: "ICRM-W01-REV01",
    title: "Orientation Review — Self-Check",
    type: "review",
    weekId: "W01",
    unitId: "U00",
    audience: "teacher",
    status: "revised",
    learningOutcomes: ["CLO-01"],
    dependencies: ["ICRM-W01-PPT01", "ICRM-W01-LM01", "ICRM-W01-LM02"],
    route: "/teacher/materials/ICRM-W01-REV01",
    revision: 3,
    revisedAt: "2026-08-28",
    summary:
      "Detailed self-check: course purpose, tools what/how, concepts/skills, terminology, final outcomes, and Week 02 readiness.",
    estimatedMinutes: 30,
  },
  subtitle: "Present → Read → Review · Ungraded orientation check",
  sections: [
    {
      id: "instructions",
      title: "1. How to use this review",
      paragraphs: [
        "Answer without looking first (about 15 minutes). Then check yourself against ICRM-W01-PPT01, ICRM-W01-LM01, and ICRM-W01-LM02. Mark corrections clearly.",
        "Bring unresolved items to Teams or the next session. This review is for readiness, not a score.",
      ],
      bullets: [
        "Write short answers (1–4 sentences) unless asked for a list.",
        "Any concrete process example is fine.",
      ],
    },
    {
      id: "part-a",
      title: "2. Part A — Course purpose",
      bullets: [
        "A1. In your own words, what problem does PSM-IA602 prepare you to manage?",
        "A2. Name one thing this course is and one thing it is not.",
        "A3. Why is this course not a PLC / controller programming course?",
        "A4. List the four CLOs using one key verb each (explain/evaluate; analyze/assess; develop/apply; communicate/justify).",
      ],
    },
    {
      id: "part-b",
      title: "3. Part B — Industrial vs office framing",
      bullets: [
        "B1. Give one office/IT-focused consequence example and one industrial/physical-process consequence example.",
        "B2. Complete a chain: Threat / weakness → function affected → physical or operational consequence. Use a concrete example or a class seed.",
        "B3. Name two stakeholders who may need different risk messages for the same scenario, and say what each cares about most.",
        "B4. In one sentence, what does “cyber-physical” mean in this course?",
      ],
    },
    {
      id: "part-c",
      title: "4. Part C — Tools, skills, and outcomes",
      bullets: [
        "C1. What does hybrid delivery mean for major exams in this course?",
        "C2. Name four tools from the course toolkit.",
        "C3. For MS Teams: what is it, and how does this course use it?",
        "C4. For Excel/Sheets: what is it, and how does this course use it?",
        "C5. For Python notebooks (Jupyter or Colab): what are they, and when does this course require them vs treat them as optional?",
        "C6. For diagrams.net: what is it, and how does this course use it?",
        "C7. Name three concepts and two technical skills you expect to practice this semester.",
        "C8. List three items that should appear in a strong final project package.",
        "C9. Roughly, what share of the final grade is the final project plus project presentation combined?",
        "C10. State one rule for responsible AI use in this course.",
      ],
    },
    {
      id: "part-d",
      title: "5. Part D — Terminology (from LM02)",
      bullets: [
        "D1. Define OT (operational technology) in one sentence.",
        "D2. Define asset, threat, and consequence in one phrase each.",
        "D3. What is the difference between inherent risk and residual risk?",
        "D4. What is an HMI in plain language?",
      ],
    },
    {
      id: "part-e",
      title: "6. Part E — Ready for Week 02?",
      bullets: [
        "E1. Which starter terms still feel unclear (list up to five)?",
        "E2. What process/system example will you bring next week? Name two assets on it.",
        "E3. What setup blocker (if any) remains for Teams, Excel/Sheets, or Python/Jupyter/Colab — and what is your fix plan with a date?",
      ],
      callout: {
        tone: "warning",
        text: "If E3 has a blocker, resolve it this week. Foundations work assumes Sheets on a PC/laptop; a notebook path is optional until a week requires it.",
      },
    },
    {
      id: "answer-cues",
      title: "7. Self-check answer cues (after your first pass)",
      bullets: [
        "A1/A2 — Manage industrial cyber risk with evidence; is: risk management practice; is not: PLC programming / office IT alone / one-industry playbook.",
        "A4 — explain/evaluate; analyze/assess; develop/apply; communicate/justify.",
        "B1 — IT: data breach/office outage; industrial: unsafe process, scrap, downtime, environmental/service event.",
        "C1 — Major exams/long quizzes onsite.",
        "C3–C6 — Match ICRM-W01-LM01 Section 5 (Teams=comms; Sheets=registers; notebooks=models later; diagrams=paths).",
        "C9 — Final project 30% + presentation 10% = 40%.",
        "C10 — Assist then validate; student remains accountable; cite when required.",
        "D3 — Inherent before/without crediting controls; residual after justified controls.",
      ],
    },
  ],
};
