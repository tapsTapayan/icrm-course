import Link from "next/link";
import type { MaterialMeta } from "@/content/types";
import { statusLabel, typeLabel } from "@/lib/access";
import { MaterialTypeIcon } from "@/components/ui/MaterialTypeIcon";

export function MaterialCard({
  meta,
  href,
}: {
  meta: MaterialMeta;
  href: string;
}) {
  return (
    <Link href={href} className="material-card card-interactive">
      <div className="material-card-icon" aria-hidden>
        <MaterialTypeIcon type={meta.type} />
      </div>
      <div className="material-card-body">
        <div className="material-card-badges">
          <span className="badge">{typeLabel(meta.type)}</span>
          {meta.audience === "teacher" ? (
            <span className="badge badge-signal">Teacher</span>
          ) : (
            <span className="badge badge-muted">{statusLabel(meta.status)}</span>
          )}
        </div>
        <h3 className="material-card-title">{meta.title}</h3>
        <p className="material-card-id">{meta.id}</p>
        {meta.summary ? <p className="material-card-summary">{meta.summary}</p> : null}
        {meta.estimatedMinutes ? (
          <p className="material-card-time">~{meta.estimatedMinutes} min</p>
        ) : null}
      </div>
    </Link>
  );
}
