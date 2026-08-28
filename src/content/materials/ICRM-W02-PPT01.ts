import type { PresentationContent } from "../types";

/** ICRM-W02-PPT01 — Topic 1 Foundations presentation */
export const ICRM_W02_PPT01: PresentationContent = {
  meta: {
    id: "ICRM-W02-PPT01",
    title: "Foundations of Industrial Cybersecurity Risk Management",
    type: "discussion",
    weekId: "W02",
    unitId: "U01",
    audience: "student",
    status: "revised",
    learningOutcomes: [
      "CLO-01",
      "CLO-02",
      "ILO-T1-01",
      "ILO-T1-02",
      "ILO-T1-03",
      "ILO-T1-04",
    ],
    dependencies: ["ICRM-W01-LM02"],
    route: "/materials/ICRM-W02-PPT01",
    revision: 10,
    revisedAt: "2026-08-28",
    summary:
      "Discussion slides: foundations, IT vs industrial framing, typical attack types with contrasts and handling, building-block chains, criteria, Apex case.",
    estimatedMinutes: 70,
  },
  slides: [
    {
      id: "title",
      title: "Foundations of Industrial Cybersecurity Risk Management",
      layout: "title",
      eyebrow: "PSM-IA602 · Topic 1",
      body: [
        "Industrial cyber risk concepts, office vs physical-process framing, relationship chains, and introductory criteria.",
        "Instructor: Engr. Nash Uriel A. Tapayan · First Semester 2026–2027",
      ],
    },
    {
      id: "outcomes",
      title: "What you will be able to do",
      layout: "content",
      eyebrow: "Topic 1 outcomes",
      bullets: [
        "Explain what industrial cyber risk management covers and why it matters",
        "Distinguish industrial cyber risk from ordinary office IT security risk",
        "Connect assets, threats, weaknesses, exposures, and consequences in one story",
        "Apply basic risk ideas and criteria to industrial scenarios",
      ],
    },
    {
      id: "what-is",
      title: "What is industrial cybersecurity risk management?",
      layout: "content",
      eyebrow: "Definition in practice",
      body: [
        "A systematic way to identify, assess, analyze, quantify, treat, monitor, communicate, and respond to cyber risks that can affect industrial operations, safety, reliability, continuity, and business performance.",
      ],
      bullets: [
        "Scope includes plant systems (OT — operational technology) and effects that reach the physical process — not only office IT",
        "Decisions need clear scenarios, criteria, and assumptions so others can follow your reasoning",
        "Assumptions and uncertainty are part of the work, not an afterthought",
      ],
    },
    {
      id: "characteristics",
      title: "Characteristics that shape the work",
      layout: "two-column",
      eyebrow: "Industrial reality",
      columns: [
        {
          heading: "Operational constraints",
          items: [
            "Uptime and continuous processes",
            "Safety and environmental limits",
            "Older equipment and long asset life",
            "Vendor remote access and third parties",
          ],
        },
        {
          heading: "Risk implications",
          items: [
            "Updates may require planned outages",
            "Keeping the process running can outweigh secrecy of data",
            "Physical consequences matter as much as data loss",
            "Ownership spans IT, plant operations, and safety",
          ],
        },
      ],
    },
    {
      id: "ot-stack",
      title: "Where industrial cyber risk shows up",
      layout: "content",
      eyebrow: "Plant layers (simplified)",
      body: [
        "These are common layers on a line. You do not need every layer every time — name where the scenario bites.",
      ],
      bullets: [
        "Field — sensors, motors, valves, safety devices",
        "Control — programmable controllers (PLC) and related I/O",
        "Supervisory — operator screens (HMI), supervision software, engineering PCs",
        "Operations support — historians (trend/record systems), production/recipe systems",
        "Enterprise edge — remote-access paths, vendor support links, connections to office IT",
      ],
    },
    {
      id: "it-vs-ot",
      title: "Office IT risk vs industrial cyber risk",
      layout: "two-column",
      eyebrow: "Core distinction (from Week 01, deepened)",
      columns: [
        {
          heading: "Office / IT framing",
          items: [
            "CIA triad: confidentiality, integrity, availability",
            "Data, identity, and enterprise services",
            "Typical harm: breach, fraud, office downtime",
            "Success often = restore services and protect data",
          ],
        },
        {
          heading: "Industrial framing",
          items: [
            "Safety · uptime · process integrity",
            "Controllers, operator screens, historians, plant networks",
            "Typical harm: cannot see/control the process, unsafe state, stoppage, release",
            "Success = safe, stable process + a justified risk decision",
          ],
        },
      ],
      callout: "The same cyber technique can produce different risk when it reaches plant systems.",
    },
    {
      id: "attack-types-overview",
      title: "Typical attack types — side by side",
      layout: "two-column",
      eyebrow: "What shows up most often",
      columns: [
        {
          heading: "Office / IT (common)",
          items: [
            "Phishing and stolen passwords",
            "Ransomware and other malware on PCs/servers",
            "Account takeover of email or business apps",
            "Website or database tampering / data theft",
            "Denial of service that blocks office systems",
          ],
        },
        {
          heading: "Industrial (common patterns)",
          items: [
            "Phishing that reaches engineering or vendor access",
            "Malware/ransomware on engineering or operator PCs",
            "Abuse of vendor or remote-support paths",
            "Unauthorized change of setpoints, logic, or recipes",
            "Loss of view or denial of control on the line",
          ],
        },
      ],
      callout: "Many names overlap. The risk story changes when the path can disturb a physical process.",
    },
    {
      id: "attack-phishing",
      title: "Phishing and stolen credentials",
      layout: "two-column",
      eyebrow: "Attack type 1 — similar technique, different path",
      body: [
        "Phishing: tricking someone into giving a password or installing malware (often by fake email or message).",
      ],
      columns: [
        {
          heading: "Office / IT story",
          items: [
            "Target: mailbox, VPN, business app",
            "Similar: social engineering + weak login habits",
            "Contrast: harm centers on data, fraud, or office outage",
            "Example end state: inbox takeover, files stolen, invoice fraud",
          ],
        },
        {
          heading: "Industrial story",
          items: [
            "Target: engineering PC, vendor portal, remote-support account",
            "Similar: same phishing bait can start the path",
            "Contrast: stolen login can reach setpoints or machine interfaces",
            "Example end state: unauthorized change, blind operators, line stop",
          ],
        },
      ],
    },
    {
      id: "handle-phishing",
      title: "How phishing / credential abuse is handled",
      layout: "two-column",
      eyebrow: "Response priorities",
      columns: [
        {
          heading: "Office / IT handling",
          items: [
            "Contain: reset passwords, revoke sessions, block sender",
            "Investigate: what mailboxes or files were touched",
            "Recover: restore email/files; watch for fraud",
            "Prevent: MFA (multi-factor login), awareness, mail filters",
          ],
        },
        {
          heading: "Industrial handling",
          items: [
            "First: is the process safe and stable right now?",
            "Contain: disable remote paths; isolate engineering PC if needed",
            "Investigate: were setpoints, recipes, or logic changed?",
            "Recover: verify process state; restore only with change control",
            "Prevent: unique accounts, MFA on remote paths, time-limited vendor access",
          ],
        },
      ],
      callout: "Do not “just reboot and hope” on a running process — confirm control and quality state first.",
    },
    {
      id: "attack-ransomware",
      title: "Ransomware and malware",
      layout: "two-column",
      eyebrow: "Attack type 2 — lockup vs process impact",
      body: [
        "Ransomware: malware that encrypts or locks systems until a payment is demanded. Other malware may steal data or give remote control without a ransom note.",
      ],
      columns: [
        {
          heading: "Office / IT story",
          items: [
            "Target: file servers, office PCs, backups",
            "Similar: spreads via email, shared drives, weak remote access",
            "Contrast: main pain is data loss and business downtime",
            "Example end state: cannot open documents; helpdesk scramble",
          ],
        },
        {
          heading: "Industrial story",
          items: [
            "Target: engineering workstations, operator screens, historians",
            "Similar: same malware families often start on a Windows PC",
            "Contrast: operators may lose view/control mid-run",
            "Example end state: cannot supervise the line; stop or scrap risk",
          ],
        },
      ],
    },
    {
      id: "handle-ransomware",
      title: "How ransomware / malware is handled",
      layout: "two-column",
      eyebrow: "Response priorities",
      columns: [
        {
          heading: "Office / IT handling",
          items: [
            "Isolate infected hosts from the network",
            "Preserve evidence; avoid paying as default policy",
            "Restore from clean backups; rebuild if needed",
            "Patch, harden remote access, test restores regularly",
          ],
        },
        {
          heading: "Industrial handling",
          items: [
            "Stabilize process: safe state, manual/local operation if trained",
            "Isolate plant-side PCs carefully — avoid unsafe trips",
            "Check whether controllers still run correct logic/setpoints",
            "Restore engineering/operator hosts with validated images",
            "Only reconnect plant networks after integrity checks",
          ],
        },
      ],
      note: "Availability of office files ≠ availability of a safe process. Industrial recovery must include process verification.",
    },
    {
      id: "attack-remote",
      title: "Remote and vendor access abuse",
      layout: "two-column",
      eyebrow: "Attack type 3 — legitimate path, wrong use",
      body: [
        "Remote access: connecting from outside to work on systems. Vendor support paths are common — and often left enabled “just in case.”",
      ],
      columns: [
        {
          heading: "Office / IT story",
          items: [
            "Target: VPN, remote desktop into office PCs",
            "Similar: shared passwords, no MFA, standing access",
            "Contrast: attacker reaches files, email, or business apps",
            "Example end state: data theft or ransomware foothold",
          ],
        },
        {
          heading: "Industrial story",
          items: [
            "Target: OEM remote support into engineering/HMI path",
            "Similar: shared vendor account, standing enable",
            "Contrast: path can change machine parameters live",
            "Example end state: Apex-style setpoint abuse, quality loss, stops",
          ],
        },
      ],
    },
    {
      id: "handle-remote",
      title: "How remote / vendor access abuse is handled",
      layout: "two-column",
      eyebrow: "Response priorities",
      columns: [
        {
          heading: "Office / IT handling",
          items: [
            "Disable compromised VPN/accounts immediately",
            "Force password resets; review login logs",
            "Check what data or systems were accessed",
            "Require MFA; remove unused remote accounts",
          ],
        },
        {
          heading: "Industrial handling",
          items: [
            "Disable the vendor path; confirm who is connected now",
            "Compare current setpoints/logic to last known good",
            "Hold production if integrity is uncertain",
            "Re-enable remote support only for a timed window",
            "Prefer unique vendor IDs, MFA, and monitored jump hosts",
          ],
        },
      ],
      callout: "Temporary remote access that never expires is a standing exposure — treat enable/disable as an operations decision.",
    },
    {
      id: "attack-change",
      title: "Unauthorized change (integrity attack)",
      layout: "two-column",
      eyebrow: "Attack type 4 — something was altered",
      body: [
        "Unauthorized change: someone alters configuration, data, or control settings without proper approval — by malice or by mistake.",
      ],
      columns: [
        {
          heading: "Office / IT story",
          items: [
            "Examples: altered payroll file, defaced website, changed access rights",
            "Similar: integrity of information is broken",
            "Contrast: physical process may be untouched",
            "Success metric: correct data restored; fraud stopped",
          ],
        },
        {
          heading: "Industrial story",
          items: [
            "Examples: wrong setpoint, recipe edit, logic download",
            "Similar: integrity is broken — but of process behavior",
            "Contrast: product, safety, or environment can shift fast",
            "Success metric: process back in approved band; change logged",
          ],
        },
      ],
    },
    {
      id: "handle-change",
      title: "How unauthorized change is handled",
      layout: "two-column",
      eyebrow: "Response priorities",
      columns: [
        {
          heading: "Office / IT handling",
          items: [
            "Revert to known-good data or config backups",
            "Audit who changed what and when",
            "Lock down privileged accounts",
            "Add approvals for sensitive changes",
          ],
        },
        {
          heading: "Industrial handling",
          items: [
            "Put the process in a known safe/quality state",
            "Compare live parameters to approved baselines",
            "Reload validated logic/recipes only under change control",
            "Prove interlocks and critical checks still work",
            "Document the event for operations and management",
          ],
        },
      ],
      note: "Hardwired safety may limit worst harm — it does not mean the cyber change “did not matter.” Quality and uptime still count.",
    },
    {
      id: "attack-availability",
      title: "Denial of service and loss of view",
      layout: "two-column",
      eyebrow: "Attack type 5 — cannot use the system",
      body: [
        "Denial of service (DoS): flooding or disabling a system so legitimate users cannot use it. In plants, “loss of view” means operators cannot see true process status.",
      ],
      columns: [
        {
          heading: "Office / IT story",
          items: [
            "Target: websites, cloud apps, office networks",
            "Similar: overload or crash the service",
            "Contrast: people wait; data may still be intact",
            "Example end state: customers or staff cannot log in",
          ],
        },
        {
          heading: "Industrial story",
          items: [
            "Target: operator screens, historians, plant links",
            "Similar: systems become unavailable",
            "Contrast: running blind raises safety and quality risk",
            "Example end state: cannot supervise fills, alarms, or trends",
          ],
        },
      ],
    },
    {
      id: "handle-availability",
      title: "How denial / loss of view is handled",
      layout: "two-column",
      eyebrow: "Response priorities",
      columns: [
        {
          heading: "Office / IT handling",
          items: [
            "Absorb or filter bad traffic; fail over if designed",
            "Restore service; communicate outage status",
            "Improve capacity and DDoS protections",
          ],
        },
        {
          heading: "Industrial handling",
          items: [
            "Decide: continue, slow, or safe-stop under procedures",
            "Use local/panel indications if trained and available",
            "Restore view/control hosts; verify tag quality",
            "Do not invent setpoints from memory — use approved sources",
            "After recovery: reconcile production and quality records",
          ],
        },
      ],
    },
    {
      id: "handling-principles",
      title: "Handling attacks — shared habits, different first questions",
      layout: "content",
      eyebrow: "Summary for Topic 1",
      bullets: [
        "Shared: contain → investigate → recover → harden (and write down assumptions)",
        "Office IT often asks first: What data or accounts were hit? Can we restore from backup?",
        "Industrial often asks first: Is the process safe? Can we still see and control it? What changed in the plant?",
        "Same technique (phishing, ransomware, remote abuse) can be both an IT incident and an industrial cyber risk — score the industrial path with a full chain",
        "Later topics deepen governance, assessment methods, and treatment design; this week you learn to name the difference",
      ],
      callout: "Chain before score: technique alone is not the risk — path + process effect + consequence is.",
    },
    {
      id: "building-blocks",
      title: "Risk building blocks",
      layout: "content",
      eyebrow: "How we name the parts",
      bullets: [
        "Asset — what must be protected (function, equipment, people, environment, data)",
        "Threat — who or what can cause harm",
        "Vulnerability — weakness that enables harm",
        "Exposure — conditions that make the asset reachable",
        "Scenario — coherent story linking threat → path → effect",
        "Likelihood × Consequence → Risk (under stated assumptions)",
      ],
      note: "Never score “risk” without naming the scenario and assumptions.",
    },
    {
      id: "asset-threat",
      title: "Assets and threats — be specific",
      layout: "two-column",
      eyebrow: "Building blocks in detail",
      columns: [
        {
          heading: "Asset (prefer functions)",
          items: [
            "Critical function first (e.g., maintain fill volume)",
            "Then supporting assets (controller, operator screen, historian)",
            "Include people and safety barriers when relevant",
            "Prefer a named function over vague labels like “the network”",
          ],
        },
        {
          heading: "Threat",
          items: [
            "Actor + action (e.g., outsider, insider, misused vendor access)",
            "Accidents count (wrong download, misconfiguration)",
            "Credibility of access matters more than movie-villain intent",
            "Name the action that changes process state",
          ],
        },
      ],
    },
    {
      id: "vuln-exposure",
      title: "Vulnerability and exposure",
      layout: "two-column",
      eyebrow: "Building blocks in detail",
      columns: [
        {
          heading: "Vulnerability (weakness)",
          items: [
            "Weakness in technology, process, or people",
            "Examples: outdated software, shared passwords, missing change control",
            "Must enable the threat’s action",
          ],
        },
        {
          heading: "Exposure (reachability)",
          items: [
            "How someone can reach the asset (remote link, USB, shared PC)",
            "Time window (e.g., during a vendor support call)",
            "Dependency (e.g., one operator screen for the whole line)",
            "Exposure turns a latent weakness into a live path",
          ],
        },
      ],
    },
    {
      id: "chain",
      title: "The relationship chain",
      layout: "content",
      eyebrow: "How pieces connect",
      body: [
        "A useful analysis always makes the chain explicit:",
      ],
      bullets: [
        "Asset / critical function",
        "Threat action + weakness / exposure",
        "Plant effect (cannot see, cannot control, or unauthorized change)",
        "Operational, safety, environmental, or financial consequence",
        "Risk level relative to agreed criteria",
      ],
      callout: "Missing links in the chain = weak justification.",
    },
    {
      id: "chain-worked",
      title: "Worked mini-chain (pattern — any industry)",
      layout: "content",
      eyebrow: "Worked pattern",
      bullets: [
        "Function: keep a critical process parameter within approved limits",
        "Threat + path: misuse of vendor remote support → unauthorized parameter change",
        "Effect: controller or recipe no longer trusted / unauthorized change",
        "Consequence: scrap, stop, quality escape, or pressure on safety limits",
        "Next: score likelihood and consequence only after this chain is written",
      ],
      note: "Same pattern elsewhere: a critical parameter changed through a weak remote or operator path.",
    },
    {
      id: "effects",
      title: "Name the plant effect before the business impact",
      layout: "content",
      eyebrow: "Effects that reach the physical process",
      bullets: [
        "Loss of view — operators cannot see the true process state",
        "Loss of control — cannot command the process, or commands are ignored",
        "Unauthorized change — setpoints, logic, or recipes altered",
        "Cannot engineer or maintain — tools and access needed for recovery are blocked",
        "Then map to operations, safety, environment, finance, and trust/compliance",
      ],
    },
    {
      id: "consequences",
      title: "Industrial consequences are multi-dimensional",
      layout: "content",
      eyebrow: "Beyond data secrecy",
      bullets: [
        "Operations — throughput, quality, schedule",
        "Safety — people and process safety barriers",
        "Environment — spills, emissions, waste events",
        "Finance — loss, liability, recovery cost",
        "Compliance / reputation — regulatory and customer trust",
      ],
      note: "One scenario can hit several dimensions. Record the primary consequence first, then secondaries.",
    },
    {
      id: "criteria",
      title: "Risk criteria for industrial decisions",
      layout: "two-column",
      eyebrow: "Shared rulers for scoring",
      columns: [
        {
          heading: "What criteria do",
          items: [
            "Define how likelihood and consequence are scaled",
            "Set what “high” means for this organization",
            "Enable comparable prioritization across scenarios",
            "Make disagreements discussable (same ruler)",
          ],
        },
        {
          heading: "Related decision terms",
          items: [
            "Appetite — how much risk leadership is willing to keep for objectives",
            "Tolerance — acceptable variation around targets",
            "Acceptance — explicit “we keep this risk” decision with an owner",
            "Treatment — reduce, avoid, transfer, or accept",
          ],
        },
      ],
    },
    {
      id: "criteria-example",
      title: "Simple criteria pattern (lab this week)",
      layout: "two-column",
      eyebrow: "Example scales — adapt, don’t invent silently",
      columns: [
        {
          heading: "Likelihood (example)",
          items: [
            "1 Rare — not expected in years",
            "2 Unlikely — possible but uncommon",
            "3 Possible — known in similar plants",
            "4 Likely — conditions often present",
            "5 Almost certain — expected soon",
          ],
        },
        {
          heading: "Consequence (example)",
          items: [
            "1 Negligible — no meaningful impact",
            "2 Minor — limited delay / rework",
            "3 Moderate — line stop or quality hit",
            "4 Major — extended stop / serious near miss",
            "5 Severe — injury, release, long outage",
          ],
        },
      ],
      note: "Lab 01: write the chain first; only then apply likelihood × consequence with a short rationale.",
    },
    {
      id: "inherent-residual",
      title: "Risk before controls vs risk after controls",
      layout: "content",
      eyebrow: "Decision language",
      bullets: [
        "Inherent risk — risk before crediting effective controls (or assuming controls fail)",
        "Residual risk — risk that remains after realistic controls and treatments",
        "Treatments change residual risk; they do not erase uncertainty",
        "Label clearly which view you are scoring — do not mix them silently",
      ],
      callout: "Always state which view you are scoring — before controls or after — and why.",
    },
    {
      id: "uncertainty",
      title: "Uncertainty is part of the model",
      layout: "content",
      eyebrow: "Honest analysis",
      bullets: [
        "Unknown likelihoods, incomplete inventories, unclear dependencies",
        "Document assumptions; flag low-confidence scores",
        "Prefer honest ranges or notes over fake exactness",
        "Later weeks will quantify uncertainty; this week we name it",
      ],
    },
    {
      id: "pitfalls",
      title: "Keep the analysis concrete",
      layout: "content",
      eyebrow: "Quality checks",
      bullets: [
        "Name the critical function — not only the device (e.g., “filler controller” alone is incomplete)",
        "For plant scenarios, push past “data breach” to what stops or becomes unsafe",
        "Write the chain before you color a priority chart",
        "Describe consequence with a dimension (ops, safety, environment…) — not only “bad”",
        "State assumptions so classmates can challenge the score fairly",
      ],
    },
    {
      id: "apex",
      title: "Shared starter case: Apex Pack Line",
      layout: "content",
      eyebrow: "Teaching case",
      body: [
        "Apex is a packaging-line story we use so the class can practice the same fields. Adapt the nouns if your setting differs — keep the analysis structure.",
      ],
      bullets: [
        "Setting: filler controller, operator screen, historian, office IT link, vendor remote support",
        "Critical function: keep fill volume and line speed within quality and safety limits",
        "Your job: make the chain specific enough to score later",
      ],
    },
    {
      id: "apex-assets",
      title: "Starter assets and paths",
      layout: "content",
      eyebrow: "Apex Pack Line",
      bullets: [
        "Filler controller (setpoints / sequencing)",
        "Operator screen on the line",
        "Plant historian (quality and operations records)",
        "Vendor remote-support path",
        "IT link from plant to corporate",
        "Same field order everywhere: function → path → effect → consequence",
      ],
    },
    {
      id: "chain-before-score",
      title: "Principle: chain before score",
      layout: "content",
      eyebrow: "Sound analysis habit",
      body: [
        "Likelihood and consequence scores are only meaningful after the scenario chain is explicit. Incomplete chains produce decorative numbers.",
      ],
      bullets: [
        "First — name asset/function, threat, weakness/exposure, operational effect, consequence",
        "Second — declare criteria (scales and bands)",
        "Third — score inherent risk, then residual risk with justified controls",
        "State assumptions and confidence beside every score",
      ],
      callout: "If the chain is incomplete, do not treat the score as ready to use.",
    },
    {
      id: "closing",
      title: "Bridge to governance and criticality",
      layout: "closing",
      eyebrow: "Topic 1 → Topic 2",
      body: [
        "Next topic: who owns risk decisions, how assets are inventoried, and how criticality drives prioritization.",
      ],
      bullets: [
        "Keep one concrete scenario chain ready",
        "Note questions about appetite vs tolerance (how much risk we keep, and within what bounds)",
      ],
    },
  ],
};
