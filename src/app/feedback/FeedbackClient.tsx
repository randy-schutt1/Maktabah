"use client";

import { useState, useEffect, Suspense, createContext, useContext } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Sparkles,
  Flag,
  MessageSquare,
  CheckCircle2,
  Link as LinkIcon,
  FileText,
  User,
  Tag,
  Globe,
  HelpCircle,
  Mail,
} from "lucide-react";
import { Container } from "@/components/site/Container";
import { Input, Textarea, Select } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { getSupabaseBrowser } from "@/lib/supabase-browser";
import { LANGUAGES } from "@/lib/types";

type Mode = "resource" | "improvement" | "issue";

const TABS: { id: Mode; label: string; icon: typeof Sparkles; blurb: string }[] = [
  {
    id: "resource",
    label: "Suggest a Resource",
    icon: Sparkles,
    blurb:
      "Recommend a lecture, series, or course you'd like to see in Maktabah's library.",
  },
  {
    id: "improvement",
    label: "Suggest an Improvement",
    icon: MessageSquare,
    blurb:
      "Have an idea for a feature, a better way to organize content, or anything to make the site more useful? Tell us.",
  },
  {
    id: "issue",
    label: "Report an Issue",
    icon: Flag,
    blurb:
      "Found a broken link, wrong information, or anything that's not working right? Let us know.",
  },
];

function FeedbackInner() {
  const router = useRouter();
  const sp = useSearchParams();
  const initialMode = ((sp.get("type") as Mode) || "resource") as Mode;
  const [mode, setMode] = useState<Mode>(initialMode);

  function setTab(next: Mode) {
    setMode(next);
    const usp = new URLSearchParams(sp.toString());
    usp.set("type", next);
    router.replace(`/feedback?${usp.toString()}`, { scroll: false });
  }

  const active = TABS.find((t) => t.id === mode)!;

  return (
    <>
      <section className="border-b border-line bg-gradient-to-b from-cream via-cream to-paper/30 py-10 md:py-14">
        <Container className="max-w-3xl text-center">
          <span className="text-xs font-bold text-forest uppercase tracking-widest leading-none mb-2 block">
            Talk to us
          </span>
          <h1 className="serif text-3xl md:text-4xl text-ink font-bold leading-tight mb-3">
            Feedback
          </h1>
          <p className="text-ink-muted text-sm md:text-base leading-relaxed max-w-xl mx-auto">
            One place for everything: suggest a resource, propose an improvement,
            or report an issue. Pick the right tab below.
          </p>
        </Container>
      </section>

      <Container className="py-10 md:py-14">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6 rounded-xl border border-line bg-card p-1.5 max-w-2xl mx-auto">
          {TABS.map((t) => {
            const Icon = t.icon;
            const isActive = t.id === mode;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition ${
                  isActive
                    ? "bg-forest text-cream shadow-sm"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                <Icon size={14} />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        <p className="text-sm text-ink-muted text-center max-w-2xl mx-auto mb-8">
          {active.blurb}
        </p>

        <div className="max-w-2xl mx-auto">
          {mode === "resource" && <ResourceForm />}
          {mode === "improvement" && <SiteSuggestionForm category="improvement" />}
          {mode === "issue" && <SiteSuggestionForm category="issue" />}
        </div>
      </Container>
    </>
  );
}

export type FeedbackInitial = {
  userId: string | null;
  email: string;
  name: string;
};

const InitialContext = createContext<FeedbackInitial>({
  userId: null,
  email: "",
  name: "",
});

export function FeedbackClient({ initial }: { initial: FeedbackInitial }) {
  return (
    <InitialContext.Provider value={initial}>
      <Suspense fallback={null}>
        <FeedbackInner />
      </Suspense>
    </InitialContext.Provider>
  );
}

// ── Resource suggestion (writes to content_suggestions) ─────────────────────

function ResourceForm() {
  const initial = useContext(InitialContext);
  const [form, setForm] = useState({
    url: "",
    title: "",
    speaker: "",
    topic: "",
    language: "English",
    notes: "",
    email: initial.email,
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!form.url) return setError("URL is required.");
    setSubmitting(true);
    const sb = getSupabaseBrowser();
    const {
      data: { user },
    } = await sb.auth.getUser();
    const { error: err } = await sb.from("content_suggestions").insert({
      url: form.url,
      suggested_title: form.title || null,
      suggested_speaker: form.speaker || null,
      suggested_topic: form.topic || null,
      language: form.language || null,
      notes: form.notes || null,
      submitter_email: form.email || user?.email || null,
      submitter_user_id: user?.id || null,
      status: "new",
    });
    setSubmitting(false);
    if (err) return setError(err.message);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <Success
        title="JazakAllahu Khayran!"
        body="We have your suggestion. Our curators will review the link before adding it to the library."
        onReset={() => {
          setForm({ url: "", title: "", speaker: "", topic: "", language: "English", notes: "", email: "" });
          setSubmitted(false);
        }}
        resetLabel="Suggest another"
      />
    );
  }

  return (
    <form onSubmit={submit} className="rounded-2xl border border-line bg-card p-6 md:p-8 space-y-6 shadow-sm">
      <Field label="URL Link" required description="Paste the lecture page, YouTube URL, or playlist link.">
        <div className="relative">
          <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint w-4 h-4" />
          <Input
            type="url"
            required
            placeholder="https://www.youtube.com/watch?v=..."
            value={form.url}
            onChange={(e) => setForm({ ...form, url: e.target.value })}
            className="pl-9 h-11 rounded-xl"
          />
        </div>
      </Field>
      <Field label="Suggested Title" description="If known, the official title of this talk.">
        <div className="relative">
          <FileText className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint w-4 h-4" />
          <Input
            placeholder="e.g. Purification of the Soul"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="pl-9 h-11 rounded-xl"
          />
        </div>
      </Field>
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Speaker / Teacher">
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint w-4 h-4" />
            <Input
              placeholder="Shaykh, Ustadh, Imam..."
              value={form.speaker}
              onChange={(e) => setForm({ ...form, speaker: e.target.value })}
              className="pl-9 h-11 rounded-xl"
            />
          </div>
        </Field>
        <Field label="Topic">
          <div className="relative">
            <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint w-4 h-4 pointer-events-none" />
            <Select
              value={form.topic}
              onChange={(e) => setForm({ ...form, topic: e.target.value })}
              className="pl-9 h-11 rounded-xl"
            >
              <option value="">Select a topic</option>
              {["Tafsir", "Seerah", "Salah & Fiqh", "Tazkiyah (Heart)", "Marriage & Family", "Aqeedah", "Hadith Studies", "Financial Ethics", "Other"].map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </Select>
          </div>
        </Field>
      </div>
      <Field label="Primary Language">
        <div className="relative">
          <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint w-4 h-4 pointer-events-none" />
          <Select
            value={form.language}
            onChange={(e) => setForm({ ...form, language: e.target.value })}
            className="pl-9 h-11 rounded-xl"
          >
            {LANGUAGES.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </Select>
        </div>
      </Field>
      <Field label="Why is this beneficial?" description="Briefly tell us what makes this series or lecture exceptional.">
        <div className="relative">
          <HelpCircle className="absolute left-3 top-3 text-ink-faint w-4 h-4" />
          <Textarea
            placeholder="E.g. Structured explanation of Aqeedah Tahawiyyah with clear modern examples..."
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            className="pl-9 min-h-24 rounded-xl py-2.5"
          />
        </div>
      </Field>
      <Field label="Your Email" description="Optional. We may follow up if we need more details.">
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint w-4 h-4" />
          <Input
            type="email"
            placeholder="brother/sister@example.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="pl-9 h-11 rounded-xl"
          />
        </div>
      </Field>
      <ErrorBox error={error} />
      <SubmitButton submitting={submitting} label="Submit suggestion" submittingLabel="Submitting..." />
    </form>
  );
}

// ── Improvement / Issue (writes to site_suggestions) ────────────────────────

function SiteSuggestionForm({ category }: { category: "improvement" | "issue" }) {
  const initial = useContext(InitialContext);
  const [form, setForm] = useState({
    subject: "",
    details: "",
    pageUrl:
      typeof window !== "undefined" &&
      document.referrer &&
      document.referrer.includes(window.location.host)
        ? document.referrer
        : "",
    name: initial.name,
    email: initial.email,
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!form.details.trim()) return setError("Please describe what's on your mind.");
    setSubmitting(true);
    const sb = getSupabaseBrowser();
    const {
      data: { user },
    } = await sb.auth.getUser();
    const { error: err } = await sb.from("site_suggestions").insert({
      category,
      subject: form.subject || null,
      details: form.details,
      page_url: form.pageUrl || null,
      submitter_name: form.name || null,
      submitter_email: form.email || user?.email || null,
      status: "new",
    });
    setSubmitting(false);
    if (err) return setError(err.message);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <Success
        title="Thank you!"
        body={
          category === "issue"
            ? "We've logged the issue and will look into it shortly."
            : "We've received your suggestion. JazakAllahu khayran for helping make Maktabah better."
        }
        onReset={() => {
          setForm({ subject: "", details: "", pageUrl: "", name: "", email: "" });
          setSubmitted(false);
        }}
        resetLabel="Send another"
      />
    );
  }

  const subjectLabel = category === "issue" ? "What's wrong?" : "What would you change?";
  const subjectPlaceholder =
    category === "issue"
      ? "Brief headline of the issue"
      : "Brief headline of your idea";
  const detailsLabel = category === "issue" ? "Details" : "Tell us more";
  const detailsPlaceholder =
    category === "issue"
      ? "What happened? Where? What did you expect?"
      : "Describe how it should work, why it matters, who benefits...";

  return (
    <form onSubmit={submit} className="rounded-2xl border border-line bg-card p-6 md:p-8 space-y-6 shadow-sm">
      <Field label={subjectLabel}>
        <Input
          placeholder={subjectPlaceholder}
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          className="h-11 rounded-xl"
        />
      </Field>
      <Field label={detailsLabel} required>
        <Textarea
          required
          placeholder={detailsPlaceholder}
          value={form.details}
          onChange={(e) => setForm({ ...form, details: e.target.value })}
          className="min-h-32 rounded-xl py-2.5"
        />
      </Field>
      <Field label="Page URL" description="Auto-filled when coming from another page. Edit if you'd like to point us elsewhere.">
        <div className="relative">
          <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint w-4 h-4" />
          <Input
            placeholder="https://maktabah.org/..."
            value={form.pageUrl}
            onChange={(e) => setForm({ ...form, pageUrl: e.target.value })}
            className="pl-9 h-11 rounded-xl"
          />
        </div>
      </Field>
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Your Name">
          <Input
            placeholder="Optional"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="h-11 rounded-xl"
          />
        </Field>
        <Field label="Your Email" description="Optional. So we can follow up if needed.">
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint w-4 h-4" />
            <Input
              type="email"
              placeholder="brother/sister@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="pl-9 h-11 rounded-xl"
            />
          </div>
        </Field>
      </div>
      <ErrorBox error={error} />
      <SubmitButton
        submitting={submitting}
        label={category === "issue" ? "Submit issue report" : "Submit suggestion"}
        submittingLabel="Submitting..."
      />
    </form>
  );
}

// ── Shared sub-components ────────────────────────────────────────────────────

function Field({
  label,
  required,
  description,
  children,
}: {
  label: string;
  required?: boolean;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-bold text-ink uppercase tracking-wider leading-none">
        {label} {required && <span className="text-rose-500 font-bold">*</span>}
      </label>
      {children}
      {description && (
        <p className="text-[10px] text-ink-faint font-semibold leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}

function ErrorBox({ error }: { error: string | null }) {
  if (!error) return null;
  return (
    <div className="text-xs font-bold text-rose-600 bg-rose-50 border border-rose-200/50 p-3.5 rounded-xl">
      {error}
    </div>
  );
}

function SubmitButton({ submitting, label, submittingLabel }: { submitting: boolean; label: string; submittingLabel: string }) {
  return (
    <Button
      type="submit"
      variant="primary"
      size="lg"
      disabled={submitting}
      className="w-full h-11 rounded-xl font-bold"
    >
      {submitting ? submittingLabel : label}
    </Button>
  );
}

function Success({
  title,
  body,
  onReset,
  resetLabel,
}: {
  title: string;
  body: string;
  onReset: () => void;
  resetLabel: string;
}) {
  return (
    <div className="rounded-2xl border border-forest/30 bg-emerald-50/40 backdrop-blur p-8 md:p-12 text-center shadow-lg">
      <div className="h-16 w-16 grid place-items-center mx-auto rounded-full bg-forest text-cream mb-6 shadow-md ring-4 ring-forest/10">
        <CheckCircle2 size={32} />
      </div>
      <h2 className="serif text-3xl font-bold text-forest leading-snug mb-3">{title}</h2>
      <p className="text-ink-muted text-sm leading-relaxed max-w-md mx-auto mb-8 font-medium">{body}</p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          onClick={onReset}
          className="w-full sm:w-auto px-6 py-2.5 rounded-full text-xs font-bold bg-forest text-cream hover:bg-forest-deep shadow-md transition-all flex items-center justify-center gap-2"
        >
          <Sparkles size={13} />
          <span>{resetLabel}</span>
        </button>
        <Link
          href="/"
          className="w-full sm:w-auto px-6 py-2.5 rounded-full text-xs font-bold border border-line bg-paper text-ink-muted hover:bg-cream-2 hover:text-forest transition-all inline-flex items-center justify-center"
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
}
