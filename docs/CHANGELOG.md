# Changelog

## 2026-08-28

- Analyzed four reference sources (Course Guide, orientation, sample lab manual, sample PPT).
- Created `icrm-course` Next.js foundation (App Router, TypeScript, Tailwind).
- Added `/docs` project documentation set.
- Established course architecture (9 topics, 18 weeks, unit phases) in `src/content/course.ts`.
- Implemented material viewers: presentation, document, laboratory, activity.
- Implemented student and teacher information architecture with cookie-protected teacher area.
- Published Week 01 orientation package (initial): `ICRM-W01-PPT01`, `ICRM-W01-LM01`, `ICRM-W01-ACT01`, `ICRM-W01-TG01`.
- UI/UX pass: clearer nav hierarchy, current-week-first home, breadcrumbs/section shells, type-grouped materials, week map status pills, accessibility (skip link, focus, reduced motion).
- Completed Week 01 package: added `ICRM-W01-D01`, `ICRM-W01-LM02`, `ICRM-W01-REV01`; revised `ICRM-W01-PPT01` (rev 2) and `ICRM-W01-TG01` (rev 2).
- Published Week 02 Topic 1 foundations: `ICRM-W02-PPT01`, `D01`, `LM01`, `LAB01`, `ACT01`, `REV01`, `TG01`. Current week set to W02.
- Expanded discussion depth: `ICRM-W01-D01` and `ICRM-W02-D01` to revision 2 (richer case context, probed rounds, seed scenarios, pitfalls, capture tables).
- Material readability: `.material-prose` / `.slide-prose` reading rhythm (line-height 1.7, paragraph/list gaps, ~68ch measure); applied across document, lab, activity, and presentation viewers.
- Presentation sizing: fluid `cqi` scale with the slide stage (moderate caps); fullscreen fills viewport without an extra type jump.
- Expanded presentations: `ICRM-W01-PPT01` rev 3 and `ICRM-W02-PPT01` rev 2 (more slides, worked examples, criteria, Apex detail, practice gates).
- Added `docs/CONTENT_GUIDELINES.md` (jargon rule); applied plain-language pass to `ICRM-W01-PPT01` and `ICRM-W02-PPT01` (rev 4).
- Pedagogy shift: mixed-cohort, ground-up, multi-industry (no assumed OT expertise). Updated guidelines, architecture, W01/W02 PPT (rev 5), discussions (rev 3), Lab 01 / ACT / LM / TG framing.
- Orientation refocus: W01 PPT rev 6 + LM01/ACT01/REV01/TG01 — course purpose, concepts, skills, tools (what each is and how used), module deliverables, and final project outcomes.
- Completeness pass: CONTENT_GUIDELINES detail bar; expanded W01 LM02/ACT01/REV01/LM01; W02 LM01/LAB01/ACT01/REV01 with worked examples, explicit fields, criteria, answer shapes, and self-check cues.
- Topic-delivery pass: W01/W02 discussions and PPTs stripped of session choreography (rounds/timing/package checklists); facilitation moved to teacher guides; guidelines updated.
- Simplified student package to three types only: discussion slides, learning handouts, laboratory manuals. Activities/reviews/optional D01 notes are teacher-only; assessments administered outside the student site.
- Softened example tone: removed loud industry/inclusivity callouts; examples stay concrete without over-targeting workplaces.
- W02 discussion slides: expanded IT vs industrial with typical attack types, per-type similarity/contrast, and handling priorities.
- Softened pedagogy language: prefer justify / evidence / rationale over repeated “defend / defense” framing (kept defense-in-depth as the control concept). Updated CLO-04, grading labels, path rail, W01–W02 packages, and guidelines.
- Removed Moodle: Teams is the sole communication/submission channel; materials site stays view-only. Updated W01 PPT/LM01, course requirements, assessments page, Lab 01, and teacher guide.
- Reduced forward references in Week 01 orientation (no Lab 01 / week-by-week tool map in tool intros); added CONTENT_GUIDELINES rule.
- Reframed final project as a tangible industry tool (cybersecurity enhancement, innovation, or automation) with risk rationale and live demo — not a written capstone alone.
- Improved non-fullscreen slide viewer: viewport-fit stage, steel theater frame, unified toolbar, progress bar, titled thumbs.
- Added Download PDF on all material pages (print-to-PDF); discussion decks export all slides. Improved document/lab bullet markers and document TOC.
- Lab manuals and Topic 1 handout: scales, headers, samples, and troubleshooting now render as tables; shared ContentTable type/viewer support.
