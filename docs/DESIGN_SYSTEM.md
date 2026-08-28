# Design System — ICRM Course Site

## Intent

Professional academic **course materials library**. Low distraction; material viewing is the focus.  
Visual language: industrial steel + signal amber (orientation / Sample PPT), not generic SaaS purple or claymorphism.

## Design direction (2026-08-28 UI pass)

- **Pattern:** Swiss/minimal content library — clear hierarchy, modular grids, one primary CTA per view  
- **Signature:** Current-week dock on home + risk-path rail (`Identify → … → Justify`)  
- **Nav:** Primary = Home / Weeks / Course; secondary under More; mobile menu; skip link; `aria-current`  
- **Scanning:** Breadcrumbs, section headers, materials grouped by type on week pages  

## Color tokens

| Token | Value | Use |
|-------|-------|-----|
| `--ink` | `#0c1222` | Primary text |
| `--ink-soft` | `#2a3447` | Secondary text |
| `--muted` | `#5b6578` | Meta / captions |
| `--paper` / `--paper-2` | `#f3f5f8` / `#e9eef4` | Page background |
| `--surface` | `#ffffff` | Cards, slides, documents |
| `--line` / `--line-soft` | `#c9d3df` / `#dce3ec` | Borders |
| `--steel` / `--steel-mid` / `--steel-soft` | `#0b4f6c` / `#156789` / `#d7e7ef` | Brand / links / accents |
| `--signal` / `--signal-soft` | `#8a4b12` / `#f3e6d8` | Secondary accent (labs, warnings, exam pills) |

## Typography

| Role | Family |
|------|--------|
| Display / headings | Space Grotesk |
| Body | Source Sans 3 |
| Meta / IDs / commands | IBM Plex Mono |

### Material reading rhythm

Applied via `.material-prose` (documents, discussions, labs, activities) and `.slide-prose` (presentations):

| Token | Value | Use |
|-------|-------|-----|
| `--read-size` | `1.0625rem` (~17px) | Material body size |
| `--read-lh` | `1.7` | Body / list line-height |
| `--read-lh-tight` | `1.35` | Headings |
| `--read-measure` | `68ch` | Paragraph / list max width |
| `--read-para-gap` | `1.05em` | Space after paragraphs |
| `--read-list-gap` | `0.55em` | Space between list items |
| `--read-section-gap` | `2.25rem` | Space between major sections |

Site body uses `line-height: 1.65`. Document pages cap at ~`46rem` with comfortable padding.

### Presentation sizing

Slide type scales **only with the slide stage** (CSS container queries). No `rem`/`vw` caps on slide body type.

| Token / element | Behavior |
|-----------------|----------|
| Shell | `.deck-viewer` — toolbar, theater frame, progress, titled thumbs |
| Embedded stage | Width capped by viewport height (`100dvh − chrome`) so the slide stays on-screen |
| Frame | `.deck-frame` — steel gradient theater around the canvas |
| Container | `.slide-stage` (`container-type: size`) |
| Canvas | `.slide-canvas` — `font-size: min(2.55cqi, 3.4cqh)` |
| Title | `1.5em` of canvas base (title/closing: `1.75em`) |
| Gaps | Para `0.8em`; blocks `0.7em`; list items `0.55em` |
| Line height | Body `1.55`; titles `1.2`; list items `1.52` |

Wider/taller stage → larger type. Narrower embedded stage → smaller type. Fullscreen grows because the **stage** grows, not because of viewport units.

## Spacing & interaction

- 8px-based scale (`--space-1` … `--space-6`)  
- Touch targets ≥ 44px on buttons and mobile nav  
- Focus rings via `--focus-ring`  
- Hover transitions ~200ms; `prefers-reduced-motion` respected  

## Layout primitives

| Class / component | Role |
|-------------------|------|
| `PageShell` | Consistent page width + vertical padding |
| `SectionHeader` | Eyebrow + title + description + optional action |
| `Breadcrumbs` | Deep hierarchy orientation |
| `WeekCard` / `MaterialCard` | Interactive scan cards with type icons |

## Viewers

Presentation / document / laboratory / activity viewers retain medium-specific chrome. Long-form viewers share `.material-prose` for paragraph and line spacing; slides use `.slide-prose`.

## Source files

- Tokens & layout: `src/app/globals.css`  
- Docs: this file + `COMPONENT_GUIDE.md`
