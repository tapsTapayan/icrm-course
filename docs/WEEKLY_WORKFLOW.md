# Weekly Workflow

Repeatable process for future Cursor Agent sessions.

```text
Review Course Architecture
        ↓
Review Previous Relevant Content
        ↓
Plan Current Week
        ↓
Develop Embedded Materials
        ↓
Apply Design System
        ↓
Integrate into Website
        ↓
Validate
        ↓
Update Documentation
        ↓
Publish
```

## Checklist when developing Week N

1. Read `docs/COURSE_ARCHITECTURE.md`  
2. Read `docs/CONTENT_INDEX.md` and `docs/DEVELOPMENT_STATUS.md`  
3. Inspect `src/content/course.ts` week entry and prior week materials  
4. Review relevant reference (Course Guide / sample lab / sample PPT visuals)  
4b. Apply `docs/CONTENT_GUIDELINES.md` (ground-up; plain language; multi-industry; **student package = slides + handout + lab only**)  
5. Create `src/content/materials/ICRM-W##-*.ts` files with stable IDs  
6. Register in `src/content/index.ts` material registry  
7. Attach IDs to `weeks[].materialIds` and set week `status`  
8. Verify student vs teacher audience (`discussion` / `learning-material` / `laboratory` for students)  
9. Run `npm run build` (or `npm run dev` smoke test)  
10. Update CONTENT_INDEX, CHANGELOG, DEVELOPMENT_STATUS  

## Rules

- Do **not** regenerate previous published weeks  
- Do **not** redesign the whole site  
- Do **not** change material IDs after publication without recording a revision  
- Prefer smallest diff that integrates the new week  
- Follow `docs/CONTENT_GUIDELINES.md` (student site stays simple: slides, handouts, labs)  
- Quizzes, exams, worksheets, and deliverables are administered **outside** the student site  
