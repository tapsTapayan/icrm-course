import type { DocumentContent } from "../types";

/** ICRM-W01-LM01 — Course information learning material (document-style) */
export const ICRM_W01_LM01: DocumentContent = {
  meta: {
    id: "ICRM-W01-LM01",
    title: "PSM-IA602 Course Information Pack",
    type: "learning-material",
    weekId: "W01",
    unitId: "U00",
    audience: "student",
    status: "revised",
    learningOutcomes: ["CLO-01"],
    dependencies: [],
    route: "/materials/ICRM-W01-LM01",
    revision: 8,
    revisedAt: "2026-08-28",
    summary:
      "Complete course pack: purpose, concepts, skills, tools what/how, deliverables/final outcomes, how to follow weekly materials, grading and policies.",
    estimatedMinutes: 35,
  },
  subtitle: "Student reference — First Semester 2026–2027",
  sections: [
    {
      id: "how-to-follow",
      title: "0. How to follow this course week by week",
      paragraphs: [
        "Each published week on this site is a package. Work through materials in order unless the instructor says otherwise. Do not skip learning notes before labs — labs assume you already know the criteria and field names.",
      ],
      bullets: [
        "Typical order on this site: Discussion slides → Learning handout(s) → Laboratory manual (when assigned).",
        "Quizzes, exams, worksheets, and other deliverables are given by the instructor face-to-face or remotely — not as student pages on this website.",
        "Teacher guides are for instructors only (teacher login).",
        "When a lab lists columns, scales, or formulas — copy them exactly into your workbook.",
        "If you get stuck: re-read the worked example in that week’s handout, then ask on Teams with the exact field that is blank.",
      ],
      callout: {
        tone: "tip",
        text: "Completeness habit: name the scenario, state assumptions, show method, then score or recommend.",
      },
    },
    {
      id: "overview",
      title: "1. What this course is about",
      paragraphs: [
        "PSM-IA602 Industrial Cybersecurity Risk Management is a 3-unit graduate course (54 hours) offered by the Computer Engineering Department, College of Engineering and Architecture, Cebu Institute of Technology – University.",
        "The course teaches how to manage cybersecurity risk where digital systems can affect a physical process — factories, tools, utilities, buildings, labs — so cyber problems do not become safety, production, quality, or service failures.",
        "Materials teach from the basics. Prior plant-floor or OT specialty is not required.",
      ],
      bullets: [
        "Identify and analyze industrial cyber risks: assets, threats, weaknesses, paths, and consequences",
        "Assess and quantify risk with clear criteria, models, and stated assumptions",
        "Design treatments, monitoring, and response approaches — then justify decisions with evidence",
      ],
      callout: {
        tone: "info",
        text: "This is not a controller programming class, a vendor certification, or office IT security alone. It is industrial cyber risk management end to end.",
      },
    },
    {
      id: "concepts",
      title: "2. Concepts you will learn",
      paragraphs: [
        "The semester moves from foundations to an integrated project.",
      ],
      bullets: [
        "Foundations — industrial cyber risk, IT vs physical-process risk, building blocks, criteria",
        "Governance — asset inventory, criticality, ownership, appetite/tolerance",
        "Threats — weaknesses, exposures, cyber → physical harm pathways",
        "Risk assessment — methods to analyze and prioritize scenarios",
        "Quantitative analysis — models, uncertainty, and simulation habits",
        "Treatment and resilience — reduce risk and keep operations recoverable",
        "Incident response — recovery and continuity links",
        "Measurement and strategy — communication and decision support",
        "Integrated project — build a tangible industry tool for cyber-risk enhancement, innovation, or automation",
      ],
    },
    {
      id: "skills",
      title: "3. Technical skills you will practice",
      bullets: [
        "Write complete risk chains: asset/function → threat → weakness → operational effect → consequence",
        "Build and score scenario risk registers in a spreadsheet with declared criteria",
        "Rank asset/function criticality and dependencies for prioritization",
        "Draw readable attack-path and consequence diagrams",
        "Use Python (Jupyter or Google Colab) for ranking helpers, quantitative models, or simulations when assigned",
        "Propose treatments, estimate residual risk, and justify recommendations with clear evidence for mixed audiences",
        "State assumptions, confidence, and what evidence would change your judgment",
      ],
    },
    {
      id: "clos",
      title: "4. Course learning outcomes (CLOs)",
      bullets: [
        "CLO 1 — Explain and evaluate principles, concepts, and characteristics of cybersecurity risk management in industrial and OT environments.",
        "CLO 2 — Analyze and assess industrial cybersecurity risks (assets, threats, vulnerabilities, attack scenarios, dependencies, cyber-physical consequences, and risk levels).",
        "CLO 3 — Develop and apply technical, analytical, and risk-management approaches to quantify, mitigate, monitor, and respond to industrial cybersecurity risks.",
        "CLO 4 — Communicate risk-management decisions and practical solutions using evidence-based reasoning for technical, operational, and management stakeholders.",
      ],
    },
    {
      id: "tools",
      title: "5. Tools — what they are and how we use them",
      paragraphs: [
        "Confirm access this week. You do not need to master every tool on day one; each has a defined job in this course.",
      ],
      bullets: [
        "MS Teams — Primary communication, live online meetings, announcements, and submissions when assigned. Join the course team; ask lab/tool questions here; follow each week’s upload instructions and deadlines.",
        "This materials site (icrm-course) — View and organize weekly packages (discussion slides, learning handouts, labs). Not a submission portal.",
        "MS Excel or Google Sheets — Working risk register: scenario tables, L×C scoring, inherent vs residual views, ranked lists, and simple dashboards.",
        "Python + Jupyter, or Google Colab — Notebooks that mix notes and runnable code for ranking helpers, models, or simulations when a week requires them. Framing and well-supported results matter more than clever code. Colab works in a browser if local Jupyter is hard to install.",
        "diagrams.net (draw.io) — Free diagram editor. Draw asset → path → effect → consequence figures and dependency maps; export PNG/PDF for reports and deliverables.",
        "PDF reader — Read notes and exported reports.",
        "CSV / JSON files — Simple datasets when a week provides them.",
        "AI assistants — Used with guided prompting to generate simple simulations, systems, and solutions; may also help draft or structure work. You must validate chains and numbers; cite when required; you own the analysis.",
      ],
      callout: {
        tone: "tip",
        text: "Hardware: a PC/laptop suitable for Sheets or Colab, plus home WiFi for online weeks. Smartphone alone is not enough for labs.",
      },
    },
    {
      id: "tools-setup",
      title: "6. Confirm your toolkit",
      paragraphs: [
        "Each weekly package will name the tools you need. For orientation, confirm the basics below.",
      ],
      bullets: [
        "MS Teams course channel joined",
        "Excel or Google Sheets opens on a PC/laptop",
        "Optional: Jupyter or Google Colab opens once (templates come with the weeks that need them)",
      ],
    },
    {
      id: "deliverables",
      title: "7. Deliverables and possible final outcomes",
      paragraphs: [
        "Along the way you build a portfolio of technical artifacts. The final project is a tangible tool — not a written report alone.",
      ],
      bullets: [
        "M1 Risk model · M2 Criticality analyzer · M3 Path/consequence diagram pack",
        "M4 Integrated assessment · M5 Quantification/simulation pack",
        "M6 Treatment and residual risk · M7 Incident response package",
        "M8 Decision-support view · M9 Capstone tool + risk rationale + demonstration",
      ],
      callout: {
        tone: "info",
        text: "Final project (typical package): a working application or prototype for a chosen industry (cybersecurity enhancement, innovation, or automation); problem framing and risk rationale; diagram or model of fit; residual risk and owners; short live demo and presentation. Final Project 30% + Project presentation 10% of final grade.",
      },
    },
    {
      id: "delivery",
      title: "8. Delivery and MADE4Learners",
      paragraphs: [
        "Delivery uses AP5.1 (Hybrid Onsite): at least 50% of class meetings are onsite; at least 60% of online meetings are synchronous. Major examinations and long quizzes are conducted onsite.",
      ],
      bullets: [
        "Hard-copy learning outputs may be submitted during onsite meetings",
        "Self-directed preparation between sessions is expected",
        "Absences must not exceed 20% of onsite sessions",
        "Medical absences require a physician-issued certificate when applicable",
      ],
    },
    {
      id: "grading",
      title: "9. Grading system",
      paragraphs: [
        "Midterm Grade (MG) = Conceptual and Practical Assessments (40%) + Midterm Technical Assessment (40%) + Presentations/Exams (20%).",
        "Final Grade (FA) = Midterm Grade (40%) + Final Practical and Technical Activities (20%) + Final Project (30%) + Final Project Presentation (10%).",
      ],
    },
    {
      id: "learning-path",
      title: "10. How the semester progresses",
      paragraphs: [
        "Instruction follows a foundation-first path: Context → Foundation → Concepts → Technical Understanding → Application → Analysis → Integration.",
        "Weekly packages on this website publish incrementally. Each week shows discussion slides, learning handouts, and a laboratory manual when assigned.",
      ],
      bullets: [
        "Weeks 01–04: Orientation, foundations, governance/assets",
        "Week 05: Prelim examination",
        "Weeks 06–08: Threats/cyber-physical risk and assessment methods",
        "Week 09: Midterm examination",
        "Weeks 10–13: Quantitative analysis and risk treatment",
        "Week 14: Pre-final examination",
        "Weeks 15–17: Incident response, strategy, integrated project",
        "Week 18: Final examination",
      ],
    },
  ],
};
