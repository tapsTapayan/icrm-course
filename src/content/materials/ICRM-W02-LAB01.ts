import type { LabContent } from "../types";

/** ICRM-W02-LAB01 — Introductory industrial cyber risk model lab */
export const ICRM_W02_LAB01: LabContent = {
  meta: {
    id: "ICRM-W02-LAB01",
    title: "Laboratory 01 — Scenario Risk Model (Qualitative / Semi-Quantitative)",
    type: "laboratory",
    weekId: "W02",
    unitId: "U01",
    audience: "student",
    status: "revised",
    learningOutcomes: ["CLO-02", "ILO-T1-03", "ILO-T1-04"],
    dependencies: ["ICRM-W02-PPT01", "ICRM-W02-LM01", "ICRM-W02-D01"],
    route: "/materials/ICRM-W02-LAB01",
    revision: 6,
    revisedAt: "2026-08-28",
    summary:
      "Build a transparent scenario risk register and L×C model (Excel/Sheets). Use Apex as a starter scaffold or an equivalent domain example. Foundation-first: define chains before scoring. Includes full criteria definitions, copyable Cover fields, exact column headers, and a worked sample row.",
    estimatedMinutes: 105,
  },
  purpose:
    "Learn to construct a transparent introductory industrial cyber risk model: explicit scenarios, stated criteria, likelihood × consequence scores, inherent vs residual views, and uncertainty notes. No prior plant specialty is required. Spreadsheet skills assumed at beginner level — every column and formula is spelled out.",
  learningOutcomes: [
    "Construct at least three industrial cyber risk scenarios with complete relationship chains",
    "Apply course risk criteria consistently to score inherent and residual risk",
    "Document assumptions, confidence, and prioritization rationale",
    "Produce a workbook another engineer can interpret using only Cover criteria and your written rationales",
  ],
  estimatedDuration: "100–130 minutes",
  background: [
    {
      id: "why",
      title: "Why this laboratory exists",
      paragraphs: [
        "In industry, people often jump to a colored risk matrix without defining the scenario. That produces numbers that cannot be checked or reused. This lab forces the order used throughout the course: understand the chain → declare criteria → score → explain residual risk and uncertainty.",
        "You will use a spreadsheet so the model is visible and shareable. Optional Python can reproduce the ranking later; it is not required to complete the lab.",
        "If you are new to both industrial cyber risk and spreadsheets-as-models, treat this lab as a guided build: copy the Cover fields, copy the exact column headers, mirror the worked sample row, then invent two more scenarios of your own.",
      ],
    },
    {
      id: "domain-mapping",
      title: "Domain mapping reminder (Apex is optional)",
      paragraphs: [
        "Apex Pack Line is a shared starter story so the class can practice the same fields. You may use Apex as written, adapt the nouns, or replace it entirely with a domain you know.",
      ],
      tables: [
        {
          caption: "Same chain fields — swap the workplace nouns",
          headers: ["Domain", "Example mapping"],
          rows: [
            [
              "Semiconductor",
              "Recipe / tool parameter change via shared vendor remote account → scrap, tool stop, or yield loss",
            ],
            [
              "Utilities",
              "SCADA setpoint or breaker-command path abuse → service interruption or unsafe switching pressure",
            ],
            [
              "Building controls",
              "Schedule abuse via weak operator-screen credentials → service disruption or delayed response",
            ],
            [
              "Discrete / packaging (Apex)",
              "Filler setpoint change via OEM remote path → quality rejects, unplanned stops, pressure on interlocks",
            ],
          ],
        },
      ],
      callout: {
        tone: "tip",
        text: "Keep the same column headers and chain fields no matter which domain you choose. Only the workplace nouns change.",
      },
    },
    {
      id: "criteria-recap",
      title: "Criteria you will use (course default)",
      paragraphs: [
        "Until your organization provides official scales, use these transparent course scales and paste them onto the Cover sheet. Risk = Likelihood × Consequence. Time horizon for likelihood: next 12 months unless you state otherwise.",
      ],
      tables: [
        {
          caption: "Score and bands at a glance",
          headers: ["Item", "Course default"],
          rows: [
            ["Risk score", "L × C (semi-quantitative teaching aid — not a universal law)"],
            ["Bands", "1–4 Low · 5–9 Medium · 10–15 High · 16–25 Critical"],
            [
              "Primary consequence",
              "Choose one: ops / safety / environment / finance (note secondaries in the description if needed)",
            ],
          ],
        },
      ],
      callout: {
        tone: "info",
        text: "If you prefer your employer’s scales, you may use them — but you must document the full scale definitions on the workbook Cover sheet so a reader can interpret every number.",
      },
    },
    {
      id: "likelihood-defs",
      title: "Likelihood scale L 1–5 (plain definitions — copy to Cover)",
      paragraphs: [
        "Likelihood answers: “How plausible is this exact scenario within the stated time horizon?” Judge the whole chain, not a vague asset category.",
      ],
      tables: [
        {
          caption: "Likelihood (L)",
          headers: ["L", "Label", "Meaning"],
          rows: [
            [
              "1",
              "Rare",
              "Not expected for years under current conditions; would require an unusual combination of failures or access.",
            ],
            [
              "2",
              "Unlikely",
              "Possible but uncommon; similar events are rare in comparable plants, or several barriers would need to fail together.",
            ],
            [
              "3",
              "Possible",
              "Known to occur in similar plants or during similar maintenance/vendor patterns; enabling conditions exist at least sometimes.",
            ],
            [
              "4",
              "Likely",
              "Enabling conditions are often present (e.g., standing remote access, shared credentials, weak change control); similar misuse or mistakes are foreseeable this year.",
            ],
            [
              "5",
              "Almost certain",
              "Expected soon or already nearly demonstrated (e.g., testing already showed setpoint impact and the path remains open).",
            ],
          ],
        },
      ],
    },
    {
      id: "consequence-defs",
      title: "Consequence scale C 1–5 (plain definitions — copy to Cover)",
      paragraphs: [
        "Consequence answers: “If the OT effect occurs, how bad is the impact on the primary dimension you chose?” Score the operational outcome, not only the cyber event.",
      ],
      tables: [
        {
          caption: "Consequence (C)",
          headers: ["C", "Label", "Meaning"],
          rows: [
            [
              "1",
              "Negligible",
              "No meaningful ops, safety, environmental, or financial impact; easily absorbed with no process disruption.",
            ],
            [
              "2",
              "Minor",
              "Limited delay, rework, or local inconvenience; short recovery; no injury and no significant quality escape beyond routine handling.",
            ],
            [
              "3",
              "Moderate",
              "Line/process stop, quality hit, or noticeable service disruption; measurable scrap, rework, or delayed deliveries; recoverable within a shift or short outage window.",
            ],
            [
              "4",
              "Major",
              "Extended stop, serious near miss, significant quality escape, or material financial/regulatory exposure; recovery measured in multiple shifts or requires escalation.",
            ],
            [
              "5",
              "Severe",
              "Injury, environmental release, long outage, or major regulated impact; consequences that would trigger emergency response or senior management crisis handling.",
            ],
          ],
        },
      ],
      callout: {
        tone: "warning",
        text: "Pick one primary consequence dimension per scenario before scoring C. Mixing “a little safety and a little finance” without naming a primary makes C hard to explain.",
      },
    },
    {
      id: "bands",
      title: "Risk bands (from score = L × C)",
      paragraphs: [
        "Example: L=4 and C=3 → score 12 → High. L=5 and C=4 → score 20 → Critical.",
      ],
      tables: [
        {
          caption: "Band lookup",
          headers: ["Score (L × C)", "Band"],
          rows: [
            ["1–4", "Low"],
            ["5–9", "Medium"],
            ["10–15", "High"],
            ["16–25", "Critical"],
          ],
        },
      ],
    },
    {
      id: "cover-fields",
      title: "Sample Cover sheet field list (copyable)",
      paragraphs: [
        "Create a Cover sheet and fill these fields top-to-bottom. Use Copy below, click cell A1 in Excel/Sheets, then Paste — one label per row in column A. Put answers in column B.",
      ],
      copyBlocks: [
        {
          label: "Paste into Cover column A (one field per row)",
          text: [
            "Student name",
            "Date (YYYY-MM-DD)",
            "Course / section",
            "Lab ID",
            "Case name",
            "Domain note",
            "Criteria source",
            "Time horizon",
            "Likelihood definitions L1–L5",
            "Consequence definitions C1–C5",
            "Risk formula",
            "Band table",
            "Global Assumptions",
            "Appetite note",
          ].join("\n"),
        },
      ],
      tables: [
        {
          caption: "What to enter in column B",
          headers: ["Field (column A)", "What to enter (column B)"],
          rows: [
            ["Student name", "Your name"],
            ["Date (YYYY-MM-DD)", "Lab date"],
            ["Course / section", "e.g., PSM-IA602"],
            ["Lab ID", "ICRM-W02-LAB01"],
            ["Case name", "Apex Pack Line, or another setting you adapt"],
            ["Domain note", "One sentence: which workplace nouns you are using"],
            ["Criteria source", "Course default  OR  Other (name the source)"],
            ["Time horizon", "Next 12 months (or state alternate)"],
            ["Likelihood definitions L1–L5", "Paste the plain definitions from this lab"],
            ["Consequence definitions C1–C5", "Paste the plain definitions from this lab"],
            ["Risk formula", "Score = L × C"],
            ["Band table", "1–4 Low · 5–9 Medium · 10–15 High · 16–25 Critical"],
            ["Global Assumptions", "At least three bullets (see Part 1)"],
            [
              "Appetite note",
              "Example: Critical = unacceptable; High = needs treatment plan; Medium/Low = monitor unless context says otherwise",
            ],
          ],
        },
      ],
    },
    {
      id: "column-headers",
      title: "Exact column headers (copy exactly)",
      paragraphs: [
        "Use these headers on row 1 of each sheet. Matching names makes grading and optional Python ranking reliable. Copy a block, select A1 on that sheet, then Paste — tabs become separate columns.",
      ],
      copyBlocks: [
        {
          label: "Scenarios sheet — paste into row 1 starting at A1",
          text: [
            "ID",
            "Asset/Function",
            "Threat",
            "Vulnerability/Exposure",
            "OT Effect",
            "Primary Consequence Dimension",
            "Consequence Description",
            "Confidence (H/M/L)",
          ].join("\t"),
        },
        {
          label: "Scoring sheet — paste into row 1 starting at A1",
          text: [
            "ID",
            "Inherent L",
            "Inherent C",
            "Inherent Score",
            "Inherent Band",
            "Key Controls Present",
            "Inherent Rationale",
            "Controls Credited",
            "Residual L",
            "Residual C",
            "Residual Score",
            "Residual Band",
            "Residual Rationale",
            "Uncertainty/Assumptions",
          ].join("\t"),
        },
      ],
      tables: [
        {
          caption: "Scenarios sheet — row 1 headers (A–H)",
          headers: ["Col", "Header"],
          rows: [
            ["A", "ID"],
            ["B", "Asset/Function"],
            ["C", "Threat"],
            ["D", "Vulnerability/Exposure"],
            ["E", "OT Effect"],
            ["F", "Primary Consequence Dimension"],
            ["G", "Consequence Description"],
            ["H", "Confidence (H/M/L)"],
          ],
        },
        {
          caption: "Scoring sheet — row 1 headers",
          headers: ["Col", "Header"],
          rows: [
            ["A", "ID"],
            ["B", "Inherent L"],
            ["C", "Inherent C"],
            ["D", "Inherent Score"],
            ["E", "Inherent Band"],
            ["F", "Key Controls Present"],
            ["G", "Inherent Rationale"],
            ["H", "Controls Credited"],
            ["I", "Residual L"],
            ["J", "Residual C"],
            ["K", "Residual Score"],
            ["L", "Residual Band"],
            ["M", "Residual Rationale"],
            ["N", "Uncertainty/Assumptions"],
          ],
        },
      ],
      callout: {
        tone: "tip",
        text: "Do not put Inherent L / Inherent C on the Scenarios sheet. Chains first; scores only on Scoring.",
      },
    },
    {
      id: "worked-sample",
      title: "Worked SAMPLE scenario (mirror this pattern)",
      paragraphs: [
        "Below is one complete teaching example: Apex remote setpoint abuse. Copy the structure into row S1. Then write two additional scenarios that are different — not copies with one word changed.",
      ],
      tables: [
        {
          caption: "SAMPLE on Scenarios sheet (S1)",
          headers: ["Field", "Value"],
          rows: [
            ["ID", "S1"],
            [
              "Asset/Function",
              "Authorized change control for filler fill-volume setpoints during automatic run",
            ],
            [
              "Threat",
              "Abuse of shared OEM remote-support account by unknown party (or unlogged misuse)",
            ],
            [
              "Vulnerability/Exposure",
              "OEM account shared among technicians; no MFA; remote path often left enabled after maintenance",
            ],
            ["OT Effect", "Unauthorized change to fill setpoints during production"],
            ["Primary Consequence Dimension", "operations/quality"],
            [
              "Consequence Description",
              "Out-of-tolerance fills cause rejects, scrap, and unplanned stops; unusual setpoints can also pressure overfill interlocks even if hardwired trips still work",
            ],
            [
              "Confidence (H/M/L)",
              "M — remote-enable frequency not measured; setpoint impact demonstrated in testing notes",
            ],
          ],
        },
        {
          caption: "SAMPLE inherent / residual scoring for S1 (illustrative — justify your own)",
          headers: ["Field", "Example value"],
          rows: [
            [
              "Inherent L",
              "4 (Likely) — standing remote enable + shared credentials + no MFA make the path often present",
            ],
            [
              "Inherent C",
              "3 (Moderate) — line stops and quality rejects are realistic; hardwired interlocks limit worst safety outcome in this starter story",
            ],
            ["Inherent Score / Band", "12 → High"],
            [
              "Key Controls Present",
              "Hardwired overfill interlocks; operator HMI visibility; (assumed) some changeover procedures — list only, no credit yet",
            ],
            [
              "Inherent Rationale",
              "Remote OEM path with shared, non-MFA credentials is a standing exposure; unauthorized setpoint change has a plausible ops/quality impact within 12 months under Apex assumptions.",
            ],
            [
              "Controls Credited (residual)",
              "Hardwired overfill/door interlocks verified present; weekday-only remote enable if justified; MFA on OEM account only if assumed/implemented — do not invent credit",
            ],
            [
              "Residual example",
              "If MFA + disable-when-idle credited: L=2, C=3 → Score 6 → Medium (your numbers may differ; write why)",
            ],
            [
              "Uncertainty/Assumptions",
              "Remote enable duration unknown; logging of OEM sessions not confirmed; interlocks assumed hardwired and tested",
            ],
          ],
        },
      ],
      callout: {
        tone: "info",
        text: "Semiconductor mirror: swap “fill setpoints” for “recipe/tool parameter,” scrap/yield for rejects. Utilities mirror: SCADA setpoint / switching command. Campus mirror: chiller or HVAC setpoint via weak operator credentials. Same columns.",
      },
    },
    {
      id: "spreadsheet-basics",
      title: "Spreadsheet basics used in this lab",
      bullets: [
        "Freeze panes keeps headers visible while you scroll — do this after creating header rows.",
        "Inherent Score and Residual Score should be formulas (=L*C), not typed numbers, so changes recalculate.",
        "Bands can be typed from the table or looked up with a simple nested IF (guidance in Part 3).",
        "Sort or filter the Scoring sheet by Inherent Score or Residual Score to check ranking.",
      ],
    },
  ],
  prerequisites: [
    "Completed orientation terminology (ICRM-W01-LM02)",
    "Read ICRM-W02-LM01 Sections 3–6 (relationship chain, criteria, inherent vs residual, uncertainty)",
    "Drafted at least two scenario chains from Discussion 02 (Apex starter or equivalent domain example)",
    "Access to MS Excel or Google Sheets at beginner comfort (enter text, basic formulas)",
    "Optional but helpful: skim Activity 01 remote-setpoint case for one worked narrative",
  ],
  requirements: {
    software: [
      "MS Excel or Google Sheets",
      "Optional: Python 3 + Jupyter/Colab (for ranking script only)",
      "PDF/export capability for submission",
    ],
    equipment: ["PC or laptop"],
    environment: [
      "Online session or self-paced lab window with Teams available for questions",
    ],
    files: [
      "Create a new workbook named ICRM-W02-LAB01-<YourName>.xlsx (or Google Sheets with the same title)",
    ],
  },
  preparation: [
    "Open a blank workbook in Excel or Google Sheets.",
    "Create four sheets named exactly: Cover, Scenarios, Scoring, Notes.",
    "Have your Discussion 02 capture chains ready beside you (or open the worked SAMPLE in this lab as S1 and draft two more).",
    "Write the case name on Cover (Apex Pack Line or an adapted setting) before scoring anything.",
    "Skim the L 1–5 and C 1–5 plain definitions once so scoring later is faster.",
  ],
  procedure: [
    {
      part: "Part 1 — Cover sheet and criteria declaration",
      steps: [
        {
          number: 1,
          title: "Create the Cover sheet from the field list",
          what: "Record course metadata and the criteria you will use so a reader can interpret every score without opening other course documents.",
          how: "On Cover, enter every item from the Sample Cover sheet field list in Background (Student name through Appetite note). Put labels in column A and answers in column B. Paste the full L1–L5 and C1–C5 plain definitions (not just the words Rare/Severe). Include the band table and Score = L × C.",
          why: "Without declared criteria, L×C numbers are meaningless across readers and graders.",
          expect: "A classmate can open only your Cover sheet and explain what L=4 and C=3 mean in your model.",
        },
        {
          number: 2,
          title: "State assumptions that apply to all scenarios",
          what: "List global assumptions so scores stay comparable across S1–S3.",
          how: "Under Global Assumptions on Cover, add at least three bullets. Apex starter examples: (1) OEM remote access is often enabled on weekdays after maintenance; (2) OEM account is shared and has no MFA; (3) hardwired overfill/door interlocks remain in place and functional; (4) operators notice unusual fill behavior within one shift. If you mapped domains, rewrite the same idea with your nouns.",
          why: "Shared assumptions keep scenario scores comparable and make residual credit honest.",
          expect: "At least three global assumptions are visible on Cover.",
        },
        {
          number: 3,
          title: "Record domain mapping on Cover",
          what: "State whether you use Apex or an alternate domain so graders know which nouns to expect.",
          how: "Fill Case name and Domain note. If alternate domain: one sentence mapping (e.g., “Semiconductor tool recipe parameter via vendor remote ≈ Apex filler setpoint via OEM remote”).",
          why: "Prevents false “wrong industry” feedback when the chain structure is correct.",
          expect: "Cover clearly shows Apex or named alternate domain.",
        },
      ],
    },
    {
      part: "Part 2 — Scenario register (no scores yet)",
      steps: [
        {
          number: 1,
          title: "Build the Scenarios table header",
          what: "Create columns that force a complete chain before scoring.",
          how: "On Scenarios, row 1, enter exactly these headers in order (A–H): ID | Asset/Function | Threat | Vulnerability/Exposure | OT Effect | Primary Consequence Dimension | Consequence Description | Confidence (H/M/L). Widen columns so text is readable. Do not add Likelihood or Consequence columns here.",
          why: "This matches the Topic 1 relationship model and prevents score-first behavior.",
          expect: "Header row matches the Exact column headers list in Background.",
        },
        {
          number: 2,
          title: "Freeze the header row",
          what: "Keep column names visible while you scroll through scenario text.",
          how: "Excel: select cell A2 → View → Freeze Panes → Freeze Panes. Google Sheets: select row 2 → View → Freeze → 1 row. Confirm that when you scroll down, row 1 stays visible.",
          why: "Long consequence text is easier to edit when headers do not disappear.",
          expect: "Header row remains visible while scrolling the Scenarios sheet.",
        },
        {
          number: 3,
          title: "Enter the worked SAMPLE as S1 (or domain-mapped twin)",
          what: "Place one complete chain in the register using the SAMPLE as a model.",
          how: "Copy the Worked SAMPLE scenario fields from Background into row 2 (ID = S1). If you use another domain, keep the same field roles and swap nouns (recipe/setpoint/SCADA/HVAC). Leave all score fields blank — they do not exist on this sheet.",
          why: "Mirroring a complete row teaches the expected depth before you invent new scenarios.",
          expect: "S1 has every chain field filled; no empty critical cells.",
          warning: "Do not enter Likelihood or Consequence on this sheet yet.",
        },
        {
          number: 4,
          title: "Enter two more distinct scenarios (S2–S3)",
          what: "Document two additional industrial cyber scenarios for the same case/domain.",
          how: "Add rows S2 and S3. Requirements: (a) at least one scenario involving remote/vendor access (S1 already counts if you kept the SAMPLE); (b) at least one involving HMI or engineering-station path; (c) different OT effects or consequence pathways — not three copies of the same story. Fill every column. Set Confidence to H, M, or L and be ready to explain why.",
          why: "Variety trains judgment across different consequence pathways.",
          expect: "Three complete chains (S1–S3) with no empty critical fields and no scores on this sheet.",
          warning: "If a cell feels hard to fill, that is the learning — vague “PLC is risky” rows will be rejected in verification.",
        },
      ],
    },
    {
      part: "Part 3 — Inherent scoring",
      steps: [
        {
          number: 1,
          title: "Create the Scoring sheet headers",
          what: "Prepare columns for inherent and residual views side by side.",
          how: "On Scoring, row 1, enter exactly these headers in order: ID | Inherent L | Inherent C | Inherent Score | Inherent Band | Key Controls Present | Inherent Rationale | Controls Credited | Residual L | Residual C | Residual Score | Residual Band | Residual Rationale | Uncertainty/Assumptions. Freeze the header row (same method as Part 2).",
          why: "One scoring table keeps inherent and residual comparable per scenario ID.",
          expect: "Header row matches Background; panes frozen.",
        },
        {
          number: 2,
          title: "Link IDs and enter inherent L and C",
          what: "Score inherent risk using Cover criteria — before giving controls credit.",
          how: "For each scenario, set ID to S1, S2, S3 (must match Scenarios). Enter Inherent L and Inherent C as integers 1–5 using the plain definitions on Cover. In Key Controls Present, list controls that exist but do not reduce the score yet (or assume critical cyber controls fail). For S1 you may start from the SAMPLE inherent scores and adjust with a one-line note if your assumptions differ.",
          why: "Inherent view reveals exposure if controls fail or are bypassed.",
          expect: "All three rows have Inherent L and Inherent C filled with integers 1–5.",
        },
        {
          number: 3,
          title: "Add the Inherent Score formula",
          what: "Compute score as L × C so updates recalculate automatically.",
          how: "If Inherent L is column B and Inherent C is column C, in Inherent Score (column D) for row 2 enter: =B2*C2. Copy/fill the formula down for S2 and S3. Do not type the product by hand. Confirm S1 SAMPLE: 4×3=12 if you kept those values.",
          why: "Formulas prevent arithmetic slips and keep the model maintainable.",
          expect: "Inherent Score cells contain formulas; values equal L×C.",
        },
        {
          number: 4,
          title: "Assign Inherent Band (lookup guidance)",
          what: "Translate each score into Low / Medium / High / Critical using the Cover band table.",
          how: "Manual method (always acceptable): look up the score on Cover and type the band. Optional formula (Excel/Sheets), if score is in D2: =IF(D2<=4,\"Low\",IF(D2<=9,\"Medium\",IF(D2<=15,\"High\",\"Critical\"))). Copy down. Sanity check: 12 → High; 6 → Medium; 20 → Critical.",
          why: "Bands are the language managers often see; they must match the declared table.",
          expect: "Every scenario has an Inherent Band consistent with its score.",
        },
        {
          number: 5,
          title: "Write inherent rationales and sanity-check ranking",
          what: "Justify each inherent score in 2–4 sentences, then check that ranking matches judgment.",
          how: "Fill Inherent Rationale for each row (cite L and C definitions briefly). Sort or visually rank by Inherent Score descending. Confirm the top scenario’s rationale truly justifies being highest. If not, adjust L/C and note the change on Notes.",
          why: "Ranking without rationale is not reusable or reviewable.",
          expect: "All three scenarios have inherent L, C, score, band, and rationale; you can explain aloud why #1 outranks #2.",
        },
      ],
    },
    {
      part: "Part 4 — Residual scoring and uncertainty",
      steps: [
        {
          number: 1,
          title: "Credit only justified controls",
          what: "List controls that reduce residual risk — and only those you can briefly justify.",
          how: "In Controls Credited, name specific controls (e.g., MFA on OEM account; remote disable-when-idle; hardwired interlocks tested quarterly). Do not credit “security awareness” or “firewall exists” unless you explain how it changes this scenario’s L or C. Prefer fewer honest credits over a long wish list.",
          why: "Treatment conversations need residual risk, not optimistic fiction.",
          expect: "Controls Credited is non-empty for each row or you explicitly write “none credited.”",
        },
        {
          number: 2,
          title: "Enter residual L, C, score formula, and band",
          what: "Score residual risk after crediting realistic controls.",
          how: "Enter Residual L and Residual C (1–5). Residual Score formula (if Residual L is column I and Residual C is column J): =I2*J2, fill down. Assign Residual Band with the same band table/IF pattern as inherent. Residual scores should be ≤ inherent for each scenario, or explain any exception on Notes (rare).",
          why: "Side-by-side inherent vs residual shows what treatment is claiming to buy.",
          expect: "All three scenarios have residual L, C, score, and band.",
        },
        {
          number: 3,
          title: "Write residual rationale and uncertainty",
          what: "Explain what changed from inherent to residual, and what you still do not know.",
          how: "Residual Rationale: 2–4 sentences on which credited control moved L and/or C and why. Uncertainty/Assumptions: scenario-specific unknowns (logging gaps, untested interlocks, unknown remote-enable hours). Set or revisit Confidence on Scenarios if new doubt appears.",
          why: "Uncertainty notes are part of the model, not a confession of failure.",
          expect: "Each row has Residual Rationale and Uncertainty/Assumptions filled.",
        },
        {
          number: 4,
          title: "Record decision note for top residual risk",
          what: "For the highest residual scenario, state Accept / Treat / Investigate under the appetite note on Cover.",
          how: "On Notes sheet write: (1) Top residual ID and score/band; (2) Decision: Accept / Treat / Investigate; (3) one sentence why; (4) if Treat/Investigate, one example next action (e.g., enforce MFA on OEM account; measure remote-enable duration). Default teaching appetite: Critical unacceptable; High needs treatment plan.",
          why: "Connects scoring to management language used in later modules.",
          expect: "A clear Accept/Treat/Investigate call for the top residual risk on Notes.",
        },
      ],
    },
    {
      part: "Part 5 — Optional Python ranking check",
      steps: [
        {
          number: 1,
          title: "Optional reproducibility check (CSV column names)",
          what: "If you use Python, recreate the ranking from exported CSV to confirm spreadsheet sort order.",
          how: "Export the Scoring sheet to CSV (File → Download / Export → CSV). Prefer a clean export with one header row. Rename or save as scoring.csv. Important: pandas column names must match your header row after export. Either (A) rename Excel headers to snake_case before export: id, inherent_l, inherent_c, inherent_score, inherent_band, … or (B) keep Excel headers and reference them exactly in code (including spaces), e.g. df['Inherent Score']. Recommended teaching names for a clean script: id, inherent_l, inherent_c, inherent_score, residual_l, residual_c, residual_score.",
          why: "Builds the habit of reproducible analysis used in later quantitative weeks.",
          expect: "Same top-three order as Excel/Sheets — or a documented discrepancy on Notes.",
          commands: [
            "# Option A — if CSV headers were renamed to snake_case:",
            "import pandas as pd",
            "df = pd.read_csv('scoring.csv')",
            "print(df.sort_values('inherent_score', ascending=False)[['id', 'inherent_score']].head(3))",
            "# Option B — if you kept Excel headers with spaces:",
            "# print(df.sort_values('Inherent Score', ascending=False)[['ID', 'Inherent Score']].head(3))",
          ],
          warning:
            "This part is optional. Completing Cover + Scenarios + Scoring + Notes is enough for full lab credit unless your instructor requires the Python check.",
        },
      ],
    },
  ],
  verification: [
    "Cover sheet includes full L1–L5 and C1–C5 definitions, band table, time horizon, domain note, and ≥3 global assumptions",
    "Scenarios sheet uses the exact headers and has three complete chains with no Likelihood/Consequence columns",
    "Header rows on Scenarios and Scoring are frozen",
    "Scoring sheet has inherent and residual L/C/score/band for all three; scores use =L*C formulas",
    "Each score has a short written rationale; uncertainty noted per scenario",
    "Top residual scenario has an Accept/Treat/Investigate note on Notes",
    "If Python used: CSV columns documented and top-three order matches (or discrepancy explained)",
  ],
  expectedResults: [
    "A workbook that another engineer can interpret without oral explanation",
    "At least one High or Critical inherent scenario (typical for teaching cases with remote exposure)",
    "Visible reduction or justified non-reduction from inherent to residual",
    "One SAMPLE-quality chain (S1) plus two distinct additional scenarios",
  ],
  troubleshooting: [
    {
      symptom: "All scores look the same",
      cause: "Scenarios are not distinct or consequence dimensions are vague",
      fix: "Rewrite consequence descriptions with operational specificity (what stops, scrap, injury path); rescore L/C using Cover definitions",
    },
    {
      symptom: "Residual risk higher than inherent",
      cause: "Inconsistent criteria, swapped columns, or formula pointing at the wrong cells",
      fix: "Recheck Residual Score = Residual L × Residual C; confirm you did not paste inherent values into residual by mistake; explain any true exception on Notes",
    },
    {
      symptom: "Cannot decide between L=3 and L=4 (or C=3 vs C=4)",
      cause: "Normal uncertainty — definitions overlap at the edges",
      fix: "Pick one, set Confidence=L or M on Scenarios, and note on Uncertainty what evidence would resolve it (e.g., remote-enable hours, incident history)",
    },
    {
      symptom: "Freeze Panes / Freeze greyed out or nothing freezes",
      cause: "Wrong cell/row selected, or you are editing a cell",
      fix: "Press Esc to leave edit mode; select A2 (Excel) or row 2 (Sheets); apply Freeze again; confirm by scrolling",
    },
    {
      symptom: "Inherent Score shows as text or wrong product",
      cause: "Typed number instead of formula, or L/C stored as text",
      fix: "Re-enter =B2*C2 (adjust columns); ensure L and C are numbers 1–5 with no spaces; re-fill down",
    },
    {
      symptom: "Band does not match score (e.g., 12 labeled Medium)",
      cause: "Misread band table or broken IF formula thresholds",
      fix: "Recheck Cover bands: 1–4 Low, 5–9 Medium, 10–15 High, 16–25 Critical; correct the cell or IF ladder",
    },
    {
      symptom: "Python KeyError on column name",
      cause: "CSV headers do not match the names in your script (spaces, capitalization, or renamed columns)",
      fix: "Run print(df.columns.tolist()) and use those exact strings, or rename headers to snake_case (id, inherent_score, …) before export",
    },
    {
      symptom: "Not sure if Apex is required",
      cause: "Misread domain-mapping guidance",
      fix: "You may adapt Apex to another setting if you keep the same columns and state the case name on Cover",
    },
  ],
  discussion: [
    "Which field in the chain was hardest to fill, and why?",
    "Where did IT-centric thinking tempt you to understate operational consequence?",
    "What single control most changed residual risk in your model — and is that control verified or assumed?",
    "If you mapped away from Apex, which noun swap was hardest (setpoint → recipe/SCADA/HVAC), and did the L×C logic stay the same?",
  ],
  submission: [
    "Step 1 — Save/export the workbook as ICRM-W02-LAB01-<YourName>.xlsx (or share a Google Sheets link).",
    "Step 2 — Confirm share settings: instructor (and grader if separate) can view; link is not “request access” only unless your course requires it.",
    "Step 3 — Self-check against Verification: Cover definitions, three chains, inherent+residual scores/bands/rationales, Notes decision.",
    "Step 4 — Export a PDF of Cover + Scoring (and Notes if short) when an onsite hard-copy packet is required.",
    "Step 5 — Upload/share per Teams instructions before the deadline.",
    "Step 6 — Prepare a 3-minute oral brief: top inherent scenario and top residual scenario (IDs, scores, one-sentence why, one treatment idea).",
    "Optional Step 7 — If you completed Part 5, attach scoring.csv or paste the Python top-three output on Notes.",
  ],
  checkpointQuestions: [
    "Did you score any scenario before completing its relationship chain? If yes, fix it.",
    "Is your primary consequence dimension stated for each scenario?",
    "Can a classmate reproduce your top ranking using only your Cover criteria?",
    "Do Inherent Score and Residual Score cells use formulas (=L*C), not hand-typed products?",
    "Did you credit only controls you can justify — or did a wish list sneak into residual?",
  ],
};
