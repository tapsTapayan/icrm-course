import type { DocumentContent } from "../types";

/** ICRM-W02-REV01 — Foundations review */
export const ICRM_W02_REV01: DocumentContent = {
  meta: {
    id: "ICRM-W02-REV01",
    title: "Review — Topic 1 Foundations Self-Check",
    type: "review",
    weekId: "W02",
    unitId: "U01",
    audience: "teacher",
    status: "revised",
    learningOutcomes: [
      "CLO-01",
      "CLO-02",
      "ILO-T1-01",
      "ILO-T1-02",
      "ILO-T1-03",
      "ILO-T1-04",
    ],
    dependencies: ["ICRM-W02-PPT01", "ICRM-W02-LM01", "ICRM-W02-LAB01"],
    route: "/teacher/materials/ICRM-W02-REV01",
    revision: 2,
    revisedAt: "2026-08-28",
    summary:
      "Detailed ungraded self-check covering Topic 1 concepts, criteria, scoring, lab habits, and readiness for Week 03 governance.",
    estimatedMinutes: 35,
  },
  subtitle: "Present → Read → Lab → Review · Ungraded",
  sections: [
    {
      id: "instructions",
      title: "1. How to use this review",
      paragraphs: [
        "Attempt each item closed-book first (10–15 minutes). Then open ICRM-W02-PPT01, ICRM-W02-LM01, and your Lab 01 workbook and correct your answers in a different color or with “CORRECTION:” notes.",
        "This is readiness practice, not a graded exam. Weak answers are useful — they show what to re-read before Week 03.",
      ],
      bullets: [
        "Write short answers (1–5 sentences) unless a list is requested.",
        "Use Apex or another concrete case — be specific either way.",
        "If a term is unclear, mark it and check ICRM-W01-LM02 or ICRM-W02-LM01 before moving on.",
      ],
    },
    {
      id: "part-a",
      title: "2. Part A — Concepts (definitions in your own words)",
      bullets: [
        "A1. Define industrial cybersecurity risk management in one or two sentences that mention physical-process or operational consequences.",
        "A2. For the same initial technique (e.g., stolen credentials), give one office/IT-centric consequence and one industrial/physical-process consequence.",
        "A3. List the relationship-chain fields in the order used in Lab 01 / Discussion 02.",
        "A4. Explain inherent vs residual risk in one sentence each, then give one tiny example of each for the same scenario.",
        "A5. What is the difference between a vulnerability and an exposure in this course’s working language?",
      ],
    },
    {
      id: "part-b",
      title: "3. Part B — Criteria and scoring",
      bullets: [
        "B1. Why must criteria (L and C definitions + bands) be declared on the Cover sheet before scoring?",
        "B2. Using course defaults: if L=3 and C=4, what is the score and band?",
        "B3. What does a Low confidence rating require you to document beside the score?",
        "B4. Name two global assumptions that would change several Apex (or your adapted case) scores if they were false.",
        "B5. When may residual risk equal inherent risk? When should residual be lower?",
      ],
    },
    {
      id: "part-c",
      title: "4. Part C — Application (use your lab or the starter case)",
      bullets: [
        "C1. Paste or rewrite your strongest Lab 01 scenario chain (or the Apex remote-setpoint chain) in five labeled fields.",
        "C2. Explain why your top inherent scenario outranks your second — two sentences tied to L, C, or consequence specificity.",
        "C3. Using Apex remote setpoint abuse: would you Accept a Critical residual risk? Why or why not?",
        "C4. Write one operations-facing sentence and one management-facing sentence for your top residual scenario’s recommendation.",
        "C5. Name one control you refused to credit for residual risk and why (evidence missing, not in place, or not verified).",
      ],
    },
    {
      id: "part-d",
      title: "5. Part D — Mistakes to catch",
      bullets: [
        "D1. Why is “PLC risk is High” a weak statement in this course?",
        "D2. What goes wrong if you score Likelihood before naming the operational effect?",
        "D3. Give one example of IT-centric thinking that understates industrial consequence.",
      ],
      callout: {
        tone: "tip",
        text: "If D1–D3 are hard, re-read ICRM-W02-LM01 sections on chains, weak vs strong analysis, and common mistakes.",
      },
    },
    {
      id: "part-e",
      title: "6. Part E — Ready for Week 03 (governance & criticality)?",
      bullets: [
        "E1. Who do you think should own acceptance of residual risk in your case — and what is still unclear?",
        "E2. What asset-inventory questions must be answered before you can honestly rank criticality?",
        "E3. List two dependencies (power, network, vendor, recipe server, chilled water, etc.) that would raise criticality if lost.",
      ],
      callout: {
        tone: "info",
        text: "Week 03 focuses on governance, ownership, asset management, and criticality. Bring E1–E3 notes to class.",
      },
    },
    {
      id: "answer-cues",
      title: "7. Self-check answer cues (look after you attempt)",
      paragraphs: [
        "Use these only after your first pass. Your wording may differ; the ideas should match.",
      ],
      bullets: [
        "A1 — Risk management of cyber issues that can affect industrial/OT operations or safety — not office data alone.",
        "A2 — IT: mailbox/files breached; industrial: setpoint/recipe/control change → scrap, stoppage, unsafe state, or service loss.",
        "A3 — Asset/function → Threat → Vulnerability/exposure → OT/operational effect → Consequence (dimension + description); risk judged under criteria.",
        "A4 — Inherent: little/no credit to controls; residual: after justified controls. Example: shared OEM account inherent High; after MFA+disable residual Medium.",
        "B2 — Score 12, Band High (course default).",
        "B5 — Equal when no credible controls; lower when credited controls reduce L and/or C.",
        "C3 — Critical residual generally not Accept without explicit ownership and documented appetite — Treat or Investigate.",
        "D1 — Names a device, not a scenario chain or consequence.",
      ],
    },
  ],
};
