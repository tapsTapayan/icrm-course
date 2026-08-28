"use client";

import type { DocumentContent, DocumentSection } from "@/content/types";
import { ContentTableView } from "./ContentTableView";
import { CopyableBlock } from "./CopyableBlock";

function SectionView({ section, depth = 0 }: { section: DocumentSection; depth?: number }) {
  const Heading = depth === 0 ? "h2" : "h3";
  return (
    <section id={section.id} className="material-section" style={{ scrollMarginTop: "5rem" }}>
      <Heading>{section.title}</Heading>
      {section.paragraphs?.map((p) => (
        <p key={p}>{p}</p>
      ))}
      {section.copyBlocks?.map((block, i) => (
        <CopyableBlock key={`${section.id}-copy-${i}`} block={block} />
      ))}
      {section.tables?.map((table, i) => (
        <ContentTableView key={`${section.id}-table-${i}`} table={table} />
      ))}
      {section.bullets ? (
        <ul>
          {section.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      ) : null}
      {section.callout ? (
        <div
          className={`callout ${
            section.callout.tone === "warning"
              ? "callout-warning"
              : section.callout.tone === "tip"
                ? "callout-tip"
                : ""
          }`}
        >
          {section.callout.text}
        </div>
      ) : null}
      {section.subsections?.map((sub) => (
        <SectionView key={sub.id} section={sub} depth={depth + 1} />
      ))}
    </section>
  );
}

export function DocumentViewer({ content }: { content: DocumentContent }) {
  return (
    <div className="doc-viewer">
      <nav className="doc-toc card-surface no-print" aria-label="Table of contents">
        <p className="eyebrow">Contents</p>
        <ol className="doc-toc-list">
          {content.sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`}>{s.title}</a>
            </li>
          ))}
        </ol>
      </nav>

      <article className="doc-page material-prose">
        <p className="eyebrow">{content.meta.id}</p>
        <h1>{content.meta.title}</h1>
        {content.subtitle ? <p className="doc-subtitle">{content.subtitle}</p> : null}
        <hr className="doc-rule" />
        {content.sections.map((section) => (
          <SectionView key={section.id} section={section} />
        ))}
      </article>
    </div>
  );
}
