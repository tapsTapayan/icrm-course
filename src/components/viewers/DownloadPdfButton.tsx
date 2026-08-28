"use client";

export function DownloadPdfButton({
  fileName,
  label = "Download PDF",
}: {
  fileName: string;
  label?: string;
}) {
  return (
    <button
      type="button"
      className="btn btn-secondary"
      onClick={() => {
        const previousTitle = document.title;
        document.title = fileName;
        const restore = () => {
          document.title = previousTitle;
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
