"use client";

import { useState } from "react";
import { Flag, Share2, Check } from "lucide-react";
import { ReportIssueModal } from "./ReportIssueModal";

export function ContentDetailActions({
  contentItemId,
}: {
  contentItemId: string;
  /** kept in props for back-compat with the page; the duplicate CTA was removed */
  sourceUrl?: string;
}) {
  const [reportOpen, setReportOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  async function share() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.alert("Could not copy link to clipboard.");
    }
  }

  return (
    <>
      <div className="flex flex-wrap gap-3 items-center">
        <button
          onClick={share}
          className="inline-flex items-center gap-2 h-11 px-4 rounded-md border border-line-strong bg-card text-ink text-sm font-medium hover:border-forest/30 hover:text-forest transition"
        >
          {copied ? <Check size={15} /> : <Share2 size={15} />}{" "}
          {copied ? "Copied!" : "Share"}
        </button>
        <button
          onClick={() => setReportOpen(true)}
          className="inline-flex items-center gap-2 text-sm text-ink-muted hover:text-rose ml-auto sm:ml-0 transition"
        >
          <Flag size={14} /> Report an issue
        </button>
      </div>
      {reportOpen && (
        <ReportIssueModal
          contentItemId={contentItemId}
          onClose={() => setReportOpen(false)}
        />
      )}
    </>
  );
}
