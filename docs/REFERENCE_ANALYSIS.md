# Reference Analysis — PSM-IA602

Analyzed 2026-08-28 for the Industrial Cybersecurity Risk Management course materials website.

## Hierarchy (do not invert)

| Reference | Role |
|-----------|------|
| Course Guide (`PSM-IA602-Course-Guide.docx.pdf`) | **What** the course must teach |
| Orientation (`psm-ia-orientation/`) | **How** the course is framed and introduced |
| Sample Lab Manual (`Sample Lab Manual.pdf`) | **How** labs teach and guide |
| Sample PPT Template (`Sample PPT Template.pdf`) | **How** presentations look |

---

## 1. Course Guide (authority)

**Source:** 4-page official course guide, CIT–U CEA CpE.

### Identity
- Code: PSM-IA602
- Title: Industrial Cybersecurity Risk Management
- Credits: 3 · Hours: 54 · Term: First Semester 2026–2027
- Instructor: Engr. Nash Uriel A. Tapayan
- Pre/co-requisites: None

### Course description (summary)
Principles and practical application of cybersecurity risk management in industrial/OT environments; systematic identify–assess–analyze–quantify–mitigate–monitor–communicate–respond; conceptual + hands-on modeling/simulation/design/case/AI-assisted work; students apply existing industrial automation knowledge.

### CLOs
1. Explain & evaluate industrial cyber risk-management principles/concepts/characteristics
2. Analyze & assess assets, threats, vulnerabilities, scenarios, dependencies, cyber-physical consequences, risk levels
3. Develop & apply approaches to quantify, mitigate, monitor, respond
4. Communicate evidence-based decisions to technical/operational/management stakeholders

### Topics (9) with ILOs
1. Foundations of Industrial Cybersecurity Risk Management
2. Governance, Asset Management, and Criticality
3. Threats, Vulnerabilities, and Cyber-Physical Risk
4. Risk Assessment and Analysis
5. Quantitative and Probabilistic Analysis
6. Risk Treatment, Defense-in-Depth, and Resilience
7. Incident Response, Recovery, and Continuity
8. Risk Measurement, Communication, and Strategy *(listed twice in guide as “Topic 8”; orientation correctly splits Integrated Project as Module 9)*
9. Integrated Industrial Cybersecurity Risk Management Project

### Plan of Learning (18 weeks) — authoritative sequence
| Week | Topic | Focus |
|------|-------|-------|
| 1 | Orientation | Orientation |
| 2 | T1 | Foundations, risk concepts, modeling, consequences, uncertainty |
| 3–4 | T2 | Governance, assets, criticality, dependencies |
| 5 | — | Prelim exam |
| 6–7 | T3 | Threats, cyber-physical risk, process safety, barriers |
| 8 | T4 | Assessment methods, attack paths |
| 9 | — | Midterm |
| 10–11 | T5 | Quantitative risk, Monte Carlo, sensitivity |
| 12–13 | T6 | Treatment, defense-in-depth, residual risk, resilience |
| 14 | — | Pre-final |
| 15 | T7 | Incident response / tabletop |
| 16 | T8 | Metrics, KRIs, communication, strategy |
| 17 | T9 | Integrated project demo/presentation |
| 18 | — | Final exam |

### Delivery / policies
- MADE4Learners AP5.1 Hybrid Onsite (≥50% onsite; ≥60% of online synchronous; major exams & long quizzes onsite)
- Tools: MS Office, Python & Jupyter, Google Colab; Teams
- Absences ≤20% of onsite sessions; medical certificate rules
- Grading: MG and FA formulas as documented in COURSE_ARCHITECTURE.md

---

## 2. Orientation presentation (framing)

**Source:** `psm-ia-orientation/` web slide deck (not more authoritative than the Course Guide).

### Useful framing adopted
- IT/OT bridge and risk lens visual language
- Learning cycle: Concept → Demo → Apply → Challenge → Deliverable → Justify
- Nine-module map aligning to Course Guide topics
- Hybrid 8 online / 8 onsite emphasis (shape, not a locked calendar)
- Design philosophy: applied risk management, not re-teaching automation
- Visual identity: steel `#0b4f6c`, signal `#8a4b12`, Space Grotesk / Source Sans 3 / IBM Plex Mono

### Not treated as authority for
- Inventing requirements absent from the Course Guide
- Overriding the 18-week Plan of Learning

---

## 3. Sample Laboratory Manual (pedagogy only)

**Source:** CamScanner PDF (45 image pages). Subject matter is IC design / Cadence Virtuoso — **do not copy content**.

### Instructional philosophy to reproduce
1. **Title + Introduction** before procedures (why tools/concepts matter)
2. **Numbered learning objectives**
3. **Procedures in Parts** with numbered steps
4. Each step: actionable instruction → figure/screenshot → caption for verification
5. Highlight UI paths, commands, and critical inputs
6. Brief **why / bridge** paragraphs between parts
7. **Notes/callouts** for tool tips without breaking conceptual flow
8. **Checkpoint questions** that force interpretation, not only button-clicking
9. Verification against expected figures/results; troubleshooting mindset

### Lab component mapping for this course
Use the same structure for OT/risk labs (Python models, assessment worksheets, tabletops), not IC CAD steps.

---

## 4. Sample PPT Template (visual only)

**Source:** 28-slide “Electronics Fundamentals for Microprocessors” deck — **do not copy content or slide sequence**.

### Visual / layout cues adopted (adapted to web + orientation palette)
- Institutional chrome (course code, prepared-by / instructor line)
- Clear title hierarchy; one idea per slide when possible
- Concept → analogy/intuition → application pattern
- Diagram-friendly open space; accent color for emphasis
- Clean white slide field with restrained accent (mapped to steel/signal)

### Presentation instructional structure
Driven by course architecture and weekly learning outcomes — not by the sample’s electronics topic order.

---

## Implications for the website

- Data model: 18 weeks, 9 topics, units by learning phase, material IDs `ICRM-W##-TYPE##`
- Viewers: presentation / document / laboratory / activity
- Access: student vs teacher with real auth for teacher-only guides/keys
- Incremental publish: Week 01 published first; others planned slots
