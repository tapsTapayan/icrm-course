import type { DocumentContent } from "../types";

/** ICRM-W02-LM01 — Foundations learning material */
export const ICRM_W02_LM01: DocumentContent = {
  meta: {
    id: "ICRM-W02-LM01",
    title: "Learning Notes — Industrial Cyber Risk Foundations",
    type: "learning-material",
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
    dependencies: ["ICRM-W01-LM02", "ICRM-W02-PPT01"],
    route: "/materials/ICRM-W02-LM01",
    revision: 7,
    revisedAt: "2026-08-28",
    summary:
      "Topic 1 handout: IT vs industrial framing, typical attack types and handling, chains, criteria, scoring walkthrough, lab prep.",
    estimatedMinutes: 60,
  },
  subtitle: "Topic 1 reading companion · PSM-IA602",
  sections: [
    {
      id: "how-to-use",
      title: "1. How to use these notes",
      paragraphs: [
        "These notes are the deep companion for Week 02 Topic 1. OT (operational technology) means the computers, networks, and software that help monitor or control physical equipment and processes — as opposed to ordinary office IT used for email, files, and business systems. Prior OT expertise is not required.",
        "Read in this order so vocabulary and scoring habits build in sequence:",
      ],
      bullets: [
        "First — Skim ICRM-W01-LM02 (starter terminology) if basic terms still feel fuzzy.",
        "Second — Walk the discussion slides (ICRM-W02-PPT01) for the visual overview.",
        "Third — Read this handout in full for definitions, criteria, and the scoring walkthrough.",
        "Fourth — Complete Laboratory 01 (ICRM-W02-LAB01) using chains drafted from the slides and this handout.",
      ],
      callout: {
        tone: "tip",
        text: "Slides show the map; this handout explains the method; the lab freezes judgment into a model others can read.",
      },
    },
    {
      id: "scope",
      title: "2. Scope and principles",
      paragraphs: [
        "Industrial cybersecurity risk management is a systematic way to identify, assess, analyze, prioritize, treat, monitor, communicate, and respond to cyber issues that can affect industrial operations — including safety, reliability, continuity, quality, environment, and business performance.",
        "In plain language: we care about cyber events that can disturb a physical process or the industrial operation that depends on it — not only stolen files or locked office laptops.",
        "The core principle is simple and non-negotiable: name the scenario, estimate how likely and how bad it is under stated assumptions, then decide what to do — and explain that decision clearly to operators, engineers, and managers.",
      ],
      bullets: [
        "Name before you score — If you cannot state the scenario and assumptions, you are not ready to assign a risk score.",
        "Chains before colors — A risk matrix color without a written pathway is decoration, not analysis.",
        "Assumptions are part of the work — Incomplete inventories and unknown paths are normal; document them instead of pretending certainty.",
        "Clear to mixed audiences — The same story must make sense to someone who cares about uptime, someone who cares about safety, and someone who cares about cost.",
        "Transferable method — Swap nouns (filler setpoint → recipe parameter → chiller schedule); keep the analysis structure.",
      ],
    },
    {
      id: "scope-characteristics",
      title: "2.1 Characteristics that repeatedly matter",
      paragraphs: [
        "Industrial settings are not “office IT with dust.” Several traits change how risk shows up and how you treat it:",
      ],
      bullets: [
        "Long-lived equipment — Controllers and operator screens may stay in service for 10–20+ years; “just patch everything tonight” is often unrealistic.",
        "Safety and environmental constraints — A cyber event can stress interlocks, permits, or release limits; keeping people and the environment safe can outweigh restoring a file share quickly.",
        "Limited maintenance windows — Changes often wait for planned stops; temporary remote access can become standing access.",
        "Mixed ownership — Office IT, plant operations, maintenance, quality, and vendors may each own a piece of the path. Gaps appear at the seams.",
        "Third-party (vendor / OEM) access — Remote support is valuable and also a common exposure path when left enabled with shared passwords.",
        "Physical consequences — Scrap, stoppage, unsafe states, quality escapes, and service interruption matter as much as confidentiality of data.",
      ],
      callout: {
        tone: "tip",
        text: "Use a concrete process you can describe, or the shared Apex starter case.",
      },
    },
    {
      id: "scope-layers",
      title: "2.2 Where industrial cyber risk shows up (simplified layers)",
      paragraphs: [
        "You do not need every layer in every scenario. Name where the story bites:",
      ],
      bullets: [
        "Field — Sensors, motors, valves, safety devices (the physical world).",
        "Control — Programmable controllers (PLC: rugged computers that run machine/process logic) and related input/output.",
        "Supervisory — Operator screens (HMI: human–machine interface), supervision software, engineering PCs used for changes and troubleshooting.",
        "Operations support — Historians (systems that record process trends/tags over time), production or recipe systems.",
        "Enterprise edge — Remote-access paths, vendor support links, connections toward office IT.",
      ],
    },
    {
      id: "it-ot",
      title: "3. IT vs industrial cyber risk",
      paragraphs: [
        "Office IT risk work often focuses on the CIA triad — confidentiality, integrity, and availability of information systems (keep secrets, keep data trustworthy, keep services up). Typical success looks like: restore services and protect data.",
        "Industrial cyber risk work must also ask whether a cyber event can disturb a physical process or industrial operation. Typical success looks like: keep the process safe and stable, and make a justified risk decision. Safety, uptime, and process integrity sit beside (and sometimes ahead of) data secrecy.",
        "Overlap is real: shared passwords, phishing (tricking someone into giving credentials or opening malware), and ransomware (malware that locks systems or data for leverage) appear in both worlds. The distinction is the consequence pathway into operations and safety — not whether the attacker used the same trick.",
      ],
      callout: {
        tone: "info",
        text: "Ask of every scenario: What stops? What becomes unsafe or out-of-spec? Who must act in the next hour?",
      },
    },
    {
      id: "it-ot-contrast-office",
      title: "3.1 Worked contrast A — Office / enterprise",
      paragraphs: [
        "Same family of cyber technique; different risk story when the blast radius stops at business systems.",
      ],
      bullets: [
        "IT framing — Ransomware encrypts departmental file shares and a shared drive used by finance and HR. People cannot open invoices or policies. Recovery focuses on backups, identity reset, and restoring file services. Primary harms: business disruption, possible data loss or leak, overtime and recovery cost.",
        "Industrial framing (same organization) — The same campaign also reaches an engineering workstation used to change plant recipes or setpoints, or locks the only PC that talks to a packaging or tool controller. Operators lose the ability to see or adjust the process; a run may be aborted; quality or safety procedures kick in. Primary harms now include loss of view/control, scrap, stoppage, and pressure on safety/quality limits — not only “files unavailable.”",
        "Takeaway — Identical malware family; different risk because the pathway reaches process control assets and physical outcomes.",
      ],
    },
    {
      id: "it-ot-contrast-apex",
      title: "3.2 Worked contrast B — Packaging / Apex Pack Line (starter)",
      paragraphs: [
        "Apex Beverages (optional shared starter) runs a filler line where product quality depends on stable fill volume and correct interlocks. The filler vendor sometimes leaves remote support enabled “just in case,” often with a shared account and no multi-factor login (MFA: a second proof of identity beyond a password).",
      ],
      bullets: [
        "IT-only framing (incomplete) — “Vendor account compromised; credentials leaked; possible policy violation.” Stops at identity and access. A manager hears “IT problem.”",
        "Industrial framing (complete) — Unauthorized party uses the standing OEM remote path → changes fill setpoints through the engineering / operator-screen path → fill volume drifts out of tolerance → quality rejects and unplanned stops; hardwired overfill trips may still fire, but production and quality take the hit. Risk language names unauthorized change, OT effect, and consequence dimensions (ops / quality / finance; safety as secondary if trips are stressed).",
        "Takeaway — Completing the chain turns a credential incident into an industrial cyber risk scenario that Lab 01 can score.",
      ],
    },
    {
      id: "it-ot-contrast-tool",
      title: "3.3 Worked contrast C — Process parameter change",
      paragraphs: [
        "Same pattern as Apex, different nouns.",
      ],
      bullets: [
        "IT-only framing — “Vendor remote account is shared; no multi-factor login; ticket closed.” Stops at identity.",
        "Industrial framing — Misuse of vendor remote support changes a critical process parameter → product out of window → scrap or rework and a production hold; safety or quality limits may still trip, but the run is already damaged.",
        "Takeaway — Method stays fixed: what is at stake → how it can be reached → what happens in the real world → score under declared criteria.",
      ],
      callout: {
        tone: "tip",
        text: "Name a physical or process effect — not only “the network was hacked.”",
      },
    },
    {
      id: "attack-types",
      title: "3.4 Typical attack types and how they are handled",
      paragraphs: [
        "The discussion slides deepen this table. Use it when you write scenarios: name the technique, then the path into the process, then the handling priority.",
      ],
      bullets: [
        "Phishing / stolen credentials — Same bait; industrial path reaches engineering or vendor remote access. Handle: stabilize process → disable remote paths → check for unauthorized changes → MFA and unique accounts.",
        "Ransomware / malware — Same families often hit Windows PCs; industrial pain is loss of view/control mid-run. Handle: safe/stable process first → careful isolation → verify logic/setpoints → restore validated hosts before reconnecting.",
        "Remote / vendor access abuse — Standing support paths with shared logins. Handle: disable path → compare parameters to approved baseline → timed re-enable only → monitored unique accounts.",
        "Unauthorized change — Office: files or access rights altered; industrial: setpoints, recipes, or logic altered. Handle: return process to approved band under change control; prove critical checks still work.",
        "Denial of service / loss of view — Office: staff cannot use apps; industrial: operators cannot see or supervise. Handle: decide continue/slow/safe-stop under procedure; restore view; reconcile records.",
        "Shared response habit: contain → investigate → recover → harden. First question differs: IT asks about data/accounts; industrial asks whether the process is safe and controllable.",
      ],
    },
    {
      id: "relationships",
      title: "4. Building-block chain (field by field)",
      paragraphs: [
        "Treat the blocks as a chain, not a word list. Missing links produce slogans (“PLC risk is high”) instead of decisions. Week 01 gave working definitions; here you learn how the fields must relate.",
      ],
      bullets: [
        "Asset / critical function — What must keep working, stated as an outcome when possible (e.g., “maintain fill within approved tolerance”), not only a brand name (“the PLC”). Equipment, people, environment, and process data can all be assets; prefer the function the organization actually needs.",
        "Threat — Who or what acts: outsider, insider, accidental misconfiguration, malware, abused vendor access. Prefer actor + action (“unknown party changes setpoints via OEM remote”) over movie-villain labels.",
        "Vulnerability — A weakness that makes the threat’s action easier (shared password, missing change control, outdated software on an engineering PC).",
        "Exposure — Conditions that make the asset reachable or the weakness live (remote path left enabled outside maintenance; flat plant network segment; USB on the engineering station; single operator screen for the whole line).",
        "Scenario — The coherent story linking threat → path → effect. One scenario = one chain you can score.",
        "OT effect (plant effect) — How cyber becomes operational: loss of view (cannot see true state), loss of control / denial of control (cannot command, or commands ignored), unauthorized change (setpoints, logic, recipes altered), or cannot engineer/maintain (recovery tools blocked).",
        "Consequence — Why anyone should care, across dimensions: operations (throughput, quality, schedule), safety, environment, finance, compliance/reputation. Choose a primary dimension for scoring; note secondaries.",
        "Likelihood × Consequence → Risk — Judged combination under declared criteria and assumptions (see Section 6). Not a universal law — a transparent teaching and decision aid.",
      ],
      callout: {
        tone: "warning",
        text: "Never score “risk” without naming the scenario and assumptions. Criteria without a chain are empty arithmetic.",
      },
    },
    {
      id: "relationships-table",
      title: "4.1 Filled example — Apex-style chain as table-as-bullets",
      paragraphs: [
        "Copy this shape into Lab 01 scenario rows. Keep the field names even if you change the nouns.",
      ],
      bullets: [
        "ID — S1 (example).",
        "Asset / critical function — Maintain beverage fill volume within approved tolerance during automatic run; preserve trustworthy operator view of fill and reject tags.",
        "Threat — External or unknown party abuses standing vendor remote-support access (or malware on the engineering workstation used for OEM sessions).",
        "Vulnerability — Shared OEM account with no MFA; weak password hygiene; change control informal for “temporary” remote sessions.",
        "Exposure — OEM remote path left enabled outside active maintenance windows; engineering station / HMI path can reach fill setpoints; historian and HMI on the same plant segment as the engineering station (reachability).",
        "OT effect — Unauthorized change of fill setpoints; operators may see unusual fill/reject behavior; hardwired overfill interlocks may still trip but do not prevent quality loss or stops.",
        "Primary consequence dimension — Operations / quality (scrap, rework, unplanned stop, late shipments). Secondary: finance (lost throughput, overtime); safety noted if interlock stress / near-miss recording matters.",
        "Consequence description — Fill-volume spikes or out-of-spec product; quality rejects; line stop for investigation; possible shipment delay. Not assumed: injury or environmental release (unless your stated facts support that).",
        "Confidence — Medium (facts given in case: shared OEM, no MFA, standing remote; unknown: exact attacker capability and detection speed).",
        "Risk (after scoring in Lab) — Apply L and C with rationale; do not invent a band here without numbers.",
      ],
      callout: {
        tone: "tip",
        text: "Semiconductor map: Asset = keep recipe/tool parameter in approved window; Threat/path = shared vendor remote; OT effect = unauthorized recipe change; Consequence = scrap / tool hold. Campus map: Asset = keep lab temperature/humidity in limits; Path = weak HMI password; Effect = unauthorized schedule change.",
      },
    },
    {
      id: "weak-strong",
      title: "5. Weak vs strong analysis",
      paragraphs: [
        "Strong analysis is specific enough that a classmate can understand the pathway without you talking. Weak analysis names technology brands or fear words without a chain.",
      ],
      bullets: [
        "Weak — “PLC risk is high.” Stronger — “Unauthorized remote change to filler setpoints via shared OEM credentials could overfill and trip interlocks, causing stoppage and quality loss; inherent risk High under plant/course criteria.”",
        "Weak — “The network is insecure.” Stronger — “Plant VLAN places engineering station, HMI, and historian collector together; a compromised engineering PC can reach setpoint entry paths without an extra gate — exposure for unauthorized change scenarios.”",
        "Weak — “Ransomware is Critical.” Stronger — “Ransomware that encrypts the engineering workstation mid-run could block recovery tools and delay safe restart; for Apex, primary consequence is extended stoppage (ops); likelihood depends on patching deferral and backup reachability — score after stating those assumptions.”",
        "Weak — “Vendor access is bad.” Stronger — “Standing vendor remote with shared account and no MFA enables unauthorized setpoint change during production; treating residual risk requires time-bound access, unique credentials, MFA, and monitoring — list which controls you credit.”",
        "Weak — “Semiconductor tools are riskier than packaging.” Stronger — “Same chain pattern; consequence severity depends on lot value, recovery time, and safety/permit context — compare under the same criteria, not by industry stereotype.”",
        "Weak — “Campus HVAC isn’t industrial risk.” Stronger — “Unauthorized chiller setpoint change via default HMI password can push labs out of environmental limits — physical/process effect qualifies; use the same L×C method.”",
        "Weak — “Score = 20 because management cares.” Stronger — “L=4 and C=5 because standing remote exposure is common this year and consequence is extended stop plus quality escape under our C scale; band Critical (20); residual drops if MFA and disable-when-idle are credited.”",
      ],
      callout: {
        tone: "info",
        text: "Quality check: if deleting the technology brand leaves no operational story, the analysis was brand-named fear, not a scenario.",
      },
    },
    {
      id: "criteria",
      title: "6. Course default risk criteria",
      paragraphs: [
        "Risk criteria are the shared rulers for scoring: how you scale likelihood and consequence, what “high” means, and how you band priorities. Until your organization provides official scales, use these course defaults and state them on every model (Lab 01 Cover sheet). If you use employer scales instead, document those definitions — never mix silent rulers.",
        "Risk score = Likelihood × Consequence (L × C). This is a semi-quantitative teaching aid — transparent and comparable across your scenarios — not a claim that reality is literally a product of two integers.",
        "Default time horizon for likelihood: the next 12 months for the defined scenario, unless you explicitly state another horizon (e.g., “during the next planned outage window” or “over the next 3 years”).",
      ],
      callout: {
        tone: "warning",
        text: "Different plants may use different criteria. Always label whose criteria you are using (Course default vs Other).",
      },
    },
    {
      id: "criteria-likelihood",
      title: "6.1 Likelihood scale (1–5) — plain language",
      paragraphs: [
        "Likelihood answers: How plausible is this defined scenario within the stated time horizon, under your assumptions? Judge the whole chain — not “malware exists in the world” in the abstract.",
      ],
      tables: [
        {
          caption: "Likelihood (L)",
          headers: ["L", "Label", "Meaning", "Example"],
          rows: [
            [
              "1",
              "Rare",
              "Not expected within the horizon; would require unlikely coincidence of conditions.",
              "Exploit needs simultaneous physical access, rare skill, and a window that almost never opens.",
            ],
            [
              "2",
              "Unlikely",
              "Possible but uncommon; path exists but is usually blocked or short-lived.",
              "Vendor remote is normally disabled; abuse would need an unusual exception.",
            ],
            [
              "3",
              "Possible",
              "Known to occur in similar plants/sites, or conditions sometimes present.",
              "Shared OEM accounts and deferred patches appear often enough that the scenario is believable this year.",
            ],
            [
              "4",
              "Likely",
              "Enabling conditions are often present; similar events have happened or near-misses are routine.",
              "Standing remote access with shared credentials is normal practice on this line.",
            ],
            [
              "5",
              "Almost certain",
              "Expected within the horizon if nothing changes; the path is open and triggers are frequent.",
              "Default passwords on internet-reachable operator screens with no monitoring.",
            ],
          ],
        },
      ],
      callout: {
        tone: "tip",
        text: "If two people disagree on L, they usually disagree on assumptions (is remote enabled? is MFA in place?) — fix assumptions before averaging feelings.",
      },
    },
    {
      id: "criteria-consequence",
      title: "6.2 Consequence scale (1–5) — plain language",
      paragraphs: [
        "Consequence answers: How bad is it if this scenario occurs, on the primary dimension you chose? Use the worst credible outcome for that scenario under your assumptions — not the apocalyptic movie ending, and not the best-case shrug.",
      ],
      tables: [
        {
          caption: "Consequence (C)",
          headers: ["C", "Label", "Meaning", "Example"],
          rows: [
            [
              "1",
              "Negligible",
              "No meaningful operational, safety, environmental, or financial impact; at most a trivial nuisance.",
              "Brief cosmetic glitch on a non-critical screen with no process effect.",
            ],
            [
              "2",
              "Minor",
              "Limited delay, small rework, local inconvenience; easily absorbed in a shift.",
              "Short slowdown, small scrap batch, quick recovery with existing procedures.",
            ],
            [
              "3",
              "Moderate",
              "Clear line/tool/service impact: meaningful stop, quality hit, or noticeable cost; management attention required.",
              "Multi-hour stop, significant rejects, deferred shipments for a day.",
            ],
            [
              "4",
              "Major",
              "Extended stoppage, serious quality escape, serious near miss, large financial hit, or significant compliance exposure.",
              "Multi-shift outage, major lot scrap, reportable near miss, customer escalation.",
            ],
            [
              "5",
              "Severe",
              "Injury or major process-safety event, significant environmental release, very long outage, or existential business/regulatory damage for the scenario’s scope.",
              "People harmed, large release, weeks of lost capacity, license-threatening event.",
            ],
          ],
        },
      ],
      callout: {
        tone: "info",
        text: "Hardwired interlocks may reduce safety consequence without eliminating ops/quality consequence. Score the dimension you declared primary — and say so.",
      },
    },
    {
      id: "criteria-bands",
      title: "6.3 Risk bands, horizon, and primary dimension",
      paragraphs: [
        "After computing score = L × C (range 1–25), map to priority bands used throughout this course unless you document otherwise:",
      ],
      tables: [
        {
          caption: "Risk bands",
          headers: ["Score (L × C)", "Band"],
          rows: [
            ["1–4", "Low"],
            ["5–9", "Medium"],
            ["10–15", "High"],
            ["16–25", "Critical"],
          ],
        },
      ],
      bullets: [
        "Time horizon — Default next 12 months; write any other horizon on the Cover sheet and in scenario notes so likelihood stays interpretable.",
        "Primary consequence dimension — Choose one for the C score: operations (incl. quality/throughput/schedule), safety, environment, finance, or compliance/reputation. Note secondaries in text so they are not lost.",
        "How to choose the primary — Ask: which harm would drive the decision to treat this week? For Apex fill abuse with working hardwired trips, operations/quality is often primary and safety secondary. For a scenario that disables a safety function, safety may be primary even if scrap is small.",
        "Multi-hit scenarios — One event can score differently on different dimensions. Do not average dimensions into one vague C. Pick primary, document others, or split into two scenarios if pathways differ.",
        "Appetite vs score — Risk appetite (how much risk leadership is willing to keep) and tolerance (acceptable variation) inform Accept / Treat decisions; they do not replace L and C. Lab 01 may assume: Critical unacceptable; High needs a treatment plan.",
      ],
      callout: {
        tone: "warning",
        text: "Do not change the band table silently to make a favorite scenario look better. Change L or C with written rationale, or change criteria on the Cover with a clear label.",
      },
    },
    {
      id: "inherent-residual",
      title: "7. Inherent vs residual risk",
      paragraphs: [
        "Inherent risk is the risk picture before you credit effective controls — or the picture if critical controls are absent, bypassed, or fail. It helps you see exposure clearly.",
        "Residual risk is the risk that remains after you credit realistic controls and treatments that are actually in place (or firmly planned and justified). Confusing the two makes treatment look more effective than it is — or hides untreated exposure.",
        "Appetite and tolerance inform whether residual risk is acceptable; they are not substitutes for scoring.",
      ],
      bullets: [
        "When scoring inherent — List controls you know about, but do not give them credit yet (or explicitly assume critical controls fail). Rationale explains L and C without “because we have firewalls.”",
        "When scoring residual — Only credit controls you can briefly justify as effective and in place (or committed). Name them. Prefer specific controls (MFA on OEM account; remote disabled when idle) over vague “defense in depth.”",
        "Residual ≤ inherent — Normally residual score is less than or equal to inherent for the same scenario. If not, explain the exception (e.g., a “control” that adds a new path).",
        "Treatments change residual risk — They do not erase uncertainty. Keep assumptions and confidence visible.",
      ],
    },
    {
      id: "inherent-residual-walkthrough",
      title: "7.1 Step-by-step scoring walkthrough (Apex-style)",
      paragraphs: [
        "Scenario S1 (short form): Standing OEM remote support with shared credentials and no MFA can be used to change filler setpoints during production → unauthorized change → quality rejects and unplanned stops; hardwired overfill interlocks remain. Time horizon: next 12 months. Criteria: course default. Primary consequence dimension: operations/quality.",
        "Step 1 — Write the chain (Section 4) until a classmate could score it cold.",
        "Step 2 — Inherent likelihood: Enabling conditions are often present (standing remote, shared account, no MFA). Similar plants see this pattern. Choose L = 4 (Likely). Rationale: path is routinely open; abuse or mistake does not require rare skill.",
        "Step 3 — Inherent consequence: Credible outcome is multi-hour stop plus meaningful rejects / rework and schedule pain — not assumed injury if interlocks hold. Choose C = 3 (Moderate). If your facts include quality escape to customers or multi-shift outage, C = 4 may be justified — say why.",
        "Step 4 — Inherent score: 4 × 3 = 12 → Band High (10–15). List controls present but uncredited: hardwired overfill interlocks; some plant procedures; corporate IT patching for office PCs (engineering station often deferred).",
        "Step 5 — Residual controls credited (example set you can justify): (a) OEM remote disabled outside ticketed windows; (b) unique OEM credentials + MFA; (c) monitored session logging with alert on setpoint downloads. Assume these are implemented and working for residual scoring.",
        "Step 6 — Residual likelihood: Path is no longer routinely open; abuse needs an active ticket window plus MFA bypass or insider collusion. Choose L = 2 (Unlikely) under those assumptions.",
        "Step 7 — Residual consequence: If abuse still occurs in a window, ops/quality harm can remain similar (setpoint change still hurts). C may stay 3, or drop to 2 if detection/rollback is fast and scrap is limited — only drop C if you justify detection and response. Example: keep C = 3.",
        "Step 8 — Residual score: 2 × 3 = 6 → Band Medium (5–9). Decision note example: Treat until residual is Low or accepted by an owner with monitoring — High inherent justified investment; Medium residual may be Accept with owner if appetite allows, else continue treatment (e.g., network gating).",
        "Step 9 — Uncertainty: Confidence Medium. Assumptions: interlocks remain hardwired and effective; MFA truly enforced; disable-when-idle is operationally followed (not bypassed under production pressure). Evidence that would raise confidence: access logs, disable audits, last MFA enrollment report.",
      ],
      bullets: [
        "Inherent — L4 × C3 = 12 High.",
        "Residual (with justified controls) — L2 × C3 = 6 Medium.",
        "What moved — Likelihood fell because exposure was removed/gated; consequence stayed unless response clearly shrinks impact.",
        "Common error — Dropping both L and C aggressively because “we feel safer,” without naming credited controls.",
      ],
      callout: {
        tone: "tip",
        text: "In Lab 01, write Inherent Rationale and Residual Rationale as 2–4 sentences each — numbers without rationale fail verification.",
      },
    },
    {
      id: "uncertainty",
      title: "8. Uncertainty, assumptions, and confidence",
      paragraphs: [
        "Industrial environments are full of incomplete inventories, unknown paths, and tribal knowledge. Good practice is to record confidence and assumptions beside every score. Later quantitative weeks will expand methods; this week you build the habit.",
        "Assumption — A statement you treat as true for scoring (may be case fact or deliberate simplification). Confidence — Your judgment of how well evidence supports the score (High / Medium / Low) plus what would improve it.",
      ],
      bullets: [
        "Assumption examples — “Vendor path is enabled during shifts.” “No MFA on OEM account.” “Interlocks remain hardwired.” “Engineering workstation patches are deferred.” “Detection of setpoint change takes more than one hour.”",
        "Confidence High — Direct evidence (logs, config review, observed practice) supports L and C.",
        "Confidence Medium — Plausible from interviews/case facts; some gaps (unknown monitoring, unknown exact network rules).",
        "Confidence Low — Speculative path or consequence; flag for investigate before major spend.",
        "What raises confidence — Inventory of remote paths; credential audit; tabletop of response time; historian evidence of past setpoint incidents; confirmation interlocks are independent of the abused path.",
      ],
    },
    {
      id: "uncertainty-templates",
      title: "8.1 Copy-ready templates",
      paragraphs: [
        "Use Copy on each block, paste into Lab Notes / rationale cells, then replace the blanks. Keep answers short enough for spreadsheet rows.",
      ],
      copyBlocks: [
        {
          label: "Assumptions — paste into Notes or Cover",
          text: "For scenario [ID], we assume: (1) ___; (2) ___; (3) ___. Time horizon: ___. Criteria: Course default / Other: ___.",
        },
        {
          label: "Confidence — paste into Scenarios Confidence / Notes",
          text: "Confidence: High / Medium / Low because ___. Evidence that would raise confidence: ___.",
        },
        {
          label: "Inherent rationale — paste into Scoring → Inherent Rationale",
          text: "Inherent L=___ because ___. Inherent C=___ on primary dimension [ops/safety/env/finance/compliance] because ___. Score=___, band=___. Controls listed but not credited: ___.",
        },
        {
          label: "Residual rationale — paste into Scoring → Residual Rationale",
          text: "Controls credited: (1) ___ [why effective]; (2) ___. Residual L=___ because ___. Residual C=___ because ___. Score=___, band=___. Decision lean: Accept / Treat / Investigate because ___.",
        },
        {
          label: "Uncertainty note — paste into Scoring → Uncertainty/Assumptions",
          text: "Biggest unknown: ___. If that unknown resolves toward worse exposure, L/C could move to ___. Owner to confirm by [date/class]: ___.",
        },
        {
          label: "Domain mapping — paste into Cover → Domain note",
          text: "Apex field X maps to my domain as Y: Asset ___ → ___; Path ___ → ___; OT effect ___ → ___; Primary consequence ___ → ___.",
        },
      ],
      callout: {
        tone: "info",
        text: "Incomplete information is normal. Hidden assumptions are the defect — not the lack of perfect inventory.",
      },
    },
    {
      id: "mistakes",
      title: "9. Common mistakes checklist",
      paragraphs: [
        "Use this as a pre-submit scan for Discussion capture, Lab workbook, and Activity answers.",
      ],
      bullets: [
        "Scoring before the chain — Numbers appear with empty Asset/Threat/Exposure/OT-effect fields.",
        "IT-only stop — Ends at “account compromised” or “data stolen” with no process effect.",
        "Brand-name risk — “PLC/HMI/SCADA is high” without function, path, and consequence.",
        "Silent criteria — L×C without Cover definitions or horizon.",
        "Mixing inherent and residual — Crediting MFA in inherent, or claiming residual drop with no credited controls.",
        "Averaging consequence dimensions — Blurring safety and ops into one vague C.",
        "Apocalypse C or shrug C — Movie-ending Severe without facts, or Negligible despite multi-hour stop.",
        "Likelihood of “cyber in general” — Scoring the existence of hackers instead of this scenario’s path this year.",
        "Exotic nation-state plots as default — Prefer plausible industrial paths unless evidence says otherwise.",
        "Identical scores for unlike scenarios — Usually means vague consequences; rewrite specificity.",
        "Vague device names — writing “controller risk is high” without a function or consequence.",
        "Confidence theater — Writing “High” with no evidence note.",
        "Treatment without residual — Listing controls but never rescoring.",
        "Orphan secondaries — Ignoring safety when primary is ops (or vice versa) without a one-line note.",
      ],
      callout: {
        tone: "warning",
        text: "If your top risk cannot be explained aloud in under a minute with chain + L + C + assumption, it is not yet lab-ready.",
      },
    },
    {
      id: "prep-lab",
      title: "10. Prepare for the laboratory (LAB01)",
      paragraphs: [
        "Before Lab 01, draft at least two scenario chains from Discussion 02 (three will be required in the workbook). The lab teaches you to score consistently — not to invent the story during spreadsheet setup.",
        "Apex Pack Line is the shared starter case. You may adapt the nouns to another setting — keep the same columns and chain fields.",
      ],
      bullets: [
        "Exact fields to draft now (Scenarios sheet) — ID; Asset/Function; Threat; Vulnerability/Exposure; OT Effect; Primary Consequence Dimension; Consequence Description; Confidence (H/M/L).",
        "Do not draft yet on Scenarios — Likelihood or Consequence numbers (those belong on Scoring after criteria are declared).",
        "Cover sheet you will fill in lab — Name, date, case name, criteria source, L1–5 definitions, C1–5 definitions, band table, time horizon, global assumptions (≥3).",
        "Scoring sheet fields (after chains) — Inherent L, C, Score, Band, Key Controls Present (list only), Inherent Rationale; then Controls Credited, Residual L, C, Score, Band, Residual Rationale, scenario-specific Uncertainty/Assumptions.",
        "Variety rule — Include at least one remote/vendor-access scenario and one HMI or engineering-station path scenario.",
        "Decision note — For highest residual: Accept / Treat / Investigate with one sentence why (Notes sheet).",
        "Optional domain mapping — “Filler PLC ↔ tool controller / chiller controller; fill setpoint ↔ recipe parameter / temperature schedule; OEM remote ↔ vendor remote / facilities contractor VPN.”",
      ],
      callout: {
        tone: "tip",
        text: "Bring Discussion capture rows printed or in a second window. Lab time is for criteria discipline and rationale quality, not brainstorming nouns from scratch.",
      },
    },
    {
      id: "self-check",
      title: "11. Short self-check",
      paragraphs: [
        "Answer briefly in your own words. If any item is shaky, re-read the cited section before Discussion or Lab.",
      ],
      bullets: [
        "In one sentence, what makes industrial cyber risk different from ordinary office IT risk? (Section 3)",
        "Name the chain fields in order from asset/function to risk. (Section 4)",
        "Rewrite this weakly: “The HMI is high risk.” Into a stronger sentence with path and consequence. (Section 5)",
        "What are course-default meanings of Likelihood 4 and Consequence 3? What band is 4×3? (Section 6)",
        "Why might residual likelihood drop while residual consequence stays the same after adding MFA and disable-when-idle? (Section 7)",
        "Write one assumption and one confidence note for a vendor-remote scenario. (Section 8)",
        "List three mistakes you will actively avoid in Lab 01. (Section 9)",
        "Which Lab fields must be complete before you enter L and C? (Section 10)",
        "Rewrite the Apex remote-setpoint chain in four bullets (asset, path, OT effect, primary consequence) using different nouns from a process you know. (Sections 3–4, 10)",
      ],
      callout: {
        tone: "info",
        text: "You are ready for Lab 01 when two full chains exist, criteria definitions are familiar, and you can explain inherent vs residual without mixing them.",
      },
    },
  ],
};
