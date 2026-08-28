# PSM-IA602 Course Materials Website

Centralized embedded course materials for **Industrial Cybersecurity Risk Management** (PSM-IA602).

This is a viewing and organization platform — not a full LMS. Materials are web-native and opened in presentation-, document-, laboratory-, and activity-style viewers.

## Quick start

```bash
cd icrm-course
cp .env.local.example .env.local   # set TEACHER_PASSWORD
npm install
npm run dev
```

- Student site: http://localhost:3000  
- Teacher area: http://localhost:3000/teacher (password required)

## Documentation

Start with [`docs/PROJECT_GUIDE.md`](docs/PROJECT_GUIDE.md) and [`docs/COURSE_ARCHITECTURE.md`](docs/COURSE_ARCHITECTURE.md).

## Incremental development

Weekly packages are added one week at a time. See [`docs/WEEKLY_WORKFLOW.md`](docs/WEEKLY_WORKFLOW.md).

**Do not rebuild the site when adding a week.** Preserve published materials.
