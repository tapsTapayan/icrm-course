import type {
  CourseMeta,
  TopicDefinition,
  UnitDefinition,
  WeekPackage,
  Announcement,
} from "./types";

export const courseMeta: CourseMeta = {
  code: "PSM-IA602",
  title: "Industrial Cybersecurity Risk Management",
  creditUnits: 3,
  totalHours: 54,
  term: "First Semester 2026–2027",
  instructor: "Engr. Nash Uriel A. Tapayan",
  college: "College of Engineering and Architecture",
  department: "Computer Engineering Department",
  prerequisites: "None",
  corequisites: "None",
  description:
    "This course focuses on the principles and practical application of cybersecurity risk management in industrial and operational technology environments. It examines how cyber threats, vulnerabilities, and system dependencies can affect industrial operations, safety, reliability, continuity, and business performance. Students develop systematic approaches for identifying, assessing, analyzing, quantifying, mitigating, monitoring, communicating, and responding to industrial cybersecurity risks. The course combines conceptual discussions with hands-on risk analysis, computational modeling, simulation, cybersecurity design, case-based challenges, and AI-assisted problem solving. Students apply their existing industrial automation knowledge to develop and justify technically supported solutions to industry-relevant cybersecurity risk-management problems.",
  clos: [
    {
      id: "CLO-01",
      text: "Explain and evaluate the principles, concepts, and characteristics of cybersecurity risk management in industrial and operational technology environments.",
    },
    {
      id: "CLO-02",
      text: "Analyze and assess industrial cybersecurity risks by identifying assets, threats, vulnerabilities, attack scenarios, dependencies, cyber-physical consequences, and risk levels.",
    },
    {
      id: "CLO-03",
      text: "Develop and apply technical, analytical, and risk-management approaches to quantify, mitigate, monitor, and respond to industrial cybersecurity risks.",
    },
    {
      id: "CLO-04",
      text: "Communicate risk-management decisions and practical solutions using evidence-based reasoning appropriate to technical, operational, and management stakeholders.",
    },
  ],
  currentWeekId: "W02",
};

export const topics: TopicDefinition[] = [
  {
    id: "T01",
    number: 1,
    title: "Foundations of Industrial Cybersecurity Risk Management",
    ilos: [
      {
        id: "ILO-T1-01",
        text: "Explain the principles, scope, and characteristics of industrial cybersecurity risk management.",
      },
      {
        id: "ILO-T1-02",
        text: "Distinguish industrial cyber risk from conventional IT cybersecurity risk.",
      },
      {
        id: "ILO-T1-03",
        text: "Analyze relationships among assets, threats, vulnerabilities, risks, and industrial consequences.",
      },
      {
        id: "ILO-T1-04",
        text: "Apply fundamental risk concepts and criteria to industrial cybersecurity scenarios.",
      },
    ],
    subtopics: [
      "OT, ICS, and cyber-physical systems",
      "IT vs industrial cyber risk",
      "Assets, threats, vulnerabilities, consequences",
      "Inherent vs residual risk; appetite and tolerance",
      "Risk criteria for industrial decisions",
    ],
  },
  {
    id: "T02",
    number: 2,
    title: "Industrial Cyber Risk Governance, Asset Management, and Criticality",
    ilos: [
      {
        id: "ILO-T2-01",
        text: "Explain the role of governance, leadership, risk ownership, appetite, tolerance, and acceptance.",
      },
      {
        id: "ILO-T2-02",
        text: "Identify and classify critical industrial assets, functions, and dependencies.",
      },
      {
        id: "ILO-T2-03",
        text: "Assess asset criticality and its influence on cybersecurity risk prioritization.",
      },
      {
        id: "ILO-T2-04",
        text: "Apply governance and asset-management concepts to industrial risk decisions.",
      },
    ],
    subtopics: [
      "Governance and accountability",
      "Risk ownership and decision rights",
      "Asset inventory and classification",
      "Criticality ranking",
      "Dependencies and exposure",
    ],
  },
  {
    id: "T03",
    number: 3,
    title: "Industrial Threats, Vulnerabilities, and Cyber-Physical Risk",
    ilos: [
      {
        id: "ILO-T3-01",
        text: "Analyze industrial threat actors, threat actions, vulnerabilities, attack surfaces, and exposure conditions.",
      },
      {
        id: "ILO-T3-02",
        text: "Evaluate remote-access, insider, third-party, supply-chain, and human-related risks.",
      },
      {
        id: "ILO-T3-03",
        text: "Analyze how cybersecurity events can propagate into OT functions and physical processes.",
      },
      {
        id: "ILO-T3-04",
        text: "Evaluate operational, safety, environmental, and financial consequences of cyber-physical events.",
      },
    ],
    subtopics: [
      "Threat actors and attack surfaces",
      "Remote, insider, and third-party risk",
      "Loss of view / control / unauthorized change",
      "Process safety and barriers",
      "Cascading cyber-physical consequences",
    ],
  },
  {
    id: "T04",
    number: 4,
    title: "Industrial Cybersecurity Risk Assessment and Analysis",
    ilos: [
      {
        id: "ILO-T4-01",
        text: "Apply appropriate qualitative and semi-quantitative industrial cybersecurity risk-assessment methods.",
      },
      {
        id: "ILO-T4-02",
        text: "Construct and evaluate threat models, attack paths, CyberPHA, bowtie, and related risk-analysis models.",
      },
      {
        id: "ILO-T4-03",
        text: "Assess likelihood, consequence, inherent risk, residual risk, and uncertainty.",
      },
      {
        id: "ILO-T4-04",
        text: "Prioritize industrial cybersecurity risks and justify assessment results.",
      },
    ],
    subtopics: [
      "Qualitative and semi-quantitative methods",
      "Threat modeling and attack paths",
      "CyberPHA and bowtie analysis",
      "Likelihood × consequence",
      "Prioritization and justification",
    ],
  },
  {
    id: "T05",
    number: 5,
    title: "Quantitative and Probabilistic Industrial Cyber Risk Analysis",
    ilos: [
      {
        id: "ILO-T5-01",
        text: "Apply quantitative approaches to estimate cyber-risk frequency, probability, consequence, and loss.",
      },
      {
        id: "ILO-T5-02",
        text: "Represent uncertainty using appropriate assumptions and probability distributions.",
      },
      {
        id: "ILO-T5-03",
        text: "Develop and interpret probabilistic and Monte Carlo risk models.",
      },
      {
        id: "ILO-T5-04",
        text: "Use quantitative results to support risk-treatment, investment, and decision-making.",
      },
    ],
    subtopics: [
      "Frequency, probability, and loss",
      "Distributions and uncertainty",
      "Monte Carlo simulation",
      "Sensitivity analysis",
      "Decision support from quantitative results",
    ],
  },
  {
    id: "T06",
    number: 6,
    title: "Industrial Cyber Risk Treatment, Defense-in-Depth, and Resilience",
    ilos: [
      {
        id: "ILO-T6-01",
        text: "Evaluate alternative industrial cybersecurity risk-treatment strategies.",
      },
      {
        id: "ILO-T6-02",
        text: "Design defense-in-depth, preventive, detective, mitigative, and compensating controls.",
      },
      {
        id: "ILO-T6-03",
        text: "Evaluate control effectiveness and residual risk.",
      },
      {
        id: "ILO-T6-04",
        text: "Develop risk-reduction strategies that balance cybersecurity, operations, safety, cost, and resilience.",
      },
    ],
    subtopics: [
      "Treat, transfer, avoid, accept",
      "Defense-in-depth layers",
      "Preventive / detective / mitigative controls",
      "Control effectiveness",
      "Resilience and residual risk",
    ],
  },
  {
    id: "T07",
    number: 7,
    title: "Industrial Cyber Incident Response, Recovery, and Continuity",
    ilos: [
      {
        id: "ILO-T7-01",
        text: "Analyze cybersecurity incidents within OT operational and safety constraints.",
      },
      {
        id: "ILO-T7-02",
        text: "Develop and evaluate containment, response, and recovery decisions.",
      },
      {
        id: "ILO-T7-03",
        text: "Apply business continuity, recovery, and resilience principles to industrial cyber incidents.",
      },
      {
        id: "ILO-T7-04",
        text: "Reassess risk following an incident and identify opportunities for improvement.",
      },
    ],
    subtopics: [
      "OT incident constraints",
      "Containment and response",
      "Recovery and continuity",
      "Tabletop exercises",
      "Post-incident risk reassessment",
    ],
  },
  {
    id: "T08",
    number: 8,
    title: "Industrial Cyber Risk Measurement, Communication, and Strategy",
    ilos: [
      {
        id: "ILO-T8-01",
        text: "Develop and interpret risk metrics and indicators for industrial cybersecurity.",
      },
      {
        id: "ILO-T8-02",
        text: "Translate technical cybersecurity findings into operational, financial, and management information.",
      },
      {
        id: "ILO-T8-03",
        text: "Develop risk-based decision-support approaches for prioritizing cybersecurity actions and investments.",
      },
      {
        id: "ILO-T8-04",
        text: "Communicate industrial cybersecurity risk decisions to technical, operational, and management stakeholders.",
      },
    ],
    subtopics: [
      "KRIs and risk metrics",
      "Stakeholder communication",
      "Investment prioritization",
      "Executive decision support",
      "Dashboarding risk posture",
    ],
  },
  {
    id: "T09",
    number: 9,
    title: "Integrated Industrial Cybersecurity Risk Management Project",
    ilos: [
      {
        id: "ILO-T9-01",
        text: "Integrate industrial cybersecurity risk-management concepts into an applied solution.",
      },
      {
        id: "ILO-T9-02",
        text: "Develop, implement, or demonstrate a tangible tool or applied solution for an industrial cyber-risk problem (enhancement, innovation, or automation).",
      },
      {
        id: "ILO-T9-03",
        text: "Validate and critically evaluate the solution, including assumptions, limitations, and residual risk.",
      },
      {
        id: "ILO-T9-04",
        text: "Present and justify the technical, operational, and management implications of the proposed solution.",
      },
    ],
    subtopics: [
      "Industry problem framing",
      "Tool or application design",
      "Risk rationale and validation",
      "Residual risk and limitations",
      "Demonstration and presentation",
    ],
  },
];

/**
 * Units group weeks into learning phases (Foundation → Integration).
 * Exam weeks are assessment units.
 */
export const units: UnitDefinition[] = [
  {
    id: "U00",
    number: 0,
    title: "Course Orientation",
    phase: "foundation",
    description:
      "Establish course purpose, expectations, tools, and the industrial cyber-risk framing.",
    topicIds: [],
    weekIds: ["W01"],
  },
  {
    id: "U01",
    number: 1,
    title: "Foundations of Industrial Cyber Risk",
    phase: "foundation",
    description:
      "Build the conceptual vocabulary and decision foundations for industrial cybersecurity risk management.",
    topicIds: ["T01"],
    weekIds: ["W02"],
  },
  {
    id: "U02",
    number: 2,
    title: "Governance, Assets, and Criticality",
    phase: "understanding",
    description:
      "Connect ownership, asset criticality, and dependencies to risk prioritization.",
    topicIds: ["T02"],
    weekIds: ["W03", "W04"],
  },
  {
    id: "U03",
    number: 3,
    title: "Prelim Checkpoint",
    phase: "assessment",
    description: "Onsite prelim examination covering foundations and governance.",
    topicIds: ["T01", "T02"],
    weekIds: ["W05"],
  },
  {
    id: "U04",
    number: 4,
    title: "Threats and Cyber-Physical Risk",
    phase: "understanding",
    description:
      "Trace threats and vulnerabilities into OT functions and physical consequences.",
    topicIds: ["T03"],
    weekIds: ["W06", "W07"],
  },
  {
    id: "U05",
    number: 5,
    title: "Risk Assessment Methods",
    phase: "application",
    description:
      "Apply structured qualitative and semi-quantitative industrial cyber risk assessment.",
    topicIds: ["T04"],
    weekIds: ["W08"],
  },
  {
    id: "U06",
    number: 6,
    title: "Midterm Checkpoint",
    phase: "assessment",
    description: "Onsite midterm examination.",
    topicIds: ["T01", "T02", "T03", "T04"],
    weekIds: ["W09"],
  },
  {
    id: "U07",
    number: 7,
    title: "Quantitative Risk Analysis",
    phase: "analysis",
    description:
      "Estimate frequency, probability, and loss; use Monte Carlo and sensitivity analysis.",
    topicIds: ["T05"],
    weekIds: ["W10", "W11"],
  },
  {
    id: "U08",
    number: 8,
    title: "Treatment, Defense-in-Depth, and Resilience",
    phase: "application",
    description:
      "Design and evaluate risk-treatment strategies and control effectiveness.",
    topicIds: ["T06"],
    weekIds: ["W12", "W13"],
  },
  {
    id: "U09",
    number: 9,
    title: "Pre-Final Checkpoint",
    phase: "assessment",
    description: "Onsite pre-final examination.",
    topicIds: ["T05", "T06"],
    weekIds: ["W14"],
  },
  {
    id: "U10",
    number: 10,
    title: "Incident Response and Continuity",
    phase: "application",
    description:
      "Respond to industrial cyber incidents within operational and safety constraints.",
    topicIds: ["T07"],
    weekIds: ["W15"],
  },
  {
    id: "U11",
    number: 11,
    title: "Measurement, Strategy, and Communication",
    phase: "analysis",
    description:
      "Measure risk, communicate to stakeholders, and support investment decisions.",
    topicIds: ["T08"],
    weekIds: ["W16"],
  },
  {
    id: "U12",
    number: 12,
    title: "Integrated Project",
    phase: "integration",
    description:
      "Integrate the semester into an applied industrial cyber-risk tool and presentation.",
    topicIds: ["T09"],
    weekIds: ["W17"],
  },
  {
    id: "U13",
    number: 13,
    title: "Final Examination",
    phase: "assessment",
    description: "Onsite final examination.",
    topicIds: ["T01", "T02", "T03", "T04", "T05", "T06", "T07", "T08", "T09"],
    weekIds: ["W18"],
  },
];

/** 18-week Plan of Learning from the Course Guide (authoritative sequence). */
export const weeks: WeekPackage[] = [
  {
    id: "W01",
    number: 1,
    title: "Course Orientation",
    unitId: "U00",
    topicIds: [],
    delivery: "hybrid",
    status: "published",
    overview:
      "Orientation: what the course is about, concepts and skills, tools, and final outcomes. Student materials: discussion slides + learning handouts.",
    learningOutcomes: ["CLO-01"],
    materialIds: [
      "ICRM-W01-PPT01",
      "ICRM-W01-LM01",
      "ICRM-W01-LM02",
      "ICRM-W01-ACT01",
      "ICRM-W01-REV01",
      "ICRM-W01-D01",
      "ICRM-W01-TG01",
    ],
    preparationForNext:
      "Read the terminology handout. Confirm Teams, Excel/Sheets, and a Python notebook path (Jupyter or Colab). Bring one process/system example (work, campus, or shared case) for foundations week.",
    teacherNotes: [
      "Student site shows only discussion slides + learning handouts.",
      "Administer worksheets/quizzes/deliverables face-to-face or remotely outside this website (ACT/REV are teacher-only references).",
      "Use the discussion slide deck (PPT01) in class; optional D01 notes are teacher-only.",
      "Do not begin Module 1 lecture depth this week.",
    ],
  },
  {
    id: "W02",
    number: 2,
    title: "Foundations, Industrial Cyber Risk, and Risk Concepts",
    unitId: "U01",
    topicIds: ["T01"],
    delivery: "online",
    status: "published",
    overview:
      "Topic 1 foundations: industrial vs office cyber risk, building-block chains, criteria, and a scenario risk-model laboratory. Student materials: discussion slides, learning handout, laboratory manual.",
    learningOutcomes: ["CLO-01", "CLO-02", "ILO-T1-01", "ILO-T1-02", "ILO-T1-03", "ILO-T1-04"],
    materialIds: [
      "ICRM-W02-PPT01",
      "ICRM-W02-LM01",
      "ICRM-W02-LAB01",
      "ICRM-W02-ACT01",
      "ICRM-W02-REV01",
      "ICRM-W02-D01",
      "ICRM-W02-TG01",
    ],
    preparationForNext:
      "Finish the Lab 01 workbook. Bring notes on who should own risk acceptance and what makes an asset “critical” for Week 03 governance.",
    teacherNotes: [
      "Student site: discussion slides + learning handout + laboratory manual only.",
      "Enforce scenario chains before L×C scoring in Lab 01.",
      "Guided case / self-check (ACT/REV) are teacher-administered outside the student site.",
      "Keep CyberPHA/attack-path depth for later topics.",
    ],
  },
  {
    id: "W03",
    number: 3,
    title: "Governance, Ownership, Asset Management, and Criticality",
    unitId: "U02",
    topicIds: ["T02"],
    delivery: "online",
    status: "planned",
    overview:
      "Introduce governance, ownership, appetite/tolerance, and industrial asset management with dataset analysis.",
    learningOutcomes: ["CLO-01", "CLO-02", "ILO-T2-01", "ILO-T2-02", "ILO-T2-03"],
    materialIds: [],
  },
  {
    id: "W04",
    number: 4,
    title: "Criticality, Dependencies, and Governance Decisions",
    unitId: "U02",
    topicIds: ["T02"],
    delivery: "onsite",
    status: "planned",
    overview:
      "Deepen dependency modeling and apply governance concepts to industrial risk decisions.",
    learningOutcomes: ["CLO-02", "CLO-04", "ILO-T2-03", "ILO-T2-04"],
    materialIds: [],
  },
  {
    id: "W05",
    number: 5,
    title: "Prelim Examination",
    unitId: "U03",
    topicIds: ["T01", "T02"],
    delivery: "exam",
    status: "planned",
    overview: "Onsite prelim examination covering Units U01–U02.",
    learningOutcomes: ["CLO-01", "CLO-02"],
    materialIds: [],
  },
  {
    id: "W06",
    number: 6,
    title: "Threats, Vulnerabilities, and Cyber-Physical Risk",
    unitId: "U04",
    topicIds: ["T03"],
    delivery: "online",
    status: "planned",
    overview:
      "Analyze threat actors, vulnerabilities, and exposure; prepare cyber-physical scenarios.",
    learningOutcomes: ["CLO-02", "ILO-T3-01", "ILO-T3-02", "ILO-T3-03"],
    materialIds: [],
  },
  {
    id: "W07",
    number: 7,
    title: "Cyber-Physical Consequences, Process Safety, and Barriers",
    unitId: "U04",
    topicIds: ["T03"],
    delivery: "onsite",
    status: "planned",
    overview:
      "Model cyber-to-physical propagation, process-safety implications, and barrier thinking.",
    learningOutcomes: ["CLO-02", "CLO-03", "ILO-T3-03", "ILO-T3-04"],
    materialIds: [],
  },
  {
    id: "W08",
    number: 8,
    title: "Risk Assessment Methods and Attack Analysis",
    unitId: "U05",
    topicIds: ["T04"],
    delivery: "online",
    status: "planned",
    overview:
      "Apply assessment methods; construct attack paths and integrated assessment models.",
    learningOutcomes: ["CLO-02", "CLO-03", "ILO-T4-01", "ILO-T4-02", "ILO-T4-03", "ILO-T4-04"],
    materialIds: [],
  },
  {
    id: "W09",
    number: 9,
    title: "Midterm Examination",
    unitId: "U06",
    topicIds: ["T01", "T02", "T03", "T04"],
    delivery: "exam",
    status: "planned",
    overview: "Onsite midterm examination.",
    learningOutcomes: ["CLO-01", "CLO-02", "CLO-03"],
    materialIds: [],
  },
  {
    id: "W10",
    number: 10,
    title: "Quantitative Risk, Probability, and Uncertainty",
    unitId: "U07",
    topicIds: ["T05"],
    delivery: "online",
    status: "planned",
    overview: "Introduce quantitative estimation of frequency, probability, consequence, and loss.",
    learningOutcomes: ["CLO-03", "ILO-T5-01", "ILO-T5-02"],
    materialIds: [],
  },
  {
    id: "W11",
    number: 11,
    title: "Monte Carlo, Sensitivity, and Decision Analysis",
    unitId: "U07",
    topicIds: ["T05"],
    delivery: "onsite",
    status: "planned",
    overview: "Risk simulation workshop with Monte Carlo and sensitivity analysis.",
    learningOutcomes: ["CLO-03", "CLO-04", "ILO-T5-03", "ILO-T5-04"],
    materialIds: [],
  },
  {
    id: "W12",
    number: 12,
    title: "Risk Treatment and Defense-in-Depth",
    unitId: "U08",
    topicIds: ["T06"],
    delivery: "online",
    status: "planned",
    overview: "Design cybersecurity risk-treatment strategies and defense-in-depth controls.",
    learningOutcomes: ["CLO-03", "ILO-T6-01", "ILO-T6-02"],
    materialIds: [],
  },
  {
    id: "W13",
    number: 13,
    title: "Control Effectiveness, Residual Risk, and Resilience",
    unitId: "U08",
    topicIds: ["T06"],
    delivery: "onsite",
    status: "planned",
    overview: "Refine treatment models; evaluate residual risk and resilience trade-offs.",
    learningOutcomes: ["CLO-03", "CLO-04", "ILO-T6-03", "ILO-T6-04"],
    materialIds: [],
  },
  {
    id: "W14",
    number: 14,
    title: "Pre-Final Examination",
    unitId: "U09",
    topicIds: ["T05", "T06"],
    delivery: "exam",
    status: "planned",
    overview: "Onsite pre-final examination.",
    learningOutcomes: ["CLO-03"],
    materialIds: [],
  },
  {
    id: "W15",
    number: 15,
    title: "Incident Response, Recovery, and Continuity",
    unitId: "U10",
    topicIds: ["T07"],
    delivery: "onsite",
    status: "planned",
    overview: "Incident investigation and tabletop exercise under OT constraints.",
    learningOutcomes: ["CLO-03", "CLO-04", "ILO-T7-01", "ILO-T7-02", "ILO-T7-03", "ILO-T7-04"],
    materialIds: [],
  },
  {
    id: "W16",
    number: 16,
    title: "Risk Metrics, Communication, and Strategy",
    unitId: "U11",
    topicIds: ["T08"],
    delivery: "online",
    status: "planned",
    overview:
      "Develop KRIs, decision-support views, and executive risk communication; run risk decision simulation.",
    learningOutcomes: ["CLO-04", "ILO-T8-01", "ILO-T8-02", "ILO-T8-03", "ILO-T8-04"],
    materialIds: [],
  },
  {
    id: "W17",
    number: 17,
    title: "Integrated Risk Management Project",
    unitId: "U12",
    topicIds: ["T09"],
    delivery: "onsite",
    status: "planned",
    overview: "Final project tool demonstration and presentation.",
    learningOutcomes: ["CLO-01", "CLO-02", "CLO-03", "CLO-04", "ILO-T9-01", "ILO-T9-02", "ILO-T9-03", "ILO-T9-04"],
    materialIds: [],
  },
  {
    id: "W18",
    number: 18,
    title: "Final Examination",
    unitId: "U13",
    topicIds: ["T01", "T02", "T03", "T04", "T05", "T06", "T07", "T08", "T09"],
    delivery: "exam",
    status: "planned",
    overview: "Onsite final examination.",
    learningOutcomes: ["CLO-01", "CLO-02", "CLO-03", "CLO-04"],
    materialIds: [],
  },
];

export const announcements: Announcement[] = [
  {
    id: "ANN-001",
    date: "2026-08-28",
    title: "Course materials site foundation available",
    body: "The centralized PSM-IA602 course materials website is online. Later weeks will be added incrementally.",
    audience: "both",
  },
  {
    id: "ANN-002",
    date: "2026-08-28",
    title: "Week 01 orientation package expanded",
    body: "Week 01 student materials: orientation discussion slides and learning handouts. Worksheets and quizzes are administered by the instructor outside this site.",
    audience: "both",
  },
  {
    id: "ANN-003",
    date: "2026-08-28",
    title: "Week 02 foundations published",
    body: "Topic 1 student materials: discussion slides, learning handout, and Laboratory 01. Guided cases and reviews are teacher-administered outside the student site.",
    audience: "both",
  },
];

export const gradingSystem = {
  midterm: [
    { component: "Conceptual and Practical Assessments", weight: 0.4 },
    { component: "Midterm Technical Assessment", weight: 0.4 },
    { component: "Presentations / Exams", weight: 0.2 },
  ],
  final: [
    { component: "Midterm Grade", weight: 0.4 },
    { component: "Final Practical and Technical Activities", weight: 0.2 },
    { component: "Final Project", weight: 0.3 },
    { component: "Final Project Presentation", weight: 0.1 },
  ],
};

export const technicalRequirements = {
  hardware: ["PC / laptop and/or smartphone capable of text, call, email"],
  software: ["MS Office", "Python & Jupyter", "Google Colab", "PDF reader"],
  materials: ["WiFi connection at home"],
  communication: ["MS Teams"],
};
