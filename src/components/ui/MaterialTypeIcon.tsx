import type { MaterialType } from "@/content/types";

const paths: Record<string, string> = {
  discussion:
    "M4 5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5zm3 14h10v-1H7v1z",
  presentation:
    "M4 5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5zm3 14h10v-1H7v1z",
  "learning-material":
    "M6 3h9l3 3v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm8 1.5V7h2.5L14 4.5zM8 11h8v1.5H8V11zm0 3.5h8V16H8v-1.5z",
  laboratory:
    "M9 3h6v2h-1v4.2l4.6 7.4A1.5 1.5 0 0 1 17.3 19H6.7a1.5 1.5 0 0 1-1.3-2.4L10 9.2V5H9V3zm2 2v4.5L7.4 16h9.2L13 9.5V5h-2z",
  activity:
    "M9 4h6v2H9V4zm-3 4h12v2H6V8zm2 4h8v2H8v-2zm1 4h6v2H9v-2z",
  assessment:
    "M7 3h10a1 1 0 0 1 1 1v16l-6-3-6 3V4a1 1 0 0 1 1-1zm1 2v12.1l4-2 4 2V5H8zm2 2h4v1.5h-4V7zm0 3h4v1.5h-4V10z",
  review:
    "M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zm0 2a7 7 0 1 0 0 14 7 7 0 0 0 0-14zm-1 3h2v5h-2V8zm0 6h2v2h-2v-2z",
  resource:
    "M4 6a2 2 0 0 1 2-2h5l2 2h5a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6zm2 0v12h12V8h-5.2L11 6H6z",
  "teacher-guide":
    "M12 3l8 4v5c0 4.4-3.1 8.2-8 9.5C7.1 20.2 4 16.4 4 12V7l8-4zm0 2.2L6 8v4c0 3.3 2.3 6.2 6 7.3 3.7-1.1 6-4 6-7.3V8l-6-2.8z",
};

export function MaterialTypeIcon({
  type,
  className,
}: {
  type: MaterialType | string;
  className?: string;
}) {
  const d = paths[type] ?? paths.resource;
  return (
    <svg
      className={className ?? "type-icon"}
      viewBox="0 0 24 24"
      width="20"
      height="20"
      aria-hidden
      fill="currentColor"
    >
      <path d={d} />
    </svg>
  );
}
