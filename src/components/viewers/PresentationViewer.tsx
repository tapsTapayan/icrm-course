"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PresentationContent, SlideBlock } from "@/content/types";

function SlideBody({ slide }: { slide: SlideBlock }) {
  if (slide.layout === "instructor" && slide.image) {
    return (
      <div className="slide-canvas slide-instructor">
        <div className="slide-instructor-head">
          <figure className="slide-instructor-portrait">
            <img src={slide.image.src} alt={slide.image.alt} width={640} height={800} />
          </figure>
          <div className="slide-instructor-identity">
            {slide.eyebrow ? <p className="eyebrow">{slide.eyebrow}</p> : null}
            <h2 className="slide-title">{slide.title}</h2>
            {slide.body?.map((p) => (
              <p key={p} className="slide-instructor-role">
                {p}
              </p>
            ))}
          </div>
        </div>
        {slide.columns ? (
          <div className="slide-figures">
            {slide.columns.map((col) => (
              <div key={col.heading} className="slide-figure">
                <p className="eyebrow">{col.heading}</p>
                <ul className="slide-bullets">
                  {col.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : null}
        {slide.callout ? <div className="callout slide-callout">{slide.callout}</div> : null}
        {slide.note ? <p className="slide-note">{slide.note}</p> : null}
      </div>
    );
  }

  return (
    <div className="slide-canvas">
      {slide.eyebrow ? <p className="eyebrow">{slide.eyebrow}</p> : null}
      <h2 className="slide-title">{slide.title}</h2>

      <div className="slide-prose">
        {slide.body?.map((p) => (
          <p key={p}>{p}</p>
        ))}

        {slide.bullets ? (
          <ul className="slide-bullets">
            {slide.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        ) : null}

        {slide.columns ? (
          <div className="slide-figures">
            {slide.columns.map((col) => (
              <div key={col.heading} className="slide-figure">
                <p className="eyebrow">{col.heading}</p>
                <ul className="slide-bullets">
                  {col.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : null}

        {slide.callout ? <div className="callout slide-callout">{slide.callout}</div> : null}
        {slide.note ? <p className="slide-note">{slide.note}</p> : null}
      </div>
    </div>
  );
}

export function PresentationViewer({ content }: { content: PresentationContent }) {
  const [index, setIndex] = useState(0);
  const activeThumbRef = useRef<HTMLButtonElement | null>(null);
  const slides = content.slides;
  const slide = slides[index];
  const total = slides.length;
  const progress = total > 0 ? ((index + 1) / total) * 100 : 0;

  const go = useCallback(
    (next: number) => {
      setIndex(Math.max(0, Math.min(total - 1, next)));
    },
    [total],
  );

  const toggleFullscreen = useCallback(() => {
    const el = document.getElementById("slide-stage");
    if (!el) return;
    if (!document.fullscreenElement) void el.requestFullscreen();
    else void document.exitFullscreen();
  }, []);

  useEffect(() => {
    activeThumbRef.current?.scrollIntoView({
      behavior: "smooth",
      inline: "nearest",
      block: "nearest",
    });
  }, [index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        go(index + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(index - 1);
      } else if (e.key === "Home") {
        go(0);
      } else if (e.key === "End") {
        go(total - 1);
      } else if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        toggleFullscreen();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, index, total, toggleFullscreen]);

  if (!slide) return null;

  return (
    <div className="deck-viewer">
      <div className="deck-screen">
        <div className="deck-toolbar no-print">
          <div className="deck-toolbar-meta">
            <p className="deck-toolbar-title">{content.meta.title}</p>
            <p className="deck-toolbar-counter" aria-live="polite">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span className="deck-toolbar-sep">/</span>
              <span>{String(total).padStart(2, "0")}</span>
            </p>
          </div>
          <div className="deck-toolbar-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => go(index - 1)}
              disabled={index === 0}
              aria-label="Previous slide"
            >
              ← Prev
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => go(index + 1)}
              disabled={index >= total - 1}
              aria-label="Next slide"
            >
              Next →
            </button>
            <button type="button" className="btn btn-ghost" onClick={toggleFullscreen}>
              Full screen · F
            </button>
          </div>
        </div>

        <div className="deck-frame">
          <div
            id="slide-stage"
            className="slide-stage"
            data-layout={slide.layout ?? (slide.columns ? "two-column" : "content")}
            tabIndex={0}
            aria-roledescription="slide"
            aria-label={`${slide.title} (${index + 1} of ${total})`}
          >
            <SlideBody slide={slide} />
          </div>
        </div>

        <div
          className="deck-progress no-print"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={total}
          aria-valuenow={index + 1}
          aria-label="Slide progress"
        >
          <div className="deck-progress-bar" style={{ width: `${progress}%` }} />
        </div>

        <div className="thumb-rail no-print" aria-label="Slide thumbnails">
          {slides.map((s, i) => (
            <button
              key={s.id}
              ref={i === index ? activeThumbRef : undefined}
              type="button"
              className="thumb"
              data-active={i === index}
              onClick={() => go(i)}
              title={s.title}
            >
              <span className="thumb-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="thumb-label">{s.title}</span>
            </button>
          ))}
        </div>

        <p className="deck-hint no-print">
          <kbd>←</kbd> <kbd>→</kbd> navigate · <kbd>F</kbd> full screen · <kbd>Home</kbd> / <kbd>End</kbd> jump
        </p>
      </div>

      <div className="deck-print-all" aria-hidden="true">
        <header className="deck-print-cover">
          <p className="eyebrow">{content.meta.id}</p>
          <h1>{content.meta.title}</h1>
          <p>
            {total} slides · PSM-IA602 Industrial Cybersecurity Risk Management
          </p>
        </header>
        {slides.map((s, i) => (
          <section
            key={s.id}
            className="slide-stage slide-print-page"
            data-layout={s.layout ?? (s.columns ? "two-column" : "content")}
          >
            <p className="slide-print-counter">
              {String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </p>
            <SlideBody slide={s} />
          </section>
        ))}
      </div>
    </div>
  );
}
