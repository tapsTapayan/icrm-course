# Course Architecture — PSM-IA602

Industrial Cybersecurity Risk Management  
Cebu Institute of Technology – University · CEA · Computer Engineering  
First Semester 2026–2027 · 3 units · 54 hours  
Instructor: Engr. Nash Uriel A. Tapayan

**Authority:** Course Guide. Orientation informs framing. Samples inform lab pedagogy and presentation visuals only.

---

## Course description

This course focuses on the principles and practical application of cybersecurity risk management in industrial and operational technology environments. It examines how cyber threats, vulnerabilities, and system dependencies can affect industrial operations, safety, reliability, continuity, and business performance. Students develop systematic approaches for identifying, assessing, analyzing, quantifying, mitigating, monitoring, communicating, and responding to industrial cybersecurity risks.

## Prerequisites

None. Materials teach **ground-up**; they do not require prior OT, cybersecurity, or plant-floor expertise.

## Course learning outcomes (CLOs)

| ID | Outcome |
|----|---------|
| CLO-01 | Explain and evaluate the principles, concepts, and characteristics of cybersecurity risk management in industrial and OT environments. |
| CLO-02 | Analyze and assess industrial cybersecurity risks by identifying assets, threats, vulnerabilities, attack scenarios, dependencies, cyber-physical consequences, and risk levels. |
| CLO-03 | Develop and apply technical, analytical, and risk-management approaches to quantify, mitigate, monitor, and respond to industrial cybersecurity risks. |
| CLO-04 | Communicate risk-management decisions and practical solutions using evidence-based reasoning appropriate to technical, operational, and management stakeholders. |

## Learning progression

```text
Basics & shared language → Concepts → Technical depth → Application → Analysis → Integration
```

Teaching stance: **technically adept and plain**. Start with everyday explanations; add formal risk vocabulary only after the idea is clear. Use concrete examples; avoid over-labeling industries.

Mapped phases used by website units:

| Phase | Focus |
|-------|--------|
| Foundation | What industrial cyber risk is; vocabulary; decision criteria |
| Understanding | Governance, assets, threats, cyber-physical propagation |
| Application | Assessment methods, treatment design, incident response |
| Analysis | Quantitative/probabilistic models; metrics and strategy |
| Integration | Capstone tool and presentation |
| Assessment | Prelim / Midterm / Pre-final / Final |

## Topics (modules)

See `src/content/course.ts` for full ILO text and subtopics (`T01`–`T09`).

1. Foundations of Industrial Cybersecurity Risk Management  
2. Governance, Asset Management, and Criticality  
3. Threats, Vulnerabilities, and Cyber-Physical Risk  
4. Risk Assessment and Analysis  
5. Quantitative and Probabilistic Analysis  
6. Risk Treatment, Defense-in-Depth, and Resilience  
7. Incident Response, Recovery, and Continuity  
8. Risk Measurement, Communication, and Strategy  
9. Integrated Risk Management Project  

## Weekly sequence (Plan of Learning)

| Week | Unit | Topic(s) | Delivery | Status (site) |
|------|------|----------|----------|----------------|
| W01 | U00 Orientation | — | hybrid | Published |
| W02 | U01 Foundations | T01 | online | Published |
| W03 | U02 Governance | T02 | online | Planned |
| W04 | U02 Governance | T02 | onsite | Planned |
| W05 | U03 Prelim | T01–T02 | exam | Planned |
| W06 | U04 Threats | T03 | online | Planned |
| W07 | U04 Threats | T03 | onsite | Planned |
| W08 | U05 Assessment | T04 | online | Planned |
| W09 | U06 Midterm | T01–T04 | exam | Planned |
| W10 | U07 Quantitative | T05 | online | Planned |
| W11 | U07 Quantitative | T05 | onsite | Planned |
| W12 | U08 Treatment | T06 | online | Planned |
| W13 | U08 Treatment | T06 | onsite | Planned |
| W14 | U09 Pre-final | T05–T06 | exam | Planned |
| W15 | U10 Incident | T07 | onsite | Planned |
| W16 | U11 Strategy | T08 | online | Planned |
| W17 | U12 Project | T09 | onsite | Planned |
| W18 | U13 Final | all | exam | Planned |

## Topic dependencies (high level)

```text
T01 Foundations
  └─► T02 Governance / Assets
        └─► T03 Threats / Cyber-physical
              └─► T04 Assessment
                    ├─► T05 Quantitative
                    │     └─► T06 Treatment / Resilience
                    │           └─► T07 Incident / Continuity
                    │                 └─► T08 Metrics / Strategy
                    └─► T09 Integrated Project (uses T01–T08)
```

## Typical weekly package (student site)

Student-facing materials are only these three:

1. **Discussion (slides)** — the class slide deck for the topic  
2. **Learning material (handout)** — readable notes / terminology / course info  
3. **Laboratory manual** — when a lab is assigned that week  

Quizzes, exams, worksheets, guided cases, self-checks, and other deliverables are **teacher-administered** face-to-face or remotely **outside this website**. Optional teacher copies may exist under teacher login for instructor use only.

Teacher guides remain teacher-only on the site.

## Assessments (course-level)

- Prelim (W05), Midterm (W09), Pre-final (W14), Final (W18) — onsite; administered outside the student materials site  
- Module deliverables and final project tool demonstration/presentation (W17) — administered by the instructor  
- Formative outputs per Plan of Learning — not published as student web packages

## Grading (Course Guide)

**Midterm Grade** = Conceptual & Practical Assessments (40%) + Midterm Technical Assessment (40%) + Presentations/Exams (20%)

**Final Grade** = Midterm Grade (40%) + Final Practical & Technical Activities (20%) + Final Project (30%) + Final Project Presentation (10%)

## Source of truth in code

- `src/content/course.ts` — meta, topics, units, weeks  
- `src/content/materials/*` — embedded materials  
- `docs/CONTENT_INDEX.md` — inventory
