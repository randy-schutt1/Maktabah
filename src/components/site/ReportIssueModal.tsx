"use client";

import { useState } from "react";
import { AlertTriangle, X, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Textarea, Input } from "@/components/ui/Input";
import { getSupabase } from "@/lib/supabase";

const REASONS = [
  { value: "broken_link", label: "Broken link" },
  { value: "wrong_speaker", label: "Wrong speaker" },
  { value: "wrong_topic", label: "Wrong topic" },
  { value: "inaccurate_description", label: "Inaccurate description" },
  { value: "duplicate", label: "Duplicate" },
  { value: "content_concern", label: "Content concern" },
  { value: "copyright_concern", label: "Copyright concern" },
  { value: "other", label: "Other" },
];

export function ReportIssueModal({
  contentItemId,
  onClose,
}: {
  contentItemId: string;
  onClose: () => void;
}) {
  const [reason, setReason] = useState("");
  const [details, setDetails] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!reason) {
      setError("Please choose a reason.");
      return;
    }
    setSubmitting(true);
    setError(null);
    const sb = getSupabase();
    const { error: err } = await sb.from("content_flags").insert({
      content_item_id: contentItemId,
      issue_type: reason,
      details: details || null,
      reporter_email: email || null,
      status: "new",
    });
    setSubmitting(false);
    if (err) {
      setError(err.message);
      return;
    }
    setSubmitted(true);
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink/40 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg rounded-2xl bg-card border border-line shadow-2xl">
        <div className="px-6 py-5 flex items-center justify-between border-b border-line">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 grid place-items-center rounded-full bg-amber-50 text-amber">
              <AlertTriangle size={18} />
            </div>
            <div>
              <h3 className="serif text-xl text-ink">Report an Issue</h3>
              <p className="text-xs text-ink-muted">
                Help us keep Maktabah accurate by telling us about a concern.
              </p>
            </div>
          </div>
          <button onClick={onClose} className="text-ink-muted hover:text-ink">
            <X size={18} />
          </button>
        </div>

        {submitted ? (
          <div className="px-6 py-10 text-center">
            <div className="h-12 w-12 grid place-items-center mx-auto rounded-full bg-forest-faint text-forest mb-3">
              <CheckCircle2 size={22} />
            </div>
            <div className="serif text-lg text-ink">JazakAllahu Khayran.</div>
            <p className="text-sm text-ink-muted mt-1 max-w-sm mx-auto">
              Your report has been received. Our team will review it and take appropriate action if
              needed.
            </p>
            <Button onClick={onClose} variant="primary" className="mt-5">
              Close
            </Button>
          </div>
        ) : (
          <form onSubmit={submit} className="px-6 py-5 space-y-5">
            <div>
              <div className="font-medium text-sm text-ink mb-2">
                1. What type of issue are you reporting?
              </div>
              <div className="grid grid-cols-2 gap-2">
                {REASONS.map((r) => (
                  <label
                    key={r.value}
                    className={`flex items-center gap-2 px-3 py-2 rounded-md border text-sm cursor-pointer transition ${
                      reason === r.value
                        ? "border-forest bg-forest-faint text-forest"
                        : "border-line hover:border-forest/30"
                    }`}
                  >
                    <input
                      type="radio"
                      name="reason"
                      value={r.value}
                      checked={reason === r.value}
                      onChange={() => setReason(r.value)}
                      className="accent-forest"
                    />
                    {r.label}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label className="font-medium text-sm text-ink mb-2 block">
                2. Additional details (optional)
              </label>
              <Textarea
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Please provide any additional information that may help us understand the issue."
              />
            </div>
            <div>
              <label className="font-medium text-sm text-ink mb-2 block">
                3. Your email (optional)
              </label>
              <Input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="you@example.com"
              />
              <p className="text-xs text-ink-faint mt-1">
                We&apos;ll only use this to follow up if needed.
              </p>
            </div>
            {error && (
              <div className="text-sm text-rose bg-rose-50 px-3 py-2 rounded-md border border-rose/20">
                {error}
              </div>
            )}
            <Button type="submit" variant="primary" size="lg" disabled={submitting} className="w-full">
              {submitting ? "Submitting..." : "Submit Report"}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
