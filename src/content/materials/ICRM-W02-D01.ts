import type { DocumentContent } from "../types";

/** ICRM-W02-D01 — Foundations discussion (topic-focused) */
export const ICRM_W02_D01: DocumentContent = {
  meta: {
    id: "ICRM-W02-D01",
    title: "Teacher notes — Risk building blocks (optional)",
    type: "resource",
    weekId: "W02",
    unitId: "U01",
    discussionId: "D01",
    audience: "teacher",
    status: "revised",
    learningOutcomes: ["CLO-01", "CLO-02", "ILO-T1-02", "ILO-T1-03"],
    dependencies: ["ICRM-W02-PPT01", "ICRM-W02-LM01"],
    route: "/teacher/materials/ICRM-W02-D01",
    revision: 5,
    revisedAt: "2026-08-28",
    summary:
      "Teacher-only optional notes. Student discussion is the slide deck (ICRM-W02-PPT01). Lab uses the laboratory manual.",
    estimatedMinutes: 40,
  },
  subtitle: "Teacher-only · optional facilitation notes",
  sections: [
    {
      id: "topic",
      title: "1. The topic in one idea",
      paragraphs: [
        "Industrial cyber risk becomes discussable when you state a relationship chain — not a slogan like “the controller is risky.” Name what is at stake, how harm could start, how cyber becomes operational, and what consequence matters.",
        "Scoring (likelihood × consequence) comes after the chain is specific enough that a classmate can understand it without oral explanation.",
      ],
      callout: {
        tone: "info",
        text: "Chain before score. Incomplete chains produce decorative numbers.",
      },
    },
    {
      id: "case",
      title: "2. Shared starter case — Apex Pack Line",
      paragraphs: [
        "Apex is a packaging-line starter so the class can practice the same fields. Adapt the nouns if your setting differs.",
        "Apex Beverages runs a mid-size packaging hall with one primary filler line on two shifts. Product quality depends on stable fill volume and correct interlock behavior. Unplanned stops create scrap, rework, and late shipments.",
        "The line depends on utilities, an engineering workstation, a historian used by quality, and a link toward corporate IT. The filler vendor provides remote support and sometimes leaves that path enabled “just in case.”",
      ],
      subsections: [
        {
          id: "case-assets",
          title: "2.1 Elements on the line (map these roles elsewhere)",
          bullets: [
            "Filler PLC (programmable controller) — fill sequence, speed limits, safety/quality interlocks.",
            "Operator HMI (operator screen) — visualization and setpoint entry during changeovers.",
            "Engineering workstation — logic changes, backups, troubleshooting by maintenance/vendor.",
            "Plant historian — stores fill volume, rejects, stops for quality and improvement.",
            "Plant network segment — connects HMI, PLC, historian; routed link toward corporate IT.",
            "Vendor remote support path — often shared credentials; may stay enabled outside maintenance.",
            "Hardwired overfill / door interlocks — physical safety layers that may still trip if setpoints are abused.",
          ],
        },
        {
          id: "case-facts",
          title: "2.2 Facts you may treat as true for analysis",
          bullets: [
            "Vendor account is shared among technicians and has no multi-factor login.",
            "Remote path has been left enabled outside active maintenance windows.",
            "Historian and HMI are reachable from the same plant segment as the engineering station.",
            "Office PCs are patched more readily than the engineering workstation (“because production”).",
            "Hardwired interlocks remain in place and have worked in past mechanical faults.",
          ],
          callout: {
            tone: "warning",
            text: "Prefer plausible industrial paths: remote change, engineering-station compromise, credential reuse, accidental misconfiguration — not exotic nation-state plots.",
          },
        },
      ],
    },
    {
      id: "blocks",
      title: "3. Risk building blocks (definitions)",
      paragraphs: [
        "Keep these distinctions sharp. If you mix them, the chain collapses into slogans.",
      ],
      bullets: [
        "Asset / critical function — what must keep working (e.g., “maintain fill within tolerance,” not merely “PLC”).",
        "Threat — who/what acts (malware, insider mistake, external abuse of vendor account, bad update).",
        "Vulnerability / exposure — weakness or reachability (shared password, flat network segment, standing remote access, unpatched operator screen).",
        "Operational (OT) effect — how cyber becomes operational: loss of view, loss of control, denial of control, unauthorized change.",
        "Consequence — ops, safety, environment, finance, compliance/reputation (choose a primary; note secondaries). Write a sentence.",
        "IT-only framing trap — stopping at “account compromised” or “data stolen” without process impact.",
      ],
    },
    {
      id: "chain",
      title: "4. The relationship chain (required field order)",
      bullets: [
        "Asset / critical function (specific)",
        "Threat action",
        "Vulnerability / exposure (link to a case fact when using Apex)",
        "Operational effect (one primary)",
        "Primary consequence dimension + description (1–2 sentences)",
        "Optional: IT framing (one sentence) vs operations framing (one sentence)",
        "Optional: confidence (H/M/L) + open question before scoring",
      ],
      callout: {
        tone: "tip",
        text: "Strong statement names the pathway into the process. Weak statement only names a technology brand.",
      },
    },
    {
      id: "it-vs-industrial",
      title: "5. IT voice vs operations voice (same scenario)",
      paragraphs: [
        "An IT analyst and an operations supervisor often describe the same event differently. Both views matter; industrial cyber risk requires the consequence pathway into operations.",
      ],
      bullets: [
        "IT voice often emphasizes: compromised account, malware, network segment, ticket title, identity alerts.",
        "Operations voice often emphasizes: reject rate, unexplained fill spikes, stoppage, alarms, scrap, safety trips.",
        "If only IT framing is used, process impact may be missed. If only operations framing is used, exposure conditions may be missed.",
      ],
    },
    {
      id: "seeds",
      title: "6. Worked scenario seeds",
      subsections: [
        {
          id: "seed-1",
          title: "6.1 Standing vendor remote access (packaging)",
          bullets: [
            "Asset/function: Authorized change control for filler setpoints during production.",
            "Threat: External abuse of shared vendor remote account.",
            "Exposure: No multi-factor login; remote path left enabled outside maintenance.",
            "OT effect: Unauthorized change to fill setpoints.",
            "Consequence (ops/quality): Volume out of tolerance → rejects, scrap, unplanned stops; pressure on interlocks.",
            "IT voice: “Compromised vendor account on jump path.” · Ops voice: “Line producing bad fills / stopping.”",
          ],
        },
        {
          id: "seed-1b",
          title: "6.2 Same pattern — process tool recipe / parameter",
          bullets: [
            "Asset/function: Integrity of an approved tool recipe / critical run parameter.",
            "Threat: Abuse of shared vendor remote-support account.",
            "Exposure: Remote path left enabled; shared credentials; limited logging.",
            "OT effect: Unauthorized parameter or recipe change.",
            "Consequence: Scrap, rework, or lost lot — same fields as 6.1, different workplace nouns.",
          ],
        },
        {
          id: "seed-2",
          title: "6.3 Engineering workstation as pivot",
          bullets: [
            "Asset/function: Integrity of controller logic and interlock configuration.",
            "Threat: Malware or malicious project download from a compromised engineering laptop.",
            "Exposure: Deferred patching; USB/project files; same segment reachability to the controller.",
            "OT effect: Unauthorized change or loss of control after download.",
            "Consequence: Unexpected process behavior; longer troubleshooting; more reliance on hardwired layers.",
          ],
        },
        {
          id: "seed-3",
          title: "6.4 Historian / operator-screen loss of view",
          bullets: [
            "Asset/function: Operator and quality visibility of fill and reject trends.",
            "Threat: Ransomware or availability attack on HMI/historian hosts.",
            "Exposure: Shared plant segment; weak backups; flat trust.",
            "OT effect: Loss of view (partially blind operation; quality loses evidence).",
            "Consequence: Slower response to quality drift; delayed release; longer recovery.",
          ],
        },
      ],
    },
    {
      id: "filled-row",
      title: "7. Filled capture example (illustrative)",
      paragraphs: [
        "S1 | Function: keep fill setpoints within approved band during auto run | Threat: abuse of shared vendor remote account | Exposure: no multi-factor login + standing remote enable | OT effect: unauthorized change | Primary: operations/quality — out-of-tolerance fills causing rejects and stops | IT frame: vendor account compromise on jump path | Ops frame: unexplained fill spikes and scrap | Confidence: M — remote enable frequency not measured | Open question: is remote access logged?",
      ],
    },
    {
      id: "practice",
      title: "8. Practice — write two chains",
      paragraphs: [
        "Complete at least two scenario rows (Apex or your mapped domain). Leave no critical field blank. Do not assign likelihood or consequence scores yet — that belongs in the laboratory model after criteria are declared.",
      ],
      bullets: [
        "Row fields: ID · Asset/function · Threat · Vulnerability/exposure · OT effect · Primary consequence dimension · Consequence description · IT vs ops framing · Confidence · Open question",
        "Include at least one remote/vendor-access related scenario and one involving an operator screen or engineering workstation path.",
      ],
    },
    {
      id: "mistakes",
      title: "9. Common mistakes on this topic",
      bullets: [
        "Naming a device without a function (“PLC risk is high”).",
        "Threat without exposure, or exposure without a threat action.",
        "Stopping at confidentiality when the issue is process impact.",
        "Assuming hardwired interlocks make cyber risk “zero” — they change residual risk later; they do not erase the scenario.",
        "Inventing controls that are not in the case facts, then treating them as proven.",
      ],
    },
    {
      id: "takeaway",
      title: "10. Takeaway",
      paragraphs: [
        "When the chain is explicit, risk can be scored with a clear method. Laboratory work will declare criteria, then score inherent and residual risk for the scenarios captured here — Apex starter or your mapped domain, same field structure.",
      ],
    },
  ],
};
