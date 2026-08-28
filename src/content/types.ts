/**
 * Shared content model for Industrial Cybersecurity Risk Management (PSM-IA602).
 * Weekly packages are data-driven; viewers render from these structures.
 */

export type MaterialStatus =
  | "planned"
  | "in-development"
  | "ready-for-review"
  | "published"
  | "revised"
  | "archived";

export type MaterialType =
  | "discussion"
  | "presentation"
  | "learning-material"
  | "laboratory"
  | "activity"
  | "assessment"
  | "review"
  | "resource"
  | "teacher-guide";

export type Audience = "student" | "teacher" | "both";

export type DeliveryMode = "online" | "onsite" | "hybrid" | "exam";

export interface LearningOutcomeRef {
  id: string; // e.g. CLO-01, ILO-T1-01
  text: string;
}

export interface MaterialMeta {
  id: string; // e.g. ICRM-W01-PPT01
  title: string;
  type: MaterialType;
  weekId: string; // e.g. W01
  unitId?: string;
  discussionId?: string;
  audience: Audience;
  status: MaterialStatus;
  learningOutcomes: string[];
  dependencies: string[];
  route: string;
  revision: number;
  revisedAt?: string;
  summary?: string;
  estimatedMinutes?: number;
}

export interface SlideBlock {
  id: string;
  title: string;
  /** HTML-safe slide body as React-ready structured content */
  layout?: "title" | "content" | "two-column" | "diagram" | "section" | "closing" | "instructor";
  eyebrow?: string;
  body?: string[];
  bullets?: string[];
  callout?: string;
  note?: string;
  columns?: { heading: string; items: string[] }[];
  /** Optional portrait / figure (public path), used by instructor layout */
  image?: { src: string; alt: string };
}

export interface PresentationContent {
  meta: MaterialMeta;
  slides: SlideBlock[];
}

export interface ContentTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

/** Plain text students can copy into Sheets/Excel (usually one label per line, or tab-separated headers). */
export interface CopyBlock {
  label?: string;
  text: string;
}

export interface DocumentSection {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  tables?: ContentTable[];
  copyBlocks?: CopyBlock[];
  callout?: { tone: "info" | "warning" | "tip"; text: string };
  subsections?: DocumentSection[];
}

export interface DocumentContent {
  meta: MaterialMeta;
  subtitle?: string;
  sections: DocumentSection[];
}

export interface LabProcedureStep {
  number: number;
  title: string;
  what: string;
  how?: string;
  why?: string;
  expect?: string;
  commands?: string[];
  warning?: string;
}

export interface LabContent {
  meta: MaterialMeta;
  purpose: string;
  learningOutcomes: string[];
  estimatedDuration: string;
  background: DocumentSection[];
  prerequisites: string[];
  requirements: {
    software?: string[];
    equipment?: string[];
    environment?: string[];
    files?: string[];
  };
  preparation: string[];
  procedure: {
    part: string;
    steps: LabProcedureStep[];
  }[];
  verification: string[];
  expectedResults: string[];
  troubleshooting: { symptom: string; cause: string; fix: string }[];
  discussion: string[];
  submission: string[];
  checkpointQuestions?: string[];
}

export interface ActivityContent {
  meta: MaterialMeta;
  purpose: string;
  learningOutcomes: string[];
  scenario?: string;
  instructions: string[];
  tasks: { id: string; prompt: string; hints?: string[] }[];
  expectedOutput: string[];
  evaluationCriteria?: string[];
}

export interface AssessmentContent {
  meta: MaterialMeta;
  instructions: string[];
  items: { id: string; prompt: string; points?: number }[];
  teacherNotes?: string[];
}

export type MaterialContent =
  | PresentationContent
  | DocumentContent
  | LabContent
  | ActivityContent
  | AssessmentContent;

export interface WeekPackage {
  id: string; // W01
  number: number;
  title: string;
  unitId: string;
  topicIds: string[];
  delivery: DeliveryMode;
  status: MaterialStatus;
  overview: string;
  learningOutcomes: string[];
  materialIds: string[];
  preparationForNext?: string;
  teacherNotes?: string[];
}

export interface UnitDefinition {
  id: string;
  number: number;
  title: string;
  phase:
    | "foundation"
    | "understanding"
    | "application"
    | "analysis"
    | "integration"
    | "assessment";
  description: string;
  topicIds: string[];
  weekIds: string[];
}

export interface TopicDefinition {
  id: string;
  number: number;
  title: string;
  ilos: LearningOutcomeRef[];
  subtopics: string[];
}

export interface CourseMeta {
  code: string;
  title: string;
  creditUnits: number;
  totalHours: number;
  term: string;
  instructor: string;
  college: string;
  department: string;
  prerequisites: string;
  corequisites: string;
  description: string;
  clos: LearningOutcomeRef[];
  currentWeekId: string;
}

export interface Announcement {
  id: string;
  date: string;
  title: string;
  body: string;
  audience: Audience;
}
