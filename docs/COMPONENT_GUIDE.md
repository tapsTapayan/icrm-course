# Component Guide

Reusable building blocks. Prefer extending these over one-off page markup.

## Layout

| Component | Path | Role |
|-----------|------|------|
| SiteHeader | `components/layout/SiteHeader.tsx` | Primary nav + mobile menu + skip link |
| SiteFooter | `components/layout/SiteFooter.tsx` | Footer |
| PageShell | `components/layout/PageShell.tsx` | Page width/padding shell |
| SectionHeader | `components/layout/SectionHeader.tsx` | Consistent section titles |
| Breadcrumbs | `components/layout/Breadcrumbs.tsx` | Hierarchy trail |
| WeekCard | `components/layout/WeekCard.tsx` | Week summary link |
| MaterialCard | `components/layout/MaterialCard.tsx` | Material summary link |
| TeacherLogoutButton | `components/layout/TeacherLogoutButton.tsx` | Teacher session end |
| MaterialTypeIcon | `components/ui/MaterialTypeIcon.tsx` | SVG icons by material type |

## Viewers

| Component | Path | Material types |
|-----------|------|----------------|
| MaterialViewer | `components/viewers/MaterialViewer.tsx` | Router to typed viewers |
| PresentationViewer | `components/viewers/PresentationViewer.tsx` | presentation |
| DocumentViewer | `components/viewers/DocumentViewer.tsx` | learning-material, teacher-guide, review |
| LaboratoryViewer | `components/viewers/LaboratoryViewer.tsx` | laboratory |
| ActivityViewer | `components/viewers/ActivityViewer.tsx` | activity |

## Content model

| Module | Path | Role |
|--------|------|------|
| Types | `content/types.ts` | Shared interfaces |
| Course data | `content/course.ts` | Meta, topics, units, weeks |
| Registry | `content/index.ts` | Lookup/search helpers |
| Materials | `content/materials/ICRM-*.ts` | Embedded weekly content |

## Access

| Module | Path | Role |
|--------|------|------|
| Auth (Edge-safe) | `lib/auth.ts` | Password + HMAC session |
| Session helper | `lib/session.ts` | Server cookie check |
| Access rules | `lib/access.ts` | Student visibility |
| Middleware | `middleware.ts` | Protect `/teacher/*` |

## Adding a component

1. Check this guide — extend existing viewer/layout first.  
2. Keep styling on design tokens in `globals.css`.  
3. Document here if it becomes a shared pattern.  
4. Do not create a second competing viewer system.
