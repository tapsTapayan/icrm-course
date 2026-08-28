import type { ActivityContent } from "@/content/types";

export function ActivityViewer({ content }: { content: ActivityContent }) {
  return (
    <article className="doc-page material-prose">
      <p className="eyebrow">{content.meta.id} · Activity worksheet</p>
      <h1>{content.meta.title}</h1>

      <section className="material-section">
        <h2>Purpose</h2>
        <p>{content.purpose}</p>
      </section>

      <section className="material-section">
        <h2>Learning outcomes</h2>
        <ul>
          {content.learningOutcomes.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      </section>

      {content.scenario ? (
        <section className="material-section">
          <h2>Context / scenario</h2>
          <div className="callout">{content.scenario}</div>
        </section>
      ) : null}

      <section className="material-section">
        <h2>Instructions</h2>
        <ol>
          {content.instructions.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ol>
      </section>

      <section className="material-section">
        <h2>Tasks</h2>
        {content.tasks.map((task, idx) => (
          <div key={task.id} className="activity-task">
            <p className="eyebrow">Task {idx + 1}</p>
            <p>{task.prompt}</p>
            {task.hints?.length ? (
              <p style={{ color: "var(--muted)", fontSize: "0.95rem" }}>
                Hint: {task.hints.join(" ")}
              </p>
            ) : null}
            <div className="response-area">Write your response here (print or copy to your notes).</div>
          </div>
        ))}
      </section>

      <section className="material-section">
        <h2>Expected output</h2>
        <ul>
          {content.expectedOutput.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      </section>

      {content.evaluationCriteria?.length ? (
        <section className="material-section">
          <h2>Evaluation criteria</h2>
          <ul>
            {content.evaluationCriteria.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
