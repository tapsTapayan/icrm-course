import type { MaterialContent } from "@/content/types";
import { PresentationViewer } from "./PresentationViewer";
import { DocumentViewer } from "./DocumentViewer";
import { LaboratoryViewer } from "./LaboratoryViewer";
import { ActivityViewer } from "./ActivityViewer";

function isPresentation(m: MaterialContent): m is Extract<MaterialContent, { slides: unknown }> {
  return "slides" in m;
}

function isLab(m: MaterialContent): m is Extract<MaterialContent, { procedure: unknown }> {
  return "procedure" in m;
}

function isActivity(m: MaterialContent): m is Extract<MaterialContent, { tasks: unknown }> {
  return "tasks" in m;
}

function isDocument(m: MaterialContent): m is Extract<MaterialContent, { sections: unknown }> {
  return "sections" in m;
}

export function MaterialViewer({ content }: { content: MaterialContent }) {
  if (isPresentation(content)) return <PresentationViewer content={content} />;
  if (isLab(content)) return <LaboratoryViewer content={content} />;
  if (isActivity(content)) return <ActivityViewer content={content} />;
  if (isDocument(content)) return <DocumentViewer content={content} />;
  return <p>Unsupported material format.</p>;
}
