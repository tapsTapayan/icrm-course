import type { ReactNode } from "react";

export function PageShell({
  children,
  width = "default",
}: {
  children: ReactNode;
  width?: "default" | "wide" | "narrow";
}) {
  const max =
    width === "wide" ? "1240px" : width === "narrow" ? "820px" : "var(--max)";
  return (
    <div className="page-shell" style={{ ["--page-max" as string]: max }}>
      {children}
    </div>
  );
}
