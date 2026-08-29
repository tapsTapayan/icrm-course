"use client";

import { useEffect, useRef, useState } from "react";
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
  const [activeId, setActiveId] = useState<string>(content.sections[0]?.id ?? "");
  const tocRef = useRef<HTMLElement | null>(null);
  const activeLinkRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const nodes = content.sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const top = visible[0]?.target;
        if (top?.id) setActiveId(top.id);
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: [0, 0.1, 0.25],
      },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [content.sections]);

  useEffect(() => {
    const link = activeLinkRef.current;
    const toc = tocRef.current;
    if (!link || !toc) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const pad = 12;
    const linkOffset =
      link.getBoundingClientRect().top - toc.getBoundingClientRect().top + toc.scrollTop;
    const linkBottom = linkOffset + link.offsetHeight;
    const visibleTop = toc.scrollTop;
    const visibleBottom = visibleTop + toc.clientHeight;

    let nextTop: number | null = null;
    if (linkOffset < visibleTop + pad) {
      nextTop = Math.max(0, linkOffset - pad);
    } else if (linkBottom > visibleBottom - pad) {
      nextTop = Math.max(0, linkBottom - toc.clientHeight + pad);
    }
    if (nextTop === null) return;

    toc.scrollTo({
      top: nextTop,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  }, [activeId]);

  return (
    <div className="doc-viewer">
      <nav ref={tocRef} className="doc-toc no-print" aria-label="Table of contents">
        <p className="eyebrow">Contents</p>
        <ol className="doc-toc-list">
          {content.sections.map((s, i) => (
            <li key={s.id}>
              <a
                ref={activeId === s.id ? activeLinkRef : undefined}
                href={`#${s.id}`}
                data-active={activeId === s.id}
                onClick={() => setActiveId(s.id)}
              >
                <span className="doc-toc-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="doc-toc-label">{s.title}</span>
              </a>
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
