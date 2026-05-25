"use client";

import { useState } from "react";
import { Sparkles, ShieldCheck, BadgeCheck, Eye, CheckCircle2, Users } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { Container } from "@/components/site/Container";
import { Input, Textarea, Select } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { getSupabase } from "@/lib/supabase";
import { LANGUAGES } from "@/lib/types";

const promises = [
  { icon: Eye, text: "Not automatically published" },
  { icon: Users, text: "Community contributions" },
  { icon: BadgeCheck, text: "Quality & trust first" },
  { icon: ShieldCheck, text: "Maktabah's khayrun" },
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

  return (
    <SiteShell>
      <Container className="py-12">
        <div className="grid lg:grid-cols-[1.5fr_1fr] gap-10">
          <div>
            <h1 className="serif text-4xl text-ink mb-3">Suggest a Resource</h1>
            <p className="text-ink-muted mb-8 max-w-xl">
              Help the Maktabah community grow our library by suggesting beneficial resources.
            </p>

            {submitted ? (
              <div className="rounded-2xl border border-forest/20 bg-forest-faint p-8 text-center">
                <div className="h-12 w-12 grid place-items-center mx-auto rounded-full bg-forest text-cream mb-3">
                  <CheckCircle2 size={22} />
                </div>
                <h2 className="serif text-2xl text-forest">JazakAllahu Khayran.</h2>
                <p className="mt-2 text-ink-muted max-w-md mx-auto">
                  Your suggestion will be reviewed before being added. We appreciate your contribution
                  to the Maktabah community.
                </p>
              </div>
            ) : (
              <form onSubmit={submit} className="rounded-2xl border border-line bg-card p-6 md:p-8 space-y-5">
                <p className="text-sm text-ink-muted">
                  Please share the details of the resource you would like to suggest. Our team will
                  review it before adding it to the library.
                </p>

                <Field label="URL" required>
                  <Input
                    type="url"
                    required
                    placeholder="https://www.youtube.com/watch?v=..."
                    value={form.url}
                    onChange={(e) => setForm({ ...form, url: e.target.value })}
                  />
                  <p className="text-xs text-ink-faint mt-1">
                    Paste the link to the lecture, talk, or series.
                  </p>
                </Field>

                <Field label="Suggested Title">
                  <Input
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="e.g. The Purification of the Heart"
                  />
                </Field>

                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Speaker / Source">
                    <Input
                      value={form.speaker}
                      onChange={(e) => setForm({ ...form, speaker: e.target.value })}
                      placeholder="Shaykh / Ustadh / Imam..."
                    />
                  </Field>
                  <Field label="Topic">
                    <Select
                      value={form.topic}
                      onChange={(e) => setForm({ ...form, topic: e.target.value })}
                    >
                      <option value="">Select a topic</option>
                      {["Tafsir", "Seerah", "Salah", "Tazkiyah", "Marriage", "Aqeedah", "Hadith Explanation", "Other"].map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </Select>
                  </Field>
                </div>

                <Field label="Language">
                  <Select
                    value={form.language}
                    onChange={(e) => setForm({ ...form, language: e.target.value })}
                  >
                    {LANGUAGES.map((l) => (
                      <option key={l} value={l}>{l}</option>
                    ))}
                  </Select>
                </Field>

                <Field label="Why is this resource beneficial?">
                  <Textarea
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Share a brief description of why you think this resource would benefit the Maktabah community."
                  />
                </Field>

                <Field label="Your Email (optional)">
                  <Input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                  />
                  <p className="text-xs text-ink-faint mt-1">
                    We&apos;ll only contact you if we need clarification.
                  </p>
                </Field>

                {error && (
                  <div className="text-sm text-rose bg-rose-50 px-3 py-2 rounded-md border border-rose/20">
                    {error}
                  </div>
                )}

                <Button type="submit" variant="primary" size="lg" disabled={submitting} className="w-full">
                  {submitting ? "Submitting..." : (
                    <>
                      <Sparkles size={16} /> Submit Suggestion
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>

          <aside className="space-y-5">
            <div className="rounded-2xl border border-line bg-paper p-6">
              <div className="h-10 w-10 grid place-items-center rounded-full bg-forest-faint text-forest mb-3">
                <ShieldCheck size={20} />
              </div>
              <h3 className="serif text-xl text-ink mb-2">Suggestions are reviewed before being added</h3>
              <p className="text-sm text-ink-muted">
                Every suggestion is carefully reviewed by our team to ensure it meets our quality
                and trust standards.
              </p>
            </div>
            <ul className="rounded-2xl border border-line bg-card p-4 divide-y divide-line">
              {promises.map((p) => (
                <li key={p.text} className="flex items-center gap-3 py-3 px-2">
                  <div className="h-8 w-8 grid place-items-center rounded-full bg-forest-faint text-forest">
                    <p.icon size={15} />
                  </div>
                  <span className="text-sm text-ink">{p.text}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Container>
    </SiteShell>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-ink mb-1.5">
        {label} {required && <span className="text-rose">*</span>}
      </label>
      {children}
    </div>
  );
}
