import type { ActivityContent } from "../types";

/** ICRM-W02-ACT01 — Guided case analysis */
export const ICRM_W02_ACT01: ActivityContent = {
  meta: {
    id: "ICRM-W02-ACT01",
    title: "Activity 01 — Guided Case: Remote Setpoint Abuse on Apex Pack Line",
    type: "activity",
    weekId: "W02",
    unitId: "U01",
    audience: "teacher",
    status: "revised",
    learningOutcomes: ["CLO-02", "ILO-T1-03", "ILO-T1-04"],
    dependencies: ["ICRM-W02-LM01", "ICRM-W02-LAB01"],
    route: "/teacher/materials/ICRM-W02-ACT01",
    revision: 3,
    revisedAt: "2026-08-28",
    summary:
      "Detailed guided worksheet: remote-access setpoint abuse starter case with criteria reminder, answer shapes, hints, and dual-audience recommendation.",
    estimatedMinutes: 50,
  },
  purpose:
    "Apply Topic 1 foundations to one coherent industrial scenario and produce a short, well-supported risk judgment: complete chain → inherent score → residual score → Accept/Treat/Investigate with audience-specific wording. Apex is a shared starter story — the same pattern maps to other domains.",
  learningOutcomes: [
    "Build a complete asset–threat–vulnerability–consequence chain",
    "Score inherent and residual risk using declared course criteria",
    "Justify a Treat vs Accept (or Investigate) recommendation for operations and management audiences",
  ],
  scenario:
    "Starter case — Apex Pack Line (beverage packaging). The line reports intermittent fill-volume spikes. Investigation finds the filler vendor remote-support account is shared among technicians, has no multi-factor login, and remains enabled after maintenance windows. An unknown party could change fill setpoints through the vendor remote path into the engineering workstation / operator-screen (HMI) interface. Hardwired overfill safety stops still exist and have not been proven defeated, but quality rejects and unplanned stops have already occurred during testing of unusual setpoints. ",
  instructions: [
    "Read the scenario twice. Underline: asset/function, access path, weakness, physical/quality effect, and what safety stops still do.",
    "Use the course default criteria unless you document an alternate scale on your answer sheet: Likelihood 1–5, Consequence 1–5, Risk = L × C, bands 1–4 Low · 5–9 Medium · 10–15 High · 16–25 Critical. Time horizon: next 12 months unless you state otherwise.",
    "Answer tasks in order. Keep each response specific (nouns from the scenario), not generic slogans.",
    "You may reuse Lab 01 rows if they match — still write full justification here so this worksheet stands alone.",
    "Optional stretch after t5: rewrite the same chain with different nouns from a setting you know.",
  ],
  tasks: [
    {
      id: "t1",
      prompt:
        "Write the relationship chain in this exact order, one line per field: (1) Asset/function (2) Threat (3) Vulnerability/exposure (4) Operational (OT) effect (5) Primary consequence dimension + description.",
      hints: [
        "Answer shape example: (1) Filler fill-volume control function (2) Unknown party abusing vendor remote access (3) Shared vendor account, no MFA, left enabled (4) Unauthorized setpoint change → overfill / off-spec fills (5) Operations/Quality — rejects, scrap, unplanned stops (safety stops may still prevent worst overflow).",
        "Do not stop at “hacker” or “PLC” — name the function and the operational effect.",
      ],
    },
    {
      id: "t2",
      prompt:
        "In 3–5 sentences, explain why this is industrial cyber risk rather than an office IT-only issue. Mention what would be different if the same account only reached email or file shares.",
      hints: [
        "Point to physical/process or quality outcome, not only confidentiality of data.",
        "Office-only path: stolen credentials → mailbox or files. Industrial path here: credentials → setpoint → product/process effect.",
      ],
    },
    {
      id: "t3",
      prompt:
        "Score INHERENT risk: Likelihood (1–5), Consequence (1–5), Score (L×C), Band. State two assumptions and your confidence (High/Medium/Low). Inherent view: list controls but give little or no credit yet (or assume critical soft controls fail).",
      hints: [
        "Hardwired overfill stops may limit safety severity but do not erase quality/stoppage consequence — choose your primary dimension and stick to it.",
        "Example shape: L=4, C=3, Score=12, Band=High; Assumptions: (a) vendor path stays enabled weekdays (b) no MFA; Confidence=Medium because we lack access logs.",
      ],
    },
    {
      id: "t4",
      prompt:
        "List up to two controls you would CREDIT for residual risk (only if realistic and justifiable today). Rescore residual L, C, Score, Band. If you credit none, say why. Write 2–3 sentences of residual rationale.",
      hints: [
        "Creditable examples if justified: disable-after-maintenance procedure that is actually followed; MFA on vendor account; monitored unique accounts; verified hardwired interlocks for the safety dimension only.",
        "Do not invent a full security program that does not exist in the scenario. Residual should be ≤ inherent unless you explain an exception.",
      ],
    },
    {
      id: "t5",
      prompt:
        "Recommendation: Accept, Treat, or Investigate further. Write (a) one sentence for operations/operators and (b) one sentence for management. Tie the recommendation to residual band and uncertainty.",
      hints: [
        "Operations tone: what to watch, what access to refuse, what stoppage/quality impact means today.",
        "Management tone: priority, who owns the fix, whether residual is acceptable, what decision you need from them.",
        "Critical/High residual usually → Treat or Investigate, not casual Accept.",
      ],
    },
  ],
  expectedOutput: [
    "Five labeled answers (t1–t5) on one sheet or document",
    "Complete five-field chain with scenario-specific nouns",
    "Inherent L/C/score/band + two assumptions + confidence",
    "Residual L/C/score/band with credited controls (or explicit none) + rationale",
    "Accept/Treat/Investigate with one operations sentence and one management sentence",
    "Optional: one adapted chain with different nouns",
  ],
  evaluationCriteria: [
    "Completeness and specificity of the relationship chain",
    "Clear industrial vs office IT distinction using consequence pathway",
    "Criteria-consistent inherent and residual scoring with assumptions",
    "Residual credits only justified controls; residual ≤ inherent (or explained)",
    "Recommendation matches residual band; dual-audience wording is distinct and usable",
  ],
};
