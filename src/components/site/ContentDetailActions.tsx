"use client";

import { useState, useEffect } from "react";
import { Flag, Share2, Check, ThumbsUp, ThumbsDown } from "lucide-react";
import { ReportIssueModal } from "./ReportIssueModal";
import { getSupabaseBrowser } from "@/lib/supabase-browser";

function getStoredVote(contentItemId: string): "like" | "dislike" | null {
  if (typeof window === "undefined") return null;
  const savedVote = localStorage.getItem(`maktabah_vote_${contentItemId}`);
  return savedVote === "like" || savedVote === "dislike" ? savedVote : null;
}

export function ContentDetailActions({
  contentItemId,
}: {
  contentItemId: string;
  /** kept in props for back-compat with the page; the duplicate CTA was removed */
  sourceUrl?: string;
}) {
  const [reportOpen, setReportOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  
  // Like/Dislike state
  const [userVote, setUserVote] = useState<"like" | "dislike" | null>(() =>
    getStoredVote(contentItemId)
  );
  const [isVoting, setIsVoting] = useState(false);

  useEffect(() => {
    // Track 'view' event once per session
    const alreadyViewed = sessionStorage.getItem(`maktabah_view_${contentItemId}`);
    if (!alreadyViewed) {
      const sb = getSupabaseBrowser();
      sb.from("content_view_events")
        .insert({
          content_item_id: contentItemId,
          event_type: "view",
        })
        .then(({ error }) => {
          if (!error) {
            sessionStorage.setItem(`maktabah_view_${contentItemId}`, "true");
          }
        });
    }
  }, [contentItemId]);

  async function handleVote(type: "like" | "dislike") {
    if (userVote || isVoting) return;
    setIsVoting(true);
    try {
      const sb = getSupabaseBrowser();
      const { error } = await sb.from("content_view_events").insert({
        content_item_id: contentItemId,
        event_type: type,
      });
      if (!error) {
        localStorage.setItem(`maktabah_vote_${contentItemId}`, type);
        setUserVote(type);
      } else {
        console.error("Error submitting vote:", error.message);
      }
    } catch (err) {
      console.error("Voting failed:", err);
    } finally {
      setIsVoting(false);
    }
  }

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
      <div className="flex flex-wrap gap-4 items-center mt-4">
        <button
          onClick={share}
          className="inline-flex items-center gap-2 h-11 px-4 rounded-md border border-line-strong bg-card text-ink text-sm font-medium hover:border-forest/30 hover:text-forest transition cursor-pointer active:scale-95"
        >
          {copied ? <Check size={15} /> : <Share2 size={15} />}{" "}
          {copied ? "Copied!" : "Share"}
        </button>

        {/* Thumbs up & Down premium rating */}
        <div className="flex items-center gap-1 border border-line-strong bg-card rounded-md p-1 h-11">
          <button
            onClick={() => handleVote("like")}
            disabled={userVote !== null || isVoting}
            className={`flex items-center justify-center gap-2 px-3.5 h-full rounded text-sm font-medium transition cursor-pointer ${
              userVote === "like"
                ? "bg-forest-faint text-forest border border-forest/15"
                : userVote === "dislike"
                ? "text-ink-muted/40 cursor-not-allowed"
                : "text-ink hover:text-forest hover:bg-forest-faint/30 active:scale-95"
            }`}
            title={userVote ? "You already voted" : "Helpful / Beneficial"}
          >
            <ThumbsUp size={15} className={userVote === "like" ? "fill-forest" : ""} />
            <span>Beneficial</span>
          </button>
          <div className="w-[1px] h-5 bg-line-strong" />
          <button
            onClick={() => handleVote("dislike")}
            disabled={userVote !== null || isVoting}
            className={`flex items-center justify-center gap-2 px-3 h-full rounded text-sm font-medium transition cursor-pointer ${
              userVote === "dislike"
                ? "bg-rose-50 text-rose border border-rose/20"
                : userVote === "like"
                ? "text-ink-muted/40 cursor-not-allowed"
                : "text-ink-muted hover:text-rose hover:bg-rose-50/50 active:scale-95"
            }`}
            title={userVote ? "You already voted" : "Not helpful / Unclear"}
          >
            <ThumbsDown size={15} className={userVote === "dislike" ? "fill-rose" : ""} />
          </button>
        </div>

        <button
          onClick={() => setReportOpen(true)}
          className="inline-flex items-center gap-2 text-sm text-ink-muted hover:text-rose ml-auto sm:ml-0 transition cursor-pointer"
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
