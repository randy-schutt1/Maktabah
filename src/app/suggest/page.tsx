"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Sparkles, 
  ShieldCheck, 
  BadgeCheck, 
  Eye, 
  CheckCircle2, 
  Users,
  Link as LinkIcon, 
  FileText, 
  User, 
  Tag, 
  Globe, 
  HelpCircle, 
  Mail,
  Scale,
  Compass,
  ArrowRight,
  BookOpen
} from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { Container } from "@/components/site/Container";
import { Input, Textarea, Select } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { getSupabase } from "@/lib/supabase";
import { LANGUAGES } from "@/lib/types";

// 4 pillars for our curation manifesto
const pillars = [
  { 
    title: "Scholarly Authenticity", 
    desc: "We ensure lectures align with classical mainstream Islamic scholarship, emphasizing depth and sound transmission.",
    icon: Compass 
  },
  { 
    title: "Educational Value", 
    desc: "We prioritize structured series, comprehensive courses, seerah chronologies, and deep-dive thematic talks.",
    icon: BookOpen 
  },
  { 
    title: "Community Sourced", 
    desc: "Sourced by dedicated learners, our catalog represents the collective discovery of beneficial ilm (knowledge).",
    icon: Users 
  },
  { 
    title: "Clarity & Quality", 
    desc: "We filter for high production quality (clear audio/video) and cohesive, distraction-free lecturing style.",
    icon: Scale 
  },
];

export default function SuggestPage() {
  const [form, setForm] = useState({
    url: "",
    title: "",
    speaker: "",
    topic: "",
    language: "English",
    notes: "",
    email: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!form.url) {
      setError("URL is required.");
      return;
    }
    setSubmitting(true);
    const sb = getSupabase();
    const { error: err } = await sb.from("content_suggestions").insert({
      url: form.url,
      suggested_title: form.title || null,
      suggested_speaker: form.speaker || null,
      suggested_topic: form.topic || null,
      language: form.language || null,
      notes: form.notes || null,
      submitter_email: form.email || null,
      status: "new",
    });
    setSubmitting(false);
    if (err) {
      setError(err.message);
      return;
    }
    setSubmitted(true);
  }

  function resetForm() {
    setForm({
      url: "",
      title: "",
      speaker: "",
      topic: "",
      language: "English",
      notes: "",
      email: "",
    });
    setSubmitted(false);
  }

  return (
    <SiteShell>
      {/* Hero Header Area with subtle flanking arches */}
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-cream via-cream to-paper/30 py-12 md:py-16">
        {/* Left Arch Decoration */}
        <div className="hidden lg:block absolute left-6 xl:left-12 top-1/2 -translate-y-1/2 w-40 xl:w-48 h-[240px] select-none pointer-events-none opacity-85">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero_arch_left.png" alt="" className="w-full h-full object-contain filter drop-shadow-lg" />
        </div>
        
        {/* Right Arch Decoration */}
        <div className="hidden lg:block absolute right-6 xl:right-12 top-1/2 -translate-y-1/2 w-40 xl:w-48 h-[240px] select-none pointer-events-none opacity-85">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero_arch_right.png" alt="" className="w-full h-full object-contain filter drop-shadow-lg" />
        </div>

        <Container className="relative z-10 text-center max-w-3xl">
          <span className="text-xs font-bold text-forest uppercase tracking-widest leading-none mb-2 block">
            Expand the Repository
          </span>
          <h1 className="serif text-4xl md:text-5xl text-ink font-bold leading-tight mb-4">
            Suggest a Resource
          </h1>
          <p className="text-ink-muted text-sm md:text-base leading-relaxed max-w-xl mx-auto">
            Help the Maktabah community grow by recommending beneficial talks, courses, or series. 
            All submissions are carefully audited by our team to maintain classical scholarship standards.
          </p>
        </Container>
      </section>

      <Container className="py-12 md:py-16">
        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-10 md:gap-14 items-start">
          {/* Left Column: Form or Success State */}
          <div>
            {submitted ? (
              <div className="rounded-2xl border border-forest/30 bg-emerald-50/40 backdrop-blur p-8 md:p-12 text-center shadow-lg relative overflow-hidden animate-fade-in">
                {/* Floating gold star decorations */}
                <div className="absolute top-4 right-4 text-gold select-none animate-pulse">★</div>
                <div className="absolute bottom-6 left-6 text-forest opacity-40 select-none">✦</div>
                
                <div className="h-16 w-16 grid place-items-center mx-auto rounded-full bg-forest text-cream mb-6 shadow-md shadow-forest/20 ring-4 ring-forest/10 animate-bounce">
                  <CheckCircle2 size={32} />
                </div>
                
                <h2 className="serif text-3xl font-bold text-forest leading-snug mb-3">
                  JazakAllahu Khayran!
                </h2>
                
                <p className="mt-2 text-ink-muted text-sm leading-relaxed max-w-md mx-auto mb-8 font-medium">
                  We have received your suggestion. Our curators will review the link for scholarship authenticity, 
                  audio quality, and curriculum alignment before cataloging it. Thank you for your support.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={resetForm}
                    className="w-full sm:w-auto px-6 py-2.5 rounded-full text-xs font-bold bg-forest text-cream hover:bg-forest-deep shadow-md shadow-forest/10 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
                  >
                    <Sparkles size={13} />
                    <span>Suggest Another Resource</span>
                  </button>
                  <Link
                    href="/"
                    className="w-full sm:w-auto px-6 py-2.5 rounded-full text-xs font-bold border border-line bg-paper text-ink-muted hover:bg-cream-2 hover:text-forest transition-all hover:scale-[1.02] active:scale-95 inline-flex items-center justify-center"
                  >
                    Return to Home
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} className="rounded-2xl border border-line bg-card p-6 md:p-8 space-y-6 shadow-sm">
                <div className="border-b border-line pb-4">
                  <h3 className="serif text-xl font-bold text-ink mb-1">Resource Details</h3>
                  <p className="text-xs text-ink-muted">
                    Provide as much information as possible to expedite our verification queue.
                  </p>
                </div>

                {/* URL INPUT */}
                <Field label="URL Link" required description="Paste the primary lecture page, YouTube URL, or playlist link.">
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

                {/* SUGGESTED TITLE */}
                <Field label="Suggested Title" description="If known, enter the official title or subject of this talk.">
                  <div className="relative">
                    <FileText className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint w-4 h-4" />
                    <Input
                      placeholder="e.g. Purification of the Soul: The Station of Ihsan"
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      className="pl-9 h-11 rounded-xl"
                    />
                  </div>
                </Field>

                {/* SPEAKER & TOPIC DUAL COLUMN */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Speaker / Teacher" description="Who is delivering this lecture?">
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

                  <Field label="Topic Category" description="Select the closest subject matter.">
                    <div className="relative">
                      <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint w-4 h-4 pointer-events-none" />
                      <Select
                        value={form.topic}
                        onChange={(e) => setForm({ ...form, topic: e.target.value })}
                        className="pl-9 h-11 rounded-xl appearance-none bg-no-repeat"
                      >
                        <option value="">Select a topic</option>
                        {["Tafsir", "Seerah", "Salah & Fiqh", "Tazkiyah (Heart)", "Marriage & Family", "Aqeedah", "Hadith Studies", "Financial Ethics", "Other"].map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </Select>
                    </div>
                  </Field>
                </div>

                {/* LANGUAGE */}
                <Field label="Primary Language" description="Select the spoken language of the lecture.">
                  <div className="relative">
                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint w-4 h-4 pointer-events-none" />
                    <Select
                      value={form.language}
                      onChange={(e) => setForm({ ...form, language: e.target.value })}
                      className="pl-9 h-11 rounded-xl appearance-none"
                    >
                      {LANGUAGES.map((l) => (
                        <option key={l} value={l}>{l}</option>
                      ))}
                    </Select>
                  </div>
                </Field>

                {/* NOTES TEXTAREA */}
                <Field label="Why is this beneficial?" description="Briefly tell us what makes this series or lecture exceptional.">
                  <div className="relative">
                    <HelpCircle className="absolute left-3 top-3 text-ink-faint w-4 h-4" />
                    <Textarea
                      placeholder="E.g. It provides a structured explanation of Aqeedah Tahawiyyah with clear modern examples, highly suitable for university students..."
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      className="pl-9 min-h-24 rounded-xl py-2.5"
                    />
                  </div>
                </Field>

                {/* EMAIL */}
                <Field label="Your Email address" description="Optional. We will only contact you if our curators need more details.">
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

                {error && (
                  <div className="text-xs font-bold text-rose-600 bg-rose-50 border border-rose-200/50 p-3.5 rounded-xl animate-shake">
                    {error}
                  </div>
                )}

                <Button 
                  type="submit" 
                  variant="primary" 
                  size="lg" 
                  disabled={submitting} 
                  className="w-full h-11 rounded-xl font-bold bg-forest text-cream hover:bg-forest-deep shadow-md shadow-forest/15 hover:scale-[1.01] active:scale-95 transition-all inline-flex items-center justify-center gap-2"
                >
                  {submitting ? "Submitting to Queue..." : (
                    <>
                      <Sparkles size={16} /> 
                      <span>Submit to Curation Queue</span>
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>

          {/* Right Column: Curation Manifesto */}
          <aside className="space-y-6 sticky top-20">
            <div className="rounded-2xl border border-line bg-gradient-to-b from-card to-paper/50 p-6 md:p-8 shadow-sm text-center relative overflow-hidden">
              {/* Decorative Background grid/glow */}
              <div className="absolute inset-0 bg-cream/30 opacity-50" />
              
              {/* Premium Shield Logo */}
              <div className="relative z-10 h-16 w-16 mx-auto bg-forest text-gold rounded-full flex items-center justify-center shadow-lg shadow-forest/15 border border-gold/30 mb-5 animate-pulse">
                <ShieldCheck size={32} />
              </div>
              
              <h3 className="relative z-10 serif text-2xl font-bold text-ink mb-2">
                Curation Manifesto
              </h3>
              
              <p className="relative z-10 text-xs text-ink-muted leading-relaxed max-w-sm mx-auto mb-6">
                Maktabah is an academic harbor. We enforce strict editorial policies to maintain intellectual integrity, 
                eliminating echo chambers, polemics, and unverified content.
              </p>
              
              <div className="border-t border-line/60 pt-4 text-left">
                <span className="text-[10px] font-bold text-forest uppercase tracking-widest block mb-4">
                  Our Four Pillars of Quality:
                </span>
                
                <ul className="space-y-5">
                  {pillars.map((p, idx) => (
                    <li key={p.title} className="flex gap-3">
                      <div className="h-8 w-8 rounded-lg bg-forest/5 text-forest flex items-center justify-center shrink-0 border border-forest/10 font-bold text-xs mt-0.5">
                        <p.icon size={15} />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-ink leading-tight mb-0.5">
                          {idx + 1}. {p.title}
                        </h4>
                        <p className="text-[11px] text-ink-muted leading-relaxed font-semibold">
                          {p.desc}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            {/* Quick reminder card */}
            <div className="rounded-xl bg-forest/5 border border-forest/10 p-4 flex gap-3 text-xs font-semibold text-forest leading-relaxed">
              <Eye size={16} className="shrink-0 text-forest mt-0.5" />
              <p>
                Suggestions are added in a <span className="underline">needs_review</span> status. Real time imports are restricted to verified contributors.
              </p>
            </div>
          </aside>
        </div>
      </Container>
    </SiteShell>
  );
}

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
