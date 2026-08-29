"use client";

export function DownloadPdfButton({
  fileName,
  label = "Download PDF",
  mode = "document",
}: {
  fileName: string;
  label?: string;
  /** Deck mode: landscape 16:9 pages that match the on-screen slide stage. */
  mode?: "document" | "deck";
}) {
  return (
    <button
      type="button"
      className="btn btn-secondary"
      onClick={() => {
        const previousTitle = document.title;
        document.title = fileName;
        const root = document.documentElement;
        if (mode === "deck") root.classList.add("print-deck");

        const restore = () => {
          document.title = previousTitle;
          root.classList.remove("print-deck");
          window.removeEventListener("afterprint", restore);
        };
        window.addEventListener("afterprint", restore);
        window.print();
      }}
    >
      {label}
    </button>
  );
}
