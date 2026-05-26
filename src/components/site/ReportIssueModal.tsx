"use client";

import { useState } from "react";
import { 
  AlertTriangle, 
  X, 
  CheckCircle2, 
  Link2Off, 
  UserX, 
  Tag, 
  FileWarning, 
  Copy, 
  ShieldAlert, 
  Copyright, 
  HelpCircle,
  Mail,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Textarea, Input } from "@/components/ui/Input";
import { getSupabaseBrowser } from "@/lib/supabase-browser";

const REASONS = [
  { value: "broken_link", label: "Broken embed / link doesn't play", icon: Link2Off },
  { value: "wrong_speaker", label: "Incorrect speaker affiliation", icon: UserX },
  { value: "wrong_topic", label: "Misclassified topic / category", icon: Tag },
  { value: "inaccurate_description", label: "Inaccurate summary or details", icon: FileWarning },
  { value: "duplicate", label: "Duplicate lecture already exists", icon: Copy },
  { value: "content_concern", label: "Scholarly concern / sensitive content", icon: ShieldAlert },
  { value: "copyright_concern", label: "Copyright or DMCA concern", icon: Copyright },
  { value: "other", label: "Other issue not listed above", icon: HelpCircle },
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

  const maxChars = 500;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!reason) {
      setError("Please choose an issue type.");
      return;
    }
    setSubmitting(true);
    setError(null);
    const sb = getSupabaseBrowser();
    const {
      data: { user },
    } = await sb.auth.getUser();
    const { error: err } = await sb.from("content_flags").insert({
      content_item_id: contentItemId,
      issue_type: reason,
      details: details || null,
      reporter_email: email || user?.email || null,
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
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink/50 backdrop-blur-md p-4 overflow-y-auto">
      <div className="relative w-full max-w-lg rounded-2xl bg-card border border-line shadow-2xl overflow-hidden my-8 animate-scale">
        
        {/* Modal Header */}
        <div className="px-6 py-5 flex items-center justify-between border-b border-line bg-paper/60 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 grid place-items-center rounded-xl bg-amber-50 text-amber border border-amber-200/40 shadow-sm animate-pulse">
              <AlertTriangle size={20} />
            </div>
            <div>
              <h3 className="serif text-xl font-bold text-ink leading-tight">Report an Issue</h3>
              <p className="text-xs text-ink-muted leading-relaxed font-semibold">
                Help us preserve the accuracy and scholarly rigor of Maktabah.
              </p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="h-8 w-8 rounded-full border border-line-strong hover:border-ink/20 flex items-center justify-center text-ink-muted hover:text-ink transition hover:scale-105 active:scale-95 bg-card"
          >
            <X size={15} />
          </button>
        </div>

        {submitted ? (
          /* Success Screen */
          <div className="px-6 py-12 text-center animate-fade-in">
            <div className="h-16 w-16 grid place-items-center mx-auto rounded-full bg-forest text-cream mb-5 shadow-lg shadow-forest/20 ring-4 ring-forest/10 animate-bounce">
              <CheckCircle2 size={32} />
            </div>
            <h4 className="serif text-2xl font-bold text-forest mb-2">JazakAllahu Khayran!</h4>
            <p className="text-sm text-ink-muted max-w-sm mx-auto leading-relaxed mb-6 font-medium">
              We have flagged this resource for verification. Our administrative curators will investigate 
              and make any necessary corrections.
            </p>
            <Button 
              onClick={onClose} 
              variant="primary" 
              className="px-8 py-2.5 rounded-full font-bold bg-forest text-cream hover:bg-forest-deep shadow-md shadow-forest/10 hover:scale-[1.02] active:scale-95 transition-all"
            >
              Close Window
            </Button>
          </div>
        ) : (
          /* Form Content */
          <form onSubmit={submit} className="px-6 py-6 space-y-6 max-h-[75vh] overflow-y-auto custom-scrollbar">
            
            {/* 1. ISSUE SELECTION */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-ink uppercase tracking-wider leading-none">
                1. What is the nature of the issue? <span className="text-rose-500 font-bold">*</span>
              </label>
              
              <div className="space-y-2 max-h-60 overflow-y-auto pr-1 custom-scrollbar">
                {REASONS.map((r) => {
                  const isChecked = reason === r.value;
                  return (
                    <button
                      key={r.value}
                      type="button"
                      onClick={() => setReason(r.value)}
                      className={`w-full flex items-center justify-between p-3 rounded-xl border text-sm text-left transition-all duration-300 ${
                        isChecked
                          ? "border-forest bg-forest/[0.02] text-forest shadow-sm"
                          : "border-line bg-card hover:border-forest/40 hover:bg-cream-2/30 text-ink-muted"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`h-8 w-8 rounded-lg flex items-center justify-center transition-colors ${
                          isChecked ? "bg-forest/10 text-forest" : "bg-paper text-ink-faint border border-line-strong"
                        }`}>
                          <r.icon size={15} />
                        </div>
                        <span className={`font-semibold ${isChecked ? "text-forest" : ""}`}>{r.label}</span>
                      </div>
                      
                      {/* Custom Radio Button Circle */}
                      <div className={`w-4.5 h-4.5 rounded-full border flex items-center justify-center shrink-0 transition-all ${
                        isChecked ? "border-forest bg-forest text-cream" : "border-line-strong bg-paper"
                      }`}>
                        {isChecked && <div className="w-1.5 h-1.5 rounded-full bg-cream animate-scale" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. DESCRIPTION TEXTAREA */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-ink uppercase tracking-wider leading-none">
                2. Explain the details <span className="text-ink-faint font-medium font-sans italic">(optional)</span>
              </label>
              <div className="relative">
                <Textarea
                  value={details}
                  maxLength={maxChars}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Tell us exactly what is wrong so we can fix it quickly (e.g. video is down, or correct speaker is Shaykh Suleiman at 02:40)..."
                  className="pl-3.5 pr-14 min-h-24 rounded-xl py-2.5 resize-none"
                />
                <div className="absolute bottom-2.5 right-3 text-[9px] font-bold text-ink-faint bg-paper border border-line-strong px-1.5 py-0.5 rounded select-none">
                  {details.length}/{maxChars}
                </div>
              </div>
            </div>

            {/* 3. EMAIL ADDRESS */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-ink uppercase tracking-wider leading-none">
                3. Your Email address <span className="text-ink-faint font-medium font-sans italic">(optional)</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint w-4 h-4" />
                <Input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="you@example.com"
                  className="pl-10 h-11 rounded-xl"
                />
              </div>
              <p className="text-[10px] text-ink-faint font-semibold leading-relaxed">
                We will only use this if our verification team needs clarification.
              </p>
            </div>

            {error && (
              <div className="text-xs font-bold text-rose-600 bg-rose-50 border border-rose-200/50 p-3 rounded-xl animate-shake">
                {error}
              </div>
            )}

            {/* Bottom Actions */}
            <div className="flex gap-3 border-t border-line/60 pt-5">
              <button
                type="button"
                onClick={onClose}
                className="w-1/3 h-11 rounded-xl text-xs font-bold border border-line bg-paper text-ink-muted hover:bg-cream-2 transition-all hover:scale-[1.02] active:scale-95 inline-flex items-center justify-center"
              >
                Cancel
              </button>
              <Button 
                type="submit" 
                variant="primary" 
                disabled={submitting} 
                className="flex-1 h-11 rounded-xl font-bold bg-forest text-cream hover:bg-forest-deep shadow-md shadow-forest/15 hover:scale-[1.02] active:scale-95 transition-all inline-flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    <span>Submitting Flag...</span>
                  </>
                ) : (
                  <span>Submit Flagged Report</span>
                )}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
