import type { ActivityContent } from "../types";

/** ICRM-W01-ACT01 — Orientation readiness worksheet */
export const ICRM_W01_ACT01: ActivityContent = {
  meta: {
    id: "ICRM-W01-ACT01",
    title: "Orientation Readiness Worksheet",
    type: "activity",
    weekId: "W01",
    unitId: "U00",
    audience: "teacher",
    status: "revised",
    learningOutcomes: ["CLO-01"],
    dependencies: ["ICRM-W01-PPT01", "ICRM-W01-LM01"],
    route: "/teacher/materials/ICRM-W01-ACT01",
    revision: 4,
    revisedAt: "2026-08-28",
    summary:
      "Detailed readiness worksheet: purpose, CLO verbs, toolkit what/how with answer shapes, concepts/skills/final package, setup checklist.",
    estimatedMinutes: 40,
  },
  purpose:
    "Confirm in your own words what this course is about, which tools you will use and why, what concepts and skills you will build, and what you are expected to deliver by the end. Use the answer shapes in the hints so your sheet is complete and easy to follow later.",
  learningOutcomes: [
    "State the course purpose in plain language",
    "Name each core tool and how it is used in this course",
    "List key concepts and technical skills you will practice",
    "Describe possible final project outcomes",
  ],
  scenario:
    "You are briefing a classmate who missed orientation. You must explain the course purpose, the toolkit, what they will learn to do, and what the final package looks like — without assuming they already work on a plant floor.",
  instructions: [
    "Complete each task in order. Do not skip the toolkit table (t3).",
    "Write concise answers (3–6 sentences unless a list/table is requested).",
    "Keep ICRM-W01-PPT01 and ICRM-W01-LM01 open while you work; quote ideas in your own words.",
    "If a tool is new to you, still write the course definition from the materials — then note “need setup help” in t5.",
    "Bring your responses to the next session.",
  ],
  tasks: [
    {
      id: "t1",
      prompt:
        "In your own words, what is PSM-IA602 about? Name one thing it is and one thing it is not.",
      hints: [
        "Answer shape: “This course is about ___. It is ___. It is not ___.”",
        "Good “is”: industrial cyber risk management; scenario chains; evidence-backed recommendations.",
        "Good “is not”: PLC programming class; vendor certification; office IT security alone.",
      ],
    },
    {
      id: "t2",
      prompt:
        "List the four Course Learning Outcomes (CLOs). For each, write one verb that captures the expected student action (e.g., explain, analyze).",
      hints: [
        "CLO 1 → explain / evaluate · CLO 2 → analyze / assess · CLO 3 → develop / apply · CLO 4 → communicate / justify.",
        "Write the full CLO idea in a short phrase, then the verb.",
      ],
    },
    {
      id: "t3",
      prompt:
        "Complete a mini toolkit table in prose: for MS Teams, Excel/Sheets, Python notebook (Jupyter or Colab), and diagrams.net — (a) what the tool is in one phrase, and (b) how this course uses it.",
      hints: [
        "Four mini-paragraphs or a four-row table. Example row: “Excel/Sheets — a spreadsheet (rows/columns); used here for risk registers, L×C scoring, and simple dashboards.”",
        "Teams — messaging/meetings app; course announcements, live online class, Q&A.",
        "Notebook — page with notes + runnable code; ranking/models/simulation later; optional early.",
        "diagrams.net — free diagram editor; attack-path and consequence figures for labs/project.",
      ],
    },
    {
      id: "t4",
      prompt:
        "Name three concepts you expect to learn this semester and two technical skills you expect to practice. Then list two items that should appear in a strong final project package.",
      hints: [
        "Concepts: e.g., residual risk, criticality, cyber→physical pathway, inherent risk, risk criteria.",
        "Skills: e.g., write a risk chain, score a register, draw a path diagram, justify a recommendation.",
        "Final package: working industry tool (enhancement, innovation, or automation), risk rationale, demo, short presentation.",
      ],
    },
    {
      id: "t5",
      prompt:
        "Check your setup: MS Teams joined, Excel or Google Sheets opens, and a Python notebook path works (local Jupyter OR Google Colab). For each, write Ready / Blocked. If blocked, write a fix plan with a date.",
      hints: [
        "Answer shape: Teams: Ready. Sheets: Ready. Notebook: Blocked — will create Colab account by Friday and open a blank notebook.",
        "Smartphone alone is not enough for spreadsheet labs — you need a PC/laptop for Sheets.",
      ],
    },
  ],
  expectedOutput: [
    "Completed worksheet with all five tasks answered",
    "Is/is-not purpose statement",
    "Four CLOs with action verbs",
    "Toolkit explanations for Teams, Sheets, notebook, and diagrams.net (what + how)",
    "Three concepts, two skills, two final-package items",
    "Setup checklist with Ready/Blocked and dated fix plans if needed",
  ],
  evaluationCriteria: [
    "Clear course-purpose statement (is / is not)",
    "Accurate CLO verbs",
    "Correct tool identity and course use for all four tools",
    "Relevant concepts, skills, and final deliverables",
    "Actionable, dated setup plan for any blocker",
  ],
};
