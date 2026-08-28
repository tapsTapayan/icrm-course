# Project Guide — ICRM Course Materials Website

## Purpose

Centralized **viewing and organization** platform for PSM-IA602 embedded course materials.  
Not a full LMS. The website *is* the course-material environment.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS v4
- Data-driven content in `src/content/`
- Cookie-authenticated teacher area (`TEACHER_PASSWORD`)

## Repository layout

```text
icrm-course/
├── docs/                  Project documentation (read first in new sessions)
├── references/            Symlinks to Course Guide, samples, orientation
├── src/
│   ├── app/               Routes (student + teacher + auth API)
│   ├── components/        Layout + viewers + reusable UI
│   ├── content/           Course architecture + weekly materials
│   ├── lib/               Auth, access helpers
│   └── middleware.ts      Teacher route protection
└── ...
```

Parent folder also keeps original PDFs and `psm-ia-orientation/`.

## Operating principles

1. Course Guide decides **what** is taught.  
2. Orientation decides **framing**.  
3. Sample lab decides **lab pedagogy**.  
4. Sample PPT decides **presentation look**.  
5. Build foundation once; add weeks incrementally; never rebuild published weeks casually.

## Content voice

Follow `docs/CONTENT_GUIDELINES.md` — especially:

- **Audience:** general graduate class; no assumed OT expertise  
- **Jargon:** define on first use, or only reuse terms already taught  
- **Examples:** concrete and natural; avoid over-labeling industries  
- **Completeness:** detailed enough for beginners — worked examples, explicit fields/scales, verification  
- **Simplicity:** student site = discussion slides + learning handouts + lab manuals only  

## Access model

| Audience | Sees on this website |
|----------|----------------------|
| Student | Discussion slides, learning handouts, laboratory manuals (published/revised) |
| Teacher | All of the above, plus teacher guides and optional assessment drafts for instructor use |

Quizzes, exams, worksheets, and graded deliverables are administered by the instructor face-to-face or remotely **outside** the student site.  

Teacher routes under `/teacher/*` require a valid httpOnly session cookie.  
Teacher-only IDs are blocked on `/materials/*` without auth.

Set in `.env.local`:

```bash
TEACHER_PASSWORD=choose-a-strong-password
TEACHER_SESSION_SECRET=long-random-string
```

Local default password if unset: `icrm-teacher-dev` (change before any shared deployment).

## Adding a week (summary)

Follow `WEEKLY_WORKFLOW.md`. Register materials in `src/content/materials/`, wire IDs into `weeks` in `course.ts` and `src/content/index.ts`, update `CONTENT_INDEX.md`, `CHANGELOG.md`, `DEVELOPMENT_STATUS.md`.

## Commands

```bash
cd icrm-course
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
```

## Related docs

| File | Use |
|------|-----|
| COURSE_ARCHITECTURE.md | Curriculum sequence |
| CONTENT_INDEX.md | Material inventory |
| DESIGN_SYSTEM.md | Visual tokens |
| COMPONENT_GUIDE.md | Component map |
| WEEKLY_WORKFLOW.md | Incremental process |
| DEVELOPMENT_STATUS.md | Current phase |
| CHANGELOG.md | Session history |
| REFERENCE_ANALYSIS.md | Reference file findings |
