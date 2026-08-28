import type { DocumentContent } from "../types";

/** ICRM-W01-D01 — Orientation discussion (topic-focused) */
export const ICRM_W01_D01: DocumentContent = {
  meta: {
    id: "ICRM-W01-D01",
    title: "Teacher notes — Industrial vs office cyber risk (optional)",
    type: "resource",
    weekId: "W01",
    unitId: "U00",
    discussionId: "D01",
    audience: "teacher",
    status: "revised",
    learningOutcomes: ["CLO-01"],
    dependencies: ["ICRM-W01-PPT01", "ICRM-W01-LM02"],
    route: "/teacher/materials/ICRM-W01-D01",
    revision: 5,
    revisedAt: "2026-08-28",
    summary:
      "Teacher-only optional notes. Student discussion is the slide deck (ICRM-W01-PPT01). Administer worksheets outside the student site.",
    estimatedMinutes: 35,
  },
  subtitle: "Teacher-only · optional facilitation notes",
  sections: [
    {
      id: "topic",
      title: "1. The topic in one idea",
      paragraphs: [
        "Industrial cyber risk is cyber risk that can change a physical or operational outcome — safety, uptime, quality, environment, or service — not only office confidentiality or email availability.",
        "The same starting technique (stolen password, phishing, ransomware) can be an office story or an industrial story. The difference is where the path lands and what breaks in the real world.",
      ],
      callout: {
        tone: "info",
        text: "If an explanation stops at “data leaked,” ask the next question: what could happen to a process, product, machine, building, or public service?",
      },
    },
    {
      id: "distinction",
      title: "2. Office IT path vs industrial path",
      paragraphs: [
        "Compare the two pathways using the same initial technique when you can. That makes the distinction concrete.",
      ],
      bullets: [
        "Office / IT path — primarily affects information, identity, or enterprise services (email, files, business systems). Typical harm: data loss, fraud, office downtime.",
        "Industrial / OT path — a cyber event can disturb monitoring or control of physical equipment or processes. Typical harm: wrong setpoint, scrap, stoppage, unsafe state, missed utility or building service.",
        "OT (operational technology) — systems that help monitor or control physical equipment and processes (as opposed to ordinary office IT).",
      ],
      subsections: [
        {
          id: "contrast-example",
          title: "2.1 Same technique, two stories",
          bullets: [
            "Office story: stolen password → mailbox or file share → confidentiality or business disruption.",
            "Industrial story: stolen vendor remote password → machine setpoint or recipe change → off-spec product, scrap, stoppage, or unsafe condition.",
            "Campus / facilities story: weak password on a building controller screen → wrong HVAC schedule or loss of view → heat event, service disruption.",
          ],
        },
      ],
    },
    {
      id: "building-blocks",
      title: "3. Words that keep the story clear",
      paragraphs: [
        "Use these ideas as fields in a short chain. Vague device names (“the PLC,” “the network”) are not enough — name the function and the real-world effect.",
      ],
      bullets: [
        "Asset / function — what must keep working for safe or successful operation (e.g., fill-volume control, recipe integrity, chiller temperature control).",
        "Threat — who or what could cause harm (abuse of an account, malware, accidental misconfiguration).",
        "Weakness / exposure — what makes misuse easier (shared password, standing remote access, USB updates, weak building-network login).",
        "Operational effect — how cyber becomes physical or process impact: loss of view, loss of control, unauthorized change, or denial of control.",
        "Consequence — operational stoppage, unsafe state, environmental release, quality escape, financial loss, or missed service (write a sentence, not one word).",
        "Stakeholder — who must understand and act (operations, maintenance, safety, IT/OT security, management, vendor).",
      ],
    },
    {
      id: "chain-pattern",
      title: "4. The five-part chain (pattern)",
      paragraphs: [
        "Tell every example in this order so classmates can follow without extra oral explanation:",
      ],
      bullets: [
        "1. Asset / critical function",
        "2. Cyber-related weakness or exposure",
        "3. Possible cyber event (plain language)",
        "4. Operational effect (loss of view / control / unauthorized change / denial)",
        "5. Consequence (sentence) + how this differs from a typical office IT incident",
      ],
      callout: {
        tone: "tip",
        text: "Add who should hear it first (operator, facilities, quality, manager, IT) and why — industrial risk is multi-audience by nature.",
      },
    },
    {
      id: "worked-chains",
      title: "5. Worked chains (multi-domain)",
      paragraphs: [
        "These are complete teaching examples. You can reuse the same field order with different nouns.",
      ],
      bullets: [
        "Water utility — Function: remote pump start/stop · Exposure: shared vendor VPN account · Event: unauthorized start/stop · Effect: unauthorized change · Consequence: overflow risk or service interruption · Differs from IT: physical water system, not only a server.",
        "Packaging — Function: fill-volume control · Exposure: standing vendor remote access without multi-factor login · Event: unauthorized setpoint change · Effect: unauthorized change · Consequence: out-of-spec fills, rejects, stops · Differs from IT: product and line behavior change.",
        "Semiconductor (illustrative) — Function: tool recipe / critical parameter integrity · Exposure: shared vendor remote account · Event: unauthorized parameter change · Effect: unauthorized change · Consequence: scrap or lost lot · Differs from IT: wafer/tool outcome, not only file theft.",
        "Campus facilities — Function: chiller / HVAC control · Exposure: weak password on building network · Event: loss of view or wrong schedule · Effect: loss of view/control · Consequence: heat event and disruption · Differs from IT: building climate and occupancy impact.",
        "IT-only contrast — Same stolen password used only for email: confidentiality issue without process impact. Use this to sharpen the industrial distinction.",
      ],
    },
    {
      id: "practice",
      title: "6. Practice capture (your example)",
      paragraphs: [
        "Write one chain using the five fields above. Use a process you can describe — still name physical or operational outcomes.",
      ],
      bullets: [
        "Asset / critical function: ___",
        "Weakness / exposure: ___",
        "Possible cyber event: ___",
        "Operational effect: ___",
        "Consequence (sentence): ___",
        "How this differs from office IT (1–2 sentences): ___",
        "Primary stakeholder to inform first + why: ___",
      ],
      callout: {
        tone: "warning",
        text: "Avoid exotic “movie plot” attacks. Prefer plausible paths: remote change, shared credentials, USB/engineering laptop, accidental misconfiguration.",
      },
    },
    {
      id: "mistakes",
      title: "7. Common mistakes on this topic",
      bullets: [
        "Naming a device without a function (“the PLC is risky”).",
        "Stopping at confidentiality when the real issue is process, quality, safety, or service impact.",
        "One-word consequences (“downtime”) with no operational sentence.",
        "Any concrete process example counts — specificity matters more than job title.",
      ],
    },
    {
      id: "takeaway",
      title: "8. Takeaway",
      paragraphs: [
        "Industrial cybersecurity risk management starts when a cyber event can change physical or operational outcomes. Later weeks turn these stories into scored scenario chains — this topic is the framing that makes those scores meaningful.",
      ],
    },
  ],
};
