import type { DocumentContent } from "../types";

/** ICRM-W01-LM02 — Starter terminology primer */
export const ICRM_W01_LM02: DocumentContent = {
  meta: {
    id: "ICRM-W01-LM02",
    title: "Starter Terminology — Industrial Cyber Risk",
    type: "learning-material",
    weekId: "W01",
    unitId: "U00",
    audience: "student",
    status: "revised",
    learningOutcomes: ["CLO-01"],
    dependencies: ["ICRM-W01-PPT01"],
    route: "/materials/ICRM-W01-LM02",
    revision: 4,
    revisedAt: "2026-08-28",
    summary:
      "Ground-up terminology primer for mixed-cohort students: domains and systems, risk building blocks with a full example chain, decision terms, CLO action verbs, course tools, and an expanded self-check.",
    estimatedMinutes: 38,
  },
  subtitle: "Working definitions for PSM-IA602 — no plant experience required",
  sections: [
    {
      id: "how-to-use",
      title: "1. How to use this primer",
      paragraphs: [
        "These are working definitions for the course. We start in plain language, then connect each idea to how risk decisions are made. Prior plant-floor knowledge is not required.",
        "These are orientation-level working definitions for PSM-IA602. Later modules will deepen them with methods, standards language, and practice. Do not try to memorize every term tonight — learn the relationships among them.",
      ],
      bullets: [
        "Study method (about 35–40 minutes): read one section at a time; for each bold term, answer three prompts in your notes before moving on.",
        "Prompt 1 — What is it? Restate the definition in your own words (one or two sentences).",
        "Prompt 2 — Why does it matter? Say what goes wrong in a decision if you confuse or skip this idea.",
        "Prompt 3 — Give an example. Prefer a setting you know, or borrow from the examples below.",
        "After Section 3, walk the filled risk chain once out loud. After Section 4, contrast inherent vs residual without looking back.",
        "Finish with the self-check in Section 7. Mark anything shaky and revisit that section — or use the stuck checklist at the end.",
      ],
      callout: {
        tone: "tip",
        text: "Ask of every term: What is it? Why does it matter for risk decisions? What is one concrete example?",
      },
    },
    {
      id: "domains",
      title: "2. Domains and systems",
      paragraphs: [
        "Industrial cyber risk sits where computers meet physical processes. The labels below help you talk about that world without assuming you have stood on a factory floor. Plain language first; acronyms defined on first use.",
      ],
      subsections: [
        {
          id: "term-it",
          title: "IT — Information Technology",
          paragraphs: [
            "Definition: Information Technology (IT) is the business and enterprise computing world — email, files, identity systems, enterprise resource planning (ERP), corporate networks, and cloud services that support people and back-office work.",
            "Why it matters: Many industrial incidents start or spread through IT pathways (phishing, stolen credentials, shared networks). If you only think “plant equipment,” you miss how office and enterprise systems can become entry points.",
            "Example: A facilities team uses the same single sign-on for email and for building-management workstations that schedule HVAC setpoints. A compromised mailbox can become a path toward those workstations.",
          ],
        },
        {
          id: "term-ot",
          title: "OT — Operational Technology",
          paragraphs: [
            "Definition: Operational Technology (OT) means the hardware and software that monitor or control physical equipment and processes — not primarily documents and spreadsheets, but sensors, controllers, drives, and operator interfaces that keep a process running.",
            "Why it matters: OT failures can stop production, spoil product, interrupt power or water, or create unsafe conditions. Cybersecurity here is judged by operational and safety outcomes, not only by data confidentiality.",
            "Example: On a bottling line, OT includes the sensors that count bottles, the motors that move the conveyor, and the controllers that stop the line when a jam is detected.",
          ],
        },
        {
          id: "term-ics",
          title: "ICS — Industrial Control System",
          paragraphs: [
            "Definition: An Industrial Control System (ICS) is a collective name for the control systems used in industry — often including Supervisory Control and Data Acquisition (SCADA), distributed control systems (DCS), and programmable logic controller (PLC)–based setups. Think “the family of systems that run the process.”",
            "Why it matters: Course scenarios and lab cases will say “ICS environment” when they mean the control stack as a whole, not one vendor box. Knowing the umbrella term helps you read standards and risk reports without getting lost in product names.",
            "Example: A water utility’s ICS covers well pumps, chemical dosing skids, tank level monitoring, and the control room that supervises several remote sites.",
          ],
        },
        {
          id: "term-scada",
          title: "SCADA — Supervisory Control and Data Acquisition",
          paragraphs: [
            "Definition: Supervisory Control and Data Acquisition (SCADA) is the layer that watches and directs a process across a site or many sites — gathering data from field devices, showing status to operators, and sending supervisory commands. It is “the big-picture view and remote oversight,” not usually the tiny logic board bolted to one machine.",
            "Why it matters: SCADA often connects wide areas (pipelines, substations, multi-site plants). That reach is valuable for operations — and it also means a compromise can affect many locations at once.",
            "Example: An electric utility SCADA console shows feeder breaker status across a district and lets operators open or close breakers remotely during a storm.",
          ],
        },
        {
          id: "term-plc",
          title: "PLC — Programmable Logic Controller",
          paragraphs: [
            "Definition: A Programmable Logic Controller (PLC) is a rugged industrial computer that runs fast, repeatable control logic close to machines — start/stop sequences, interlocks, timing, and responses to sensor inputs. Operators usually do not “live inside” the PLC; they live at the screens that talk to it.",
            "Why it matters: Changing PLC logic or blocking PLC communications can change physical behavior immediately (wrong speed, wrong valve position, failed safety interlock). Risk analysis often asks: what does this controller directly command?",
            "Example: A PLC sequences vacuum pumps and valve timing on a process tool so a wafer chamber reaches the right pressure before a process step starts.",
          ],
        },
        {
          id: "term-hmi",
          title: "HMI — Human-Machine Interface",
          paragraphs: [
            "Definition: A Human-Machine Interface (HMI) is the operator screen (or panel) used to view process states and issue commands — trends, alarms, start/stop buttons, setpoint entry. It is how people “see and touch” the process digitally.",
            "Why it matters: If an HMI account is weak or a workstation is exposed, an attacker (or a mistaken click) can change setpoints or acknowledge alarms without standing next to the equipment. HMI design also affects how quickly operators notice something wrong.",
            "Example: An HMI shows filler temperature and line speed; an operator raises fill volume from the screen during a product changeover.",
          ],
        },
        {
          id: "term-cyber-physical",
          title: "Cyber-physical",
          paragraphs: [
            "Definition: Cyber-physical means digital systems and physical processes are tightly coupled — a change in software, networks, or controllers can change real-world outcomes (motion, heat, chemistry, pressure, power flow), and physical events show up as digital data.",
            "Why it matters: This is the core reason industrial cyber risk is not “IT security with a factory wallpaper.” Your analysis must always ask: what physical effect follows from this digital event?",
            "Example: A compromised building controller raises night-time temperature setpoints across lecture halls. Digital command → higher energy use and uncomfortable rooms — a cyber-physical effect at building scale.",
          ],
        },
      ],
      callout: {
        tone: "info",
        text: "Quick map: IT supports the business; OT/ICS run the process; SCADA supervises broadly; PLCs control locally; HMIs are how people interact; cyber-physical is the coupling that makes digital events matter physically.",
      },
    },
    {
      id: "risk-building-blocks",
      title: "3. Risk building blocks",
      paragraphs: [
        "Risk language can feel abstract until you chain the pieces. Below, each building block has a plain definition, why it matters, and an example. Industries rotate so you see the same logic in different settings. Then one fully filled chain ties them together.",
      ],
      subsections: [
        {
          id: "term-asset",
          title: "Asset",
          paragraphs: [
            "Definition: An asset is something of value you protect — equipment, a process function, data, people, the environment, reputation, or service continuity. In this course, “asset” often includes critical functions (for example, “maintain cleanroom pressure”), not only a serial-numbered box.",
            "Why it matters: If you cannot name what you are protecting, you cannot prioritize. Two teams arguing about “security” are often protecting different assets without saying so.",
            "Example: Assets include a photolithography tool, the recipe files that define process steps, and the function “keep the cleanroom within particle and pressure limits.”",
          ],
        },
        {
          id: "term-threat",
          title: "Threat",
          paragraphs: [
            "Definition: A threat is who or what could cause harm — a person (insider or outsider), malware, a reckless change, a vendor mishap, or even a harsh environmental condition that stresses systems. Threats are possible sources of harm, not yet the full risk story.",
            "Why it matters: Treatments differ by threat. Ransomware, a mistaken engineering change, and a disgruntled insider need different controls and monitoring.",
            "Example: Threats include a ransomware group targeting remote access, a contractor laptop with malware, or an operator error during a rushed switching procedure.",
          ],
        },
        {
          id: "term-vulnerability",
          title: "Vulnerability",
          paragraphs: [
            "Definition: A vulnerability is a weakness that makes harm easier or more likely — unpatched software, default passwords, flat networks, missing backups, unclear ownership, or a procedure people skip under pressure.",
            "Why it matters: You rarely eliminate every threat. You often reduce risk by closing weaknesses the threat would use. Clear vulnerabilities make treatment lists actionable.",
            "Example: An HMI still using the factory default password is a vulnerability — even if nobody has attacked that line yet.",
          ],
        },
        {
          id: "term-exposure",
          title: "Exposure",
          paragraphs: [
            "Definition: Exposure is the set of conditions that make an asset reachable or usable by a threat — network paths, remote access left on, USB ports in use, shared accounts, or physical access to engineering workstations.",
            "Why it matters: A vulnerability that nobody can reach is different from the same vulnerability on an internet-facing jump host. Exposure explains how a threat gets a chance.",
            "Example: Building controllers reachable from the general staff Wi-Fi (no separate management network) create exposure — more people and devices can touch those controllers than intended.",
          ],
        },
        {
          id: "term-likelihood",
          title: "Likelihood",
          paragraphs: [
            "Definition: Likelihood is how plausible it is that a defined risk scenario occurs, given your assumptions — often rated qualitatively (low / medium / high) early in the course, and sometimes with numbers later.",
            "Why it matters: Consequence alone can scare everyone; likelihood forces you to ask “how often / how plausible under our conditions?” so priorities stay evidence-based.",
            "Example: “Tool recipe tampering via a shared engineering account” may be rated higher likelihood where many contractors share credentials than where accounts are named and logged.",
          ],
        },
        {
          id: "term-consequence",
          title: "Consequence",
          paragraphs: [
            "Definition: Consequence is the harm if the scenario occurs — production loss, scrap, safety injury, environmental release, customer impact, regulatory findings, or reputational damage. In industrial settings, write consequences in operational language first (“line stops for 6 hours”), then map to business impact.",
            "Why it matters: Cyber findings without consequence language do not help managers decide. Consequence is what makes a technical issue a business and safety issue.",
            "Example: Loss of visibility in SCADA during a peak load period could delay restoration after an outage — consequence includes longer customer outages and emergency overtime, not only “a server was down.”",
          ],
        },
        {
          id: "term-risk",
          title: "Risk",
          paragraphs: [
            "Definition: Risk is the combination of likelihood and consequence for a defined scenario, under defined assumptions (what assets, what threats, what controls you believe are in place). Risk is not a vague feeling; it is a stated judgment you can explain, challenge, and revisit.",
            "Why it matters: The course grade and the workplace both reward clear scenarios: “If X happens to Y because of Z, we expect harm W, at roughly this likelihood.” That is communicable risk.",
            "Example: “Ransomware on the line HMI workstation encrypts local project files and stops changeovers for a shift” is a risk scenario — not merely “we have ransomware risk somewhere.”",
          ],
        },
        {
          id: "example-chain",
          title: "One fully filled example chain",
          paragraphs: [
            "Walk this chain slowly. Each link should be nameable in your own labs and discussions.",
            "Setting: beverage packaging plant — filler and labeler on one line.",
            "Asset / function: Keep the filler running within temperature and fill-volume limits so product is safe and sellable.",
            "Threat: External attacker who phishes a maintenance technician and steals remote-access credentials.",
            "Vulnerability: Remote access gateway allows shared vendor accounts; multi-factor authentication (MFA) is not enforced for that account class.",
            "Exposure: The gateway is reachable from the internet; the same credentials also open a path to the packaging-line engineering workstation.",
            "Scenario (how it plays out): Attacker logs in, reaches the engineering workstation, and alters HMI setpoints / disables a jam-related interlock during a weekend unmanned period.",
            "Likelihood (working judgment): Medium — remote access is exposed and account hygiene is weak; targeted attacks on manufacturers are plausible for this plant’s profile.",
            "Consequence: Misfilled or overheated product, unplanned scrap, several hours of downtime for investigation and revalidation, possible food-safety hold on a batch.",
            "Risk (stated): Medium likelihood × high operational/quality consequence → elevated risk requiring treatment (MFA, named accounts, network segmentation, change monitoring) rather than informal “we’ll be careful.”",
          ],
          callout: {
            tone: "tip",
            text: "Practice rewrite: keep the same chain structure and change only the nouns to another process you know.",
          },
        },
      ],
    },
    {
      id: "decision-terms",
      title: "4. Decision and management terms",
      paragraphs: [
        "Once you can describe a scenario, organizations decide what to do. These terms describe that decision layer — still in plain language, with examples from mixed industries.",
      ],
      subsections: [
        {
          id: "term-inherent",
          title: "Inherent risk",
          paragraphs: [
            "Definition: Inherent risk is the risk level before you credit existing controls — or when you assume controls are missing or ineffective. It answers: “How bad is this scenario in the raw?”",
            "Why it matters: Inherent risk shows why a control exists. If you only look at today’s residual picture, you may undervalue (or accidentally remove) protections.",
            "Example: Inherent risk of unauthorized breaker operations might be rated very high if you imagine SCADA with no authentication and wide network reach.",
          ],
        },
        {
          id: "term-residual",
          title: "Residual risk",
          paragraphs: [
            "Definition: Residual risk is what remains after controls and treatments are applied and assumed to work as described. It answers: “What is left that leadership still owns?”",
            "Why it matters: Perfect elimination is rare. Decisions are usually about whether residual risk is acceptable — and who accepts it.",
            "Example: After network segmentation, named accounts, and change tickets for recipe edits, residual risk of silent recipe tampering may drop from high to low–medium — not to zero.",
          ],
        },
        {
          id: "term-appetite",
          title: "Risk appetite",
          paragraphs: [
            "Definition: Risk appetite is how much risk the organization is willing to pursue or retain while chasing its objectives — a high-level stance (for example, “we will not accept scenarios that foreseeably endanger people”).",
            "Why it matters: Without appetite language, every team invents its own comfort level. Appetite guides which risks get budget and which get declined.",
            "Example: A university may have low appetite for risks that shut down exam-week cooling in large halls, even if the cyber event looks “only” like a building-automation issue.",
          ],
        },
        {
          id: "term-tolerance",
          title: "Risk tolerance",
          paragraphs: [
            "Definition: Risk tolerance is the acceptable variation around objectives or appetite for a specific risk — more concrete boundaries (thresholds, time-to-recover targets, score cutoffs).",
            "Why it matters: Appetite is the compass; tolerance is the guardrail you can check in a register (“scores above 12 require an owner and a treatment plan within 30 days”).",
            "Example: Tolerance might say: unplanned filler downtime above 2 hours per quarter from cyber-related causes requires escalation to plant leadership.",
          ],
        },
        {
          id: "term-acceptance",
          title: "Risk acceptance",
          paragraphs: [
            "Definition: Risk acceptance is an explicit decision to retain a risk without further treatment for now — with a named owner, a stated rationale, and usually a review date. It is not “we ignored it.”",
            "Why it matters: Informal ignoring creates surprise later. Formal acceptance makes accountability visible and revisitable when conditions change.",
            "Example: Leadership may accept residual risk of a rare protocol quirk on a legacy remote terminal unit scheduled for replacement next fiscal year — documented, owned by operations, reviewed quarterly.",
          ],
        },
        {
          id: "term-did",
          title: "Defense-in-depth",
          paragraphs: [
            "Definition: Defense-in-depth means layered controls so that one failure does not create total exposure — for example, network segmentation + strong authentication + least privilege + monitoring + recovery backups.",
            "Why it matters: Single “silver bullet” controls fail. Layers buy time, limit blast radius, and support safer residual risk.",
            "Example: Even if a contractor laptop is malware-infected, segmentation may block tool networks; even if that fails, change control and offline recipe backups limit lasting damage.",
          ],
        },
      ],
      callout: {
        tone: "info",
        text: "Memory hook: inherent = before credit for controls; residual = after controls; appetite = how much risk we allow in pursuit of goals; tolerance = specific limits; acceptance = owned decision to keep a risk; defense-in-depth = layers, not one wall.",
      },
    },
    {
      id: "course-verbs",
      title: "5. Course action verbs / CLOs",
      paragraphs: [
        "Course Learning Outcomes (CLOs) are written with action verbs. Match your weekly work to those verbs so deliverables stay on purpose — especially when a prompt asks you to “analyze” rather than only “list.”",
      ],
      bullets: [
        "CLO 1 — Explain / evaluate: Show you understand principles and characteristics of industrial / OT cybersecurity risk management. In practice: define terms correctly, compare ideas, judge whether a statement fits an industrial context.",
        "CLO 2 — Analyze / assess: Break down assets, threats, vulnerabilities, attack scenarios, dependencies, cyber-physical consequences, and risk levels. In practice: write complete chains and score or rank with declared criteria.",
        "CLO 3 — Develop / apply: Build and use technical and risk-management approaches to quantify, mitigate, monitor, and respond. In practice: registers, treatments, monitors, response outlines — not theory alone.",
        "CLO 4 — Communicate: Present evidence-based decisions to technical, operational, and management audiences. In practice: clear assumptions, dual-audience wording, and a short rationale for why your recommendation is proportionate.",
      ],
      callout: {
        tone: "tip",
        text: "Before submitting, underline the CLO verb in the assignment and check that your artifact does that verb. A beautiful diagram that never assesses risk may still miss CLO 2.",
      },
    },
    {
      id: "tools",
      title: "6. Tool names you will see",
      paragraphs: [
        "You do not need mastery on day one. Know what each tool is for and how this course uses it.",
      ],
      bullets: [
        "MS Teams — Course chat and live online meetings; ask lab/tool questions here and watch for instructor announcements.",
        "MS Excel or Google Sheets — Working home for risk registers, likelihood × consequence scoring, inherent vs residual views, and ranked lists.",
        "Jupyter or Google Colab — Notebooks that mix notes with runnable Python for ranking helpers, models, or simulations when a week requires them. Colab runs in a browser if local install is hard. Framing and well-supported results matter more than clever code.",
        "diagrams.net (also known as draw.io) — Free diagram editor for asset → path → effect → consequence figures and dependency maps; export PNG/PDF for reports and deliverables.",
      ],
      callout: {
        tone: "info",
        text: "Confirm Teams access and a working Sheets (or Excel) file this week. Smartphone-only setups are not enough for labs.",
      },
    },
    {
      id: "check",
      title: "7. Quick self-check — and what to do if stuck",
      paragraphs: [
        "Try these without scrolling up. Aim for plain sentences you could say to a classmate.",
      ],
      bullets: [
        "In one sentence each, what is IT vs OT?",
        "What does ICS include at a high level, and how is SCADA different from a PLC?",
        "What does an HMI do for an operator?",
        "What does “cyber-physical” force you to ask after any digital event?",
        "Define asset, threat, vulnerability, and exposure — and give one non-identical example for each.",
        "Without notes: what is likelihood vs consequence vs risk?",
        "Retell the remote-access chain in under one minute.",
        "Inherent vs residual risk — one sentence each, plus which one leadership usually “owns” day to day?",
        "Appetite vs tolerance vs acceptance — which is the high-level stance, which is the guardrail, which is the explicit keep-the-risk decision?",
        "What does defense-in-depth mean in one everyday metaphor (for example, locks + alarm + safe)?",
        "Name the four CLO verb pairs and one artifact type that would demonstrate CLO 2.",
        "What is Teams for vs Sheets for vs Colab/Jupyter for vs diagrams.net for in this course?",
      ],
      callout: {
        tone: "warning",
        text: "If stuck: (1) re-read only the shaky section; (2) rewrite one term’s what / why / example in your own words; (3) retell the Section 3 chain with a different industry; (4) re-check this week’s discussion slides; (5) ask a specific question in Teams.",
      },
    },
  ],
};
