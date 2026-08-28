import type { PresentationContent } from "../types";

/** ICRM-W01-PPT01 — Course Orientation (foundation presentation) */
export const ICRM_W01_PPT01: PresentationContent = {
  meta: {
    id: "ICRM-W01-PPT01",
    title: "Course Orientation — Industrial Cybersecurity Risk Management",
    type: "discussion",
    weekId: "W01",
    unitId: "U00",
    audience: "student",
    status: "revised",
    learningOutcomes: ["CLO-01"],
    dependencies: [],
    route: "/materials/ICRM-W01-PPT01",
    revision: 15,
    revisedAt: "2026-08-29",
    summary:
      "Discussion slides: getting to know (instructor + class intros), course purpose, concepts, skills, tools, deliverables and final outcomes.",
    estimatedMinutes: 70,
  },
  slides: [
    {
      id: "title",
      title: "Industrial Cybersecurity Risk Management",
      layout: "title",
      eyebrow: "Cebu Institute of Technology – University",
      body: [
        "Course orientation for PSM-IA602 — Professional Science Master’s in Industrial Automation.",
        "College of Engineering & Architecture · Computer Engineering",
        "Instructor: Engr. Nash Uriel A. Tapayan · First Semester 2026–2027",
      ],
    },
    {
      id: "agenda",
      title: "What we will cover today",
      layout: "content",
      eyebrow: "Orientation agenda",
      bullets: [
        "Getting to know each other",
        "What this course is about",
        "Concepts you will learn across the semester",
        "Technical skills you will practice",
        "Tools you will use — what each is, and how we use it here",
        "What you will deliver — weekly work and the final project",
        "Grading snapshot and bridge to Topic 1",
      ],
    },
    {
      id: "getting-to-know",
      title: "Getting to know each other",
      layout: "content",
      eyebrow: "Before we start the content",
      body: [
        "We will spend a few minutes on introductions — first the instructor, then you. Keep answers short and clear so everyone can listen.",
      ],
      bullets: [
        "Instructor introduction",
        "Your turn: name, where you are from, field of work or undergraduate study, and one extra detail for the class",
      ],
    },
    {
      id: "instructor",
      title: "Engr. Nash Uriel A. Tapayan",
      layout: "instructor",
      eyebrow: "Meet your instructor",
      body: [
        "Computer Engineering Instructor · Full-Stack Developer · CIT–University",
      ],
      image: {
        src: "/images/instructor.jpg",
        alt: "Engr. Nash Uriel A. Tapayan",
      },
      columns: [
        {
          heading: "Background",
          items: [
            "M.Eng.Ed in Computer Engineering",
            "BSCpE 2023, Magna Cum Laude",
            "Certified Professional IT: PhilNITS FE Passer",
            "DOST Scholar since 2013 (PhilSci — Undergrad)",
            "Scopus published researcher; Best Presenter in ICEEI 2025",
          ],
        },
        {
          heading: "Practice focus",
          items: [
            "Full-stack developer: SaaS and client systems",
            "Products that need automation, security, and real-time responsiveness",
            "Currently leading a SaaS for academic grade and data-management automation",
            "This course: industrial cyber-risk judgment grounded in method and evidence",
          ],
        },
      ],
    },
    {
      id: "student-intros",
      title: "Your turn — introduce yourself",
      layout: "content",
      eyebrow: "Class introductions",
      body: [
        "When it is your turn, share the items below in about one minute. Speak to the class, not only to the instructor.",
      ],
      bullets: [
        "Name — how you prefer to be addressed",
        "Where you are from",
        "Nature or field of your work, or your undergraduate study",
        "Anything else you want the class to know — optional (interest in cyber/OT, current role, what you hope to take from this course, a hobby, etc.)",
      ],
    },
    {
      id: "description",
      title: "What this course is about",
      layout: "content",
      eyebrow: "Course purpose",
      body: [
        "How to manage cybersecurity risk where digital systems can affect a physical process — so cyber problems do not become safety, production, quality, or service failures.",
      ],
      bullets: [
        "Identify and analyze industrial cyber risks: assets, threats, weaknesses, paths, and consequences",
        "Assess and quantify risk with clear criteria, models, and stated assumptions",
        "Design treatments, monitoring, and response approaches — then justify the decision with evidence",
      ],
      callout: "Course arc: Identify → Assess & analyze → Quantify → Treat & monitor → Respond & justify",
    },
    {
      id: "about-not",
      title: "What this course is — and is not",
      layout: "two-column",
      eyebrow: "Scope clarity",
      columns: [
        {
          heading: "This course is",
          items: [
            "Industrial cyber risk management practice",
            "Scenario thinking: asset → threat → weakness → consequence",
            "Models, tables, diagrams, and evidence-backed recommendations",
            "Skills you can reuse in many roles and settings",
          ],
        },
        {
          heading: "This course is not",
          items: [
            "A controller programming class",
            "A vendor tool certification course",
            "Office IT security alone (passwords, email, file servers)",
            "A single-product or single-plant playbook",
          ],
        },
      ],
    },
    {
      id: "it-vs-ot",
      title: "Why “industrial” changes the risk story",
      layout: "two-column",
      eyebrow: "Core distinction (defined from scratch)",
      columns: [
        {
          heading: "Office / IT focus",
          items: [
            "Protect data, accounts, and business systems",
            "Typical harm: data loss, fraud, office downtime",
            "Changes are often easier to schedule",
          ],
        },
        {
          heading: "Industrial / physical-process focus",
          items: [
            "Protect safety, uptime, and correct physical work",
            "Typical harm: process upset, scrap, unsafe state, service stop",
            "Changes may need an outage and a safety or quality review",
          ],
        },
      ],
      callout: "Same cyber technique can mean different risk — depending on where it can act.",
    },
    {
      id: "concepts",
      title: "Concepts you will learn",
      layout: "content",
      eyebrow: "Idea map for the semester",
      bullets: [
        "Industrial cyber risk vs office IT risk; inherent vs residual risk",
        "Governance, ownership, appetite/tolerance, asset inventory, criticality",
        "Threats, weaknesses, exposures, and cyber → physical harm pathways",
        "Qualitative and semi-quantitative assessment; criteria and scoring",
        "Quantitative / probabilistic thinking; treatment and layered controls",
        "Incident response, continuity, risk communication, and strategy",
      ],
    },
    {
      id: "concepts-by-module",
      title: "Course topics in order",
      layout: "content",
      eyebrow: "Semester sequence",
      bullets: [
        "01 Foundations — what industrial cyber risk is and how we talk about it",
        "02 Governance, assets, and criticality — what matters most and who owns it",
        "03 Threats and cyber → physical harm — how bad things can propagate",
        "04 Risk assessment — methods to analyze and prioritize scenarios",
        "05 Quantitative analysis — models, uncertainty, and simulation habits",
        "06 Treatment and resilience — reduce risk and keep operations recoverable",
        "07 Incident response and continuity — prepare, contain, recover",
        "08 Measurement, communication, and strategy — dashboards and decisions",
        "09 Integrated project — build a tangible tool for an industry cyber-risk need",
      ],
    },
    {
      id: "skills",
      title: "Technical skills you will practice",
      layout: "content",
      eyebrow: "What you will be able to do",
      bullets: [
        "Write a complete risk chain: asset/function → threat → weakness → effect → consequence",
        "Build and score scenario risk registers (tables) with stated criteria",
        "Rank criticality and dependencies for prioritization",
        "Draw attack-path / consequence diagrams others can read",
        "Use Python (Jupyter or Google Colab) for simple quantitative models or simulations when assigned",
        "Propose treatments, estimate remaining risk, and justify a recommendation with clear evidence",
      ],
    },
    {
      id: "skills-audiences",
      title: "Skills include how you communicate",
      layout: "two-column",
      eyebrow: "Not only models — also judgment",
      columns: [
        {
          heading: "Analytical habits",
          items: [
            "Name assumptions and confidence",
            "Separate inherent vs residual risk",
            "Show your method so others can check it",
            "Say what evidence would change your score",
          ],
        },
        {
          heading: "Communication habits",
          items: [
            "One clear story for operators",
            "One clear story for managers",
            "Trace recommendation to remaining risk",
            "Accept challenge without hiding limits",
          ],
        },
      ],
    },
    {
      id: "clos",
      title: "Official course learning outcomes",
      layout: "content",
      eyebrow: "CLOs (how the university names success)",
      bullets: [
        "CLO 1 — Explain and evaluate industrial cyber risk-management principles",
        "CLO 2 — Analyze assets, threats, weaknesses, and consequences",
        "CLO 3 — Design and apply ways to quantify, reduce, monitor, and respond",
        "CLO 4 — Communicate evidence-based risk decisions clearly to stakeholders"
      ],
      callout: "Your weekly work and final project are evidence for these four outcomes.",
    },
    {
      id: "tools-overview",
      title: "Tools you will use in this course",
      layout: "content",
      eyebrow: "Toolkit overview",
      body: [
        "You do not need to be a programmer or cybersecurity specialist on day one. Each tool has a clear job in this course.",
      ],
      bullets: [
        "MS Teams — class communication, announcements, live sessions, and submissions when assigned",
        "MS Excel or Google Sheets — risk tables, scoring, simple dashboards",
        "Python + Jupyter, or Google Colab — models and light simulation",
        "diagrams.net (draw.io) — attack paths and risk diagrams",
        "PDF reader + CSV/JSON files — readings, exports, and simple datasets",
        "This materials site (icrm-course) — view and organize weekly packages",
      ],
    },
    {
      id: "tool-teams",
      title: "MS Teams — what it is and how we use it",
      layout: "content",
      eyebrow: "Primary communication channel",
      body: [
        "MS Teams is the university’s messaging and meeting app for this class. Use it for announcements, live online sessions, day-to-day questions, and file uploads when the instructor assigns them.",
      ],
      bullets: [
        "Join the course team/channel for announcements and Q&A",
        "Attend live (synchronous) online sessions from Teams when scheduled",
        "Ask clarifying questions about labs, tools, and deliverables here first",
        "Submit or share graded work via Teams when instructed — follow that week’s deadline",
        "This materials site is for viewing weekly packages; it is not a submission portal",
      ],
    },
    {
      id: "tool-excel",
      title: "Excel / Google Sheets — what it is and how we use it",
      layout: "content",
      eyebrow: "Tables, scoring, and simple dashboards",
      body: [
        "Use Excel or Google Sheets as your working risk register: scenario tables, likelihood × consequence scores, and inherent vs residual views.",
      ],
      bullets: [
        "Build scenario tables (asset, threat, weakness, consequence, scores)",
        "Apply likelihood × consequence (or your documented scale) consistently",
        "Compare inherent vs residual risk after controls",
        "Create simple ranked lists or dashboards when you need to communicate priorities",
        "Google Sheets is an acceptable substitute for Excel",
      ],
    },
    {
      id: "tool-python",
      title: "Python notebooks — what they are and how we use them",
      layout: "content",
      eyebrow: "Jupyter or Google Colab",
      body: [
        "A notebook is a page that mixes short notes with runnable code cells. Python is the language; Jupyter runs on your computer; Google Colab runs in a browser with a Google account.",
      ],
      bullets: [
        "Reproduce rankings, simple models, and quantitative or simulation steps when a week requires them",
        "Spreadsheets cover most early scoring work — notebooks are an optional helper at first",
        "You will not be graded on “clever code” — you will be graded on correct framing and well-supported results",
      ],
      callout: "If you are new to Python: Colab + instructor templates are enough to start. Ask early for setup help.",
    },
    {
      id: "tool-diagrams",
      title: "diagrams.net — what it is and how we use it",
      layout: "content",
      eyebrow: "Attack paths and risk diagrams",
      body: [
        "diagrams.net (also called draw.io) is a free diagram editor in the browser or as a desktop app. We use it to draw how risk travels — not decorative posters.",
      ],
      bullets: [
        "Sketch asset → path → effect → consequence diagrams",
        "Show vendor remote paths, office–plant links, and dependencies",
        "Export PNG/PDF for reports and deliverables",
        "Keep diagrams readable: few boxes, labeled arrows, one story per figure",
      ],
    },
    {
      id: "tool-files-ai",
      title: "Files, PDF, and AI assistance",
      layout: "two-column",
      eyebrow: "Supporting tools",
      columns: [
        {
          heading: "Files & reading",
          items: [
            "PDF reader — course notes and exports",
            "CSV / JSON — simple datasets when a week provides them",
            "Hardware: a PC/laptop you can run Sheets or Colab on",
            "WiFi for online weeks and Colab if used",
          ],
        },
        {
          heading: "AI-assisted work",
          items: [
            "Generate simple simulations, systems, and solutions through guided prompting",
            "AI may also help draft text or suggest structure",
            "You must validate numbers, chains, and claims",
            "Cite assistance when the task requires it",
            "You own the analysis — tools do not replace judgment",
          ],
        },
      ],
    },
    {
      id: "tools-setup",
      title: "Confirm your toolkit",
      layout: "content",
      eyebrow: "Setup this week",
      bullets: [
        "Join the course MS Teams channel",
        "Open Excel or Google Sheets on a PC/laptop (phone alone is not enough for labs)",
        "Optionally try Jupyter or Google Colab once — templates come with the weeks that need them",
        "Each weekly package will name the tools you need; you do not need every tool on day one",
      ],
    },
    {
      id: "deliverables",
      title: "What you will deliver along the way",
      layout: "content",
      eyebrow: "Module artifacts (portfolio preview)",
      bullets: [
        "M1 Risk model — scenario register + L×C scoring",
        "M2 Criticality analyzer — ranked assets/functions",
        "M3 How risk spreads — path / consequence diagram pack",
        "M4 Integrated assessment — coherent analysis across scenarios",
        "M5 Quantification / simulation — notebook or model with uncertainty notes",
        "M6 Treatment & remaining risk — control choices tied to residual scores",
        "M7 Incident response package — roles, steps, continuity links",
        "M8 Decision-support view — simple dashboard or decision table",
        "M9 Capstone — working tool + risk rationale + demonstration",
      ],
    },
    {
      id: "final-outcomes",
      title: "Possible final outcomes you will produce",
      layout: "content",
      eyebrow: "End-of-course deliverables",
      body: [
        "The final project is a tangible capstone tool for a chosen industry — designed for cybersecurity enhancement, innovation, or automation — grounded in the risk methods practiced during the course.",
      ],
      bullets: [
        "A working application, prototype, or tool others can open and try (not a written report alone)",
        "A clear industry target and problem the tool is meant to improve",
        "Risk rationale: scoped scenarios, assumptions, and how the tool reduces or manages cyber risk",
        "At least one diagram or model that shows the problem path or how the tool fits operations",
        "Limits, residual risk, and who would own the tool in practice",
        "A short demonstration and presentation of method, results, and remaining limits",
      ],
      callout: "Final grade weight: Final Project 30% + Project presentation 10% (plus other course components).",
    },
    {
      id: "made4",
      title: "Hybrid onsite delivery (brief)",
      layout: "content",
      eyebrow: "MADE4Learners — university format",
      body: [
        "The university requires a mix of onsite and online meetings. Major exams and long quizzes are onsite.",
      ],
      bullets: [
        "At least 50% of class meetings onsite; most online meetings are live",
        "Hard-copy outputs may be required during onsite meetings",
        "Absences ≤ 20% of onsite sessions; medical absences need a physician certificate",
        "Self-directed preparation between sessions is expected",
      ],
    },
    {
      id: "grading",
      title: "How your grade is built",
      layout: "two-column",
      eyebrow: "Assessment",
      columns: [
        {
          heading: "Midterm grade (MG)",
          items: [
            "Conceptual and practical assessments — 40%",
            "Midterm technical assessment — 40%",
            "Presentations / exams — 20%",
          ],
        },
        {
          heading: "Final grade (FA)",
          items: [
            "Midterm grade — 40%",
            "Final practical and technical activities — 20%",
            "Final project — 30%",
            "Project presentation — 10%",
          ],
        },
      ],
    },
    {
      id: "closing",
      title: "Bridge to foundations",
      layout: "closing",
      eyebrow: "Orientation → Topic 1",
      body: [
        "Next topic: industrial cyber risk foundations — risk concepts, office vs industrial framing, relationship chains, and introductory criteria.",
      ],
      bullets: [
        "Confirm Teams, Excel/Sheets, and a Python notebook path (Jupyter or Colab)",
        "Bring one concrete process example you can describe",
      ],
    },
  ],
};
