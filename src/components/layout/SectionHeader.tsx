import type { ReactNode } from "react";
import Link from "next/link";

export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  as = "h2",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: { href: string; label: string };
  as?: "h1" | "h2";
}) {
  const Heading = as;
  return (
    <div className="section-header">
      <div className="section-header-copy">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <Heading className={as === "h1" ? "page-title" : "section-title"}>{title}</Heading>
        {description ? <p className="section-desc">{description}</p> : null}
      </div>
      {action ? (
        <Link href={action.href} className="btn btn-secondary section-header-action">
          {action.label}
        </Link>
      ) : null}
    </div>
  );
}
