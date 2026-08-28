"use client";

import { useState } from "react";
import type { CopyBlock } from "@/content/types";

export function CopyableBlock({ block }: { block: CopyBlock }) {
  const [copied, setCopied] = useState(false);

  return (
    <div className="copy-block">
      <div className="copy-block-bar">
        <p className="copy-block-label">{block.label ?? "Copy into spreadsheet"}</p>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(block.text);
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1800);
            } catch {
              setCopied(false);
            }
          }}
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="copy-block-text" tabIndex={0}>
        {block.text}
      </pre>
    </div>
  );
}
