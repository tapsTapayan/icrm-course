# Content Guidelines — Student-Facing Materials

Rules for presentations, discussions, learning materials, labs, activities, and reviews.

## Audience and starting point

Write for a general graduate class. Students may have different backgrounds and workplaces. Teach **ground-up** without assuming shared plant or cybersecurity experience.

### Ground-up progression

- Teach from **basics → progressive technical depth**. Everyday language before formal risk vocabulary.  
- Remain **technically adept**, but clear enough that a motivated generalist can follow.  
- Prefer transferable industrial ideas (control of a physical process, safety/uptime, vendor access) over niche specialist deep-dives early on.

### Examples (keep them natural)

- Use concrete examples so ideas stick. **Do not** constantly label industries or reassure the room (“especially for semiconductor students…”, long lists of domains on every page).  
- One clear example is better than a checklist of workplaces. Vary settings quietly across the semester if useful.  
- Shared cases (like Apex) are teaching scaffolds — students may adapt the same structure to their own setting without being told so in every paragraph.

### Do / Don’t (audience)

| Do | Don’t |
|----|--------|
| Define industrial context when first needed | “You already know industrial automation…” |
| Use a concrete example when it teaches the idea | Repeat industry names just to sound inclusive |
| Keep one shared case for labs when helpful | Force every page to list every possible workplace |

## Jargon and technical terms

**Avoid alienating jargon** on slides and flash materials unless one of these is true:

1. **It is the topic of the moment** — the slide/section is introducing the term, and the term is **defined in plain language on the same screen** (or in the immediately preceding sentence).  
2. **It was already taught** — the term was defined in an earlier week’s discussion, presentation, or learning material that students were expected to complete.  
3. **It is a proper name students must recognize for logistics** — e.g., course code `PSM-IA602`, tool names they must install (`MS Teams`, `Excel`), with a short gloss if the name alone is opaque.

### Do

- Prefer everyday industrial language first: *operator screen*, *equipment that records trends*, *vendor remote support*, *programmable controller*.  
- On first use in a week package, write: `HMI (operator screen)` or define in a short body line before bullets.  
- Keep acronyms for curriculum maps / CLO codes only when the plain meaning is also visible (`CLO 1 — Explain…` is fine once “course learning outcomes” has been said).  
- Reuse terms freely **after** they are established in that week’s arc or a prior week.

### Don’t

- Drop standards codes, framework names, or analyst slang as gatekeeping (`IEC 62443`, “CyberPHA”, “flat VLAN”, “heat map”) without a gloss — unless that standard/method is what the class is studying **right now**.  
- Stack unexplained acronyms in one bullet (`ICS, SCADA, PLCs, HMIs`).  
- Use negative “what this is not” lists built from jargon students have not earned yet.  
- Assume students already know IT-security slang (CIA triad, ERP, ransomware pivot) without a one-line gloss on first appearance in the course.

### Presentation and discussion (topic delivery)

**On the student site, the discussion material is the slide deck.** Do not publish a separate discussion document for students.

- One discussion deck per topic week (type `discussion`, slide format).  
- Learning handouts carry deep reading; labs carry procedures.  
- Keep slides topic-focused — not session run-of-show (timing/rounds live in the teacher guide).  
- Quizzes, exams, worksheets, and deliverables are **not** student web materials; teachers administer them outside the site.

### Learning material (handout)

- Flat sections preferred: avoid deep subsection nesting when a simple numbered section will do.  
- Include definitions, worked examples, criteria, and lab prep when needed.

### Laboratory

- Full procedure with what/how/why/expect; sample row; verification; troubleshooting.

## Detail and completeness

**Every student-facing material must be detailed enough that a motivated beginner can follow it without guessing.** Prefer completeness over brevity when the two conflict.

### Required for all types

- State **purpose**, **what success looks like**, and **what to do next**.  
- Define new ideas in plain language before using them in tasks.  
- Include at least one **worked or sample example** students can mirror (multi-domain when relevant).  
- List **common mistakes** or pitfalls where students usually stall.  
- Give **explicit field lists, column headers, scales, or answer shapes** — do not leave structure implied.  
- End with a short **self-check, verification list, or readiness gate** when appropriate.

### By material type

| Type | Completeness bar |
|------|------------------|
| Discussion (slides) | Topic agenda; definition + example per major idea; short next-topic bridge |
| Learning material | Flat sections; explanations; scales; worked example; mistakes; lab prep if needed |
| Laboratory | Prerequisites, criteria, steps, sample row, verification, troubleshooting, submission |
| Teacher guide | Goals, pacing, facilitation, keys for off-site assessments |

### Do / Don’t (completeness)

| Do | Don’t |
|----|--------|
| Spell out spreadsheet columns, score bands, and formulas | “Build a risk model” with no structure |
| Show one filled sample chain or score | Assume students invent the format |
| Explain *why* a step exists | Jump from concept to “submit workbook” |
| Provide a workable example students can mirror | Leave structure implied |

## Forward references

- **Do not** point early materials at future labs, week numbers, or material IDs unless the reader needs that item *right now* (same week package).  
- Say what the tool or skill is for in this course; let later packages introduce Lab 01, Week 03, etc. when students open them.  
- High-level semester maps (topic list, grading, final project shape) are fine in orientation. Week-by-week tool calendars and “see Lab 01” inside tool intros are not.  
- Prefer “when a week requires it” / “each weekly package will say…” over naming a future document.

## Tone

- Invite judgment and shared work; do not sound like a gate.  
- Prefer “how we will work” over “what you will not get.”  
- Prefer **justify / explain with evidence / clear rationale** over repeated **defend / defense / defensible** framing for recommendations and analyses. Keep **defense-in-depth** when teaching layered controls (industry term).  
- Quality checks: phrase as concrete habits, not scolding labels.  
- Welcome beginners and experienced practitioners in the same room — stretch with optional depth, never with shame.

## When revising existing materials

Bump `revision`, note the change in `CONTENT_INDEX.md` / `CHANGELOG.md`, and re-scan for first-use terms that lack a gloss, assumed-background language, **and** incomplete steps (missing examples, headers, criteria, or verification).
