import Link from "next/link";
import type { WeekPackage } from "@/content/types";
import { statusLabel } from "@/lib/access";

export function WeekCard({
  week,
  href,
  compact = false,
}: {
  week: WeekPackage;
  href: string;
  compact?: boolean;
}) {
  const published = week.status === "published" || week.status === "revised";
  return (
    <Link
      href={href}
      className={`week-card card-interactive ${published ? "is-open" : "is-planned"}`}
    >
      <div className="week-card-top">
        <span className="week-card-num">
          W{String(week.number).padStart(2, "0")}
        </span>
        <span className={`badge ${published ? "" : "badge-muted"}`}>
          {statusLabel(week.status)}
        </span>
      </div>
      <h3 className="week-card-title">{week.title}</h3>
      {!compact ? (
        <p className="week-card-overview">{week.overview}</p>
      ) : null}
      <p className="week-card-meta">
        <span>{week.delivery}</span>
        <span aria-hidden>·</span>
        <span>{week.materialIds.length} materials</span>
      </p>
    </Link>
  );
}
