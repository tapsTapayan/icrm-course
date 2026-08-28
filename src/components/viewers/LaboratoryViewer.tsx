import type { LabContent } from "@/content/types";
import { ContentTableView } from "./ContentTableView";
import { CopyableBlock } from "./CopyableBlock";

function BackgroundSection({
  section,
}: {
  section: LabContent["background"][number];
}) {
  return (
    <div id={section.id} className="lab-background-block">
      <h3>{section.title}</h3>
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
        <BackgroundSection key={sub.id} section={sub} />
      ))}
    </div>
  );
}

export function LaboratoryViewer({ content }: { content: LabContent }) {
  return (
    <article className="doc-page material-prose" style={{ maxWidth: "52rem" }}>
      <p className="eyebrow">{content.meta.id} · Laboratory manual</p>
      <h1 style={{ color: "var(--steel)" }}>{content.meta.title}</h1>

      <section className="material-section">
        <h2>Laboratory information</h2>
        <p>
          <strong>Purpose.</strong> {content.purpose}
        </p>
        <p>
          <strong>Estimated duration.</strong> {content.estimatedDuration}
        </p>
        <p className="eyebrow">Learning outcomes</p>
        <ul>
          {content.learningOutcomes.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      </section>

      <section className="material-section">
        <h2>Background</h2>
        {content.background.map((s) => (
          <BackgroundSection key={s.id} section={s} />
        ))}
      </section>

      <section className="material-section">
        <h2>Prerequisites</h2>
        <ul>
          {content.prerequisites.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </section>

      <section className="material-section">
        <h2>Requirements</h2>
        {content.requirements.software ? (
          <>
            <p className="eyebrow">Software</p>
            <ul>
              {content.requirements.software.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </>
        ) : null}
        {content.requirements.equipment ? (
          <>
            <p className="eyebrow">Equipment</p>
            <ul>
              {content.requirements.equipment.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </>
        ) : null}
        {content.requirements.environment ? (
          <>
            <p className="eyebrow">Environment</p>
            <ul>
              {content.requirements.environment.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </>
        ) : null}
        {content.requirements.files ? (
          <>
            <p className="eyebrow">Files / resources</p>
            <ul>
              {content.requirements.files.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </>
        ) : null}
      </section>

      <section className="material-section">
        <h2>Preparation</h2>
        <ol>
          {content.preparation.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ol>
      </section>

      <section className="material-section">
        <h2>Procedure</h2>
        {content.procedure.map((part) => (
          <div key={part.part}>
            <h3 style={{ color: "var(--signal)" }}>{part.part}</h3>
            {part.steps.map((step) => (
              <div key={`${part.part}-${step.number}`} className="lab-step">
                <p className="lab-step-num">
                  Step {step.number} — {step.title}
                </p>
                <p>
                  <strong>What to do.</strong> {step.what}
                </p>
                {step.how ? (
                  <p>
                    <strong>How.</strong> {step.how}
                  </p>
                ) : null}
                {step.why ? (
                  <p>
                    <strong>Why.</strong> {step.why}
                  </p>
                ) : null}
                {step.expect ? (
                  <p>
                    <strong>What should happen.</strong> {step.expect}
                  </p>
                ) : null}
                {step.commands?.length ? (
                  <pre className="command-block">{step.commands.join("\n")}</pre>
                ) : null}
                {step.warning ? <div className="callout callout-warning">{step.warning}</div> : null}
              </div>
            ))}
          </div>
        ))}
      </section>

      <section className="material-section">
        <h2>Verification</h2>
        <ul>
          {content.verification.map((v) => (
            <li key={v}>{v}</li>
          ))}
        </ul>
      </section>

      <section className="material-section">
        <h2>Expected results</h2>
        <ul>
          {content.expectedResults.map((v) => (
            <li key={v}>{v}</li>
          ))}
        </ul>
      </section>

      <section className="material-section">
        <h2>Troubleshooting</h2>
        <ContentTableView
          table={{
            caption: "Common symptoms, causes, and fixes",
            headers: ["Symptom", "Likely cause", "Fix"],
            rows: content.troubleshooting.map((t) => [t.symptom, t.cause, t.fix]),
          }}
        />
      </section>

      <section className="material-section">
        <h2>Discussion / debrief</h2>
        <ol>
          {content.discussion.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ol>
      </section>

      {content.checkpointQuestions?.length ? (
        <section className="material-section">
          <h2>Checkpoint questions</h2>
          <ol>
            {content.checkpointQuestions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ol>
        </section>
      ) : null}

      <section className="material-section">
        <h2>Required output / submission</h2>
        <ol>
          {content.submission.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </section>
    </article>
  );
}
