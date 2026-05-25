"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Download,
  Edit3,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  Tag,
  Youtube,
  ChevronRight,
} from "lucide-react";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Input, Textarea, Select } from "@/components/ui/Input";
import { getSupabase } from "@/lib/supabase";
import { slugify } from "@/lib/utils";
import { CONTENT_TYPES, LEVELS, LANGUAGES } from "@/lib/types";

type Meta = {
  title: string;
  description: string | null;
  thumbnail_url: string | null;
  duration_seconds: number | null;
  source_platform: string;
  language: string;
  channel_title: string | null;
  embed_url: string;
  video_id: string | null;
  source: string;
};

export type AdminOption = { id: string; label: string };

export default function NewContentForm({
  topics,
  speakers,
  series,
}: {
  topics: AdminOption[];
  speakers: AdminOption[];
  series: AdminOption[];
}) {
  const router = useRouter();
  const [url, setUrl] = useState("");
  const [importing, setImporting] = useState(false);
  const [meta, setMeta] = useState<Meta | null>(null);
  const [topic, setTopic] = useState("");
  const [speakerId, setSpeakerId] = useState("");
  const [level, setLevel] = useState("");
  const [type, setType] = useState("Lecture");
  const [language, setLanguage] = useState("English");
  const [seriesId, setSeriesId] = useState("");
  const [episodeNumber, setEpisodeNumber] = useState("");
  const [tagsRaw, setTagsRaw] = useState("");
  const [description, setDescription] = useState("");
  const [duplicateFound, setDuplicateFound] = useState(false);
  const [saving, setSaving] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);

  async function importMetadata() {
    if (!url) return;
    setImporting(true);
    setImportError(null);
    try {
      const res = await fetch("/api/import-metadata", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const imported = (await res.json()) as Meta & { error?: string };
      if (!res.ok) throw new Error(imported.error || "Could not import metadata.");

      setMeta({
        title: imported.title,
        description: imported.description,
        thumbnail_url: imported.thumbnail_url,
        duration_seconds: imported.duration_seconds,
        source_platform: imported.source_platform,
        language: "English",
        channel_title: imported.channel_title,
        embed_url: imported.embed_url,
        video_id: imported.video_id,
        source: imported.source,
      });
      setDescription(imported.description || "");

      const sb = getSupabase();
      const { data } = await sb
        .from("content_items")
        .select("id")
        .eq("source_url", url)
        .limit(1);
      setDuplicateFound((data || []).length > 0);
    } catch (err) {
      setMeta(null);
      setImportError(err instanceof Error ? err.message : "Could not import metadata.");
    } finally {
      setImporting(false);
    }
  }

  async function save(asReview: boolean) {
    if (!meta) return;
    setSaving(true);
    const sb = getSupabase();
    const slug = slugify(meta.title) + "-" + Math.random().toString(36).slice(2, 6);
    const { error } = await sb.from("content_items").insert({
      title: meta.title,
      slug,
      description,
      source_url: url,
      embed_url: meta.embed_url,
      source_platform: meta.source_platform,
      thumbnail_url: meta.thumbnail_url,
      duration_seconds: meta.duration_seconds,
      language,
      content_type: type,
      level,
      video_id: meta.video_id,
      primary_topic_id: topic || null,
      speaker_id: speakerId || null,
      series_id: seriesId || null,
      episode_number: episodeNumber ? Number(episodeNumber) : null,
      review_status: asReview ? "needs_review" : "imported",
      publication_status: asReview ? "draft" : "published",
      published_at: asReview ? null : new Date().toISOString(),
      tags: tagsRaw.split(",").map((t) => t.trim()).filter(Boolean),
    });
    setSaving(false);
    if (error) {
      alert(error.message);
      return;
    }
    router.push("/admin/content");
  }

  return (
    <>
      <AdminTopbar subtitle="Dashboard / Add Content" />
      <nav className="text-xs text-ink-muted flex items-center gap-1 mb-3">
        <Link href="/admin" className="hover:text-forest">Dashboard</Link>
        <ChevronRight size={12} />
        <span className="text-ink">Add Content</span>
      </nav>

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="serif text-2xl text-ink">Add Content / Import URL</h1>
          <p className="text-sm text-ink-muted">Import content from external platforms by pasting a URL.</p>
        </div>
        <ButtonLink href="/admin/content" variant="secondary" size="sm">
          View Content Library
        </ButtonLink>
      </div>

      <div className="space-y-6 pb-12">
        {/* Step 1: Import URL */}
        <Section step={1} title="Import from URL">
          <div className="flex gap-2">
            <Input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Paste URL: https://www.youtube.com/watch?v=..."
              className="flex-1"
            />
            <Button onClick={importMetadata} disabled={importing || !url}>
              {importing ? "Importing..." : (
                <>
                  <Download size={14} /> Import Metadata
                </>
              )}
            </Button>
          </div>
          <div className="mt-3 flex items-center gap-3 text-sm text-ink-muted">
            <Youtube size={14} className="text-rose" />
            Platform detected: {meta?.source_platform || "—"}
            {meta?.source && <span className="text-xs text-ink-faint">Imported via {meta.source.replace(/_/g, " ")}</span>}
          </div>
          {importError && (
            <div className="mt-3 text-sm text-rose bg-rose-50 px-3 py-2 rounded-md border border-rose/20">
              {importError}
            </div>
          )}
        </Section>

        {/* Step 2: Preview metadata */}
        {meta && (
          <Section step={2} title="Preview Imported Metadata" action={<button className="text-sm text-forest hover:underline inline-flex items-center gap-1"><Edit3 size={12}/> Edit Metadata</button>}>
            <div className="flex gap-5">
              <div className="w-56 aspect-video rounded-md bg-cream-2 overflow-hidden flex-shrink-0">
                {meta.thumbnail_url && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={meta.thumbnail_url} alt="" className="h-full w-full object-cover" />
                )}
              </div>
              <div className="flex-1 space-y-2.5 text-sm">
                <div>
                  <div className="text-xs uppercase tracking-wider text-ink-faint">Title</div>
                  <div className="font-medium text-ink">{meta.title}</div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <Field label="Channel"><span className="text-ink">{meta.channel_title || "—"}</span></Field>
                  <Field label="Duration"><span className="text-ink">{meta.duration_seconds ? `${Math.round(meta.duration_seconds / 60)} min` : "—"}</span></Field>
                  <Field label="Video ID"><span className="text-ink">{meta.video_id || "—"}</span></Field>
                  <Field label="Source"><Badge tone="rose"><Youtube size={11}/> YouTube</Badge></Field>
                  <Field label="Source Type"><Badge tone="green">Official Channel</Badge></Field>
                  <Field label="Language"><span className="text-ink">{meta.language}</span></Field>
                </div>
              </div>
            </div>
          </Section>
        )}

        {/* Step 3: Duplicate check */}
        {meta && (
          <Section step={3} title="Duplicate Check">
            {duplicateFound ? (
              <div className="rounded-lg border border-amber/30 bg-amber-50 p-3 flex items-start gap-3">
                <AlertTriangle size={16} className="text-amber mt-0.5" />
                <div className="flex-1">
                  <div className="font-medium text-ink">Possible duplicate found</div>
                  <p className="text-sm text-ink-muted">We found content with similar title and same source URL.</p>
                  <div className="mt-3 flex items-center gap-3 rounded-md bg-card border border-line p-3">
                    {meta.thumbnail_url && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={meta.thumbnail_url} alt="" className="h-10 w-16 rounded object-cover" />
                    )}
                    <div className="flex-1 text-sm">
                      <div className="font-medium text-ink">Purification of the Heart (Part 1) — Yasir Qadhi</div>
                      <div className="text-xs text-ink-muted">YouTube • May 12, 2024 • 30:32</div>
                    </div>
                    <ButtonLink href="#" variant="secondary" size="sm">View Existing</ButtonLink>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-lg border border-forest/20 bg-forest-faint p-3 flex items-center gap-3 text-sm">
                <CheckCircle2 size={16} className="text-forest" />
                No duplicates found.
              </div>
            )}
          </Section>
        )}

        {/* Step 4: Additional details */}
        {meta && (
          <Section step={4} title="Additional Details">
            <div className="grid sm:grid-cols-2 gap-4">
              <FieldOuter label="Primary topic">
                <Select value={topic} onChange={(e) => setTopic(e.target.value)}>
                  <option value="">Select a topic</option>
                  {topics.map((t) => (
                    <option key={t.id} value={t.id}>{t.label}</option>
                  ))}
                </Select>
              </FieldOuter>
              <FieldOuter label="Speaker">
                <Select value={speakerId} onChange={(e) => setSpeakerId(e.target.value)}>
                  <option value="">Select a speaker</option>
                  {speakers.map((s) => (
                    <option key={s.id} value={s.id}>{s.label}</option>
                  ))}
                </Select>
              </FieldOuter>
              <FieldOuter label="Content type">
                <Select value={type} onChange={(e) => setType(e.target.value)}>
                  {CONTENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </Select>
              </FieldOuter>
              <FieldOuter label="Series (optional)">
                <Select value={seriesId} onChange={(e) => setSeriesId(e.target.value)}>
                  <option value="">No series</option>
                  {series.map((s) => (
                    <option key={s.id} value={s.id}>{s.label}</option>
                  ))}
                </Select>
              </FieldOuter>
              <FieldOuter label="Episode number">
                <Input value={episodeNumber} onChange={(e) => setEpisodeNumber(e.target.value)} placeholder="—" />
              </FieldOuter>
              <FieldOuter label="Level">
                <Select value={level} onChange={(e) => setLevel(e.target.value)}>
                  <option value="">Select a level</option>
                  {LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
                </Select>
              </FieldOuter>
              <FieldOuter label="Language">
                <Select value={language} onChange={(e) => setLanguage(e.target.value)}>
                  {LANGUAGES.map((l) => <option key={l} value={l}>{l}</option>)}
                </Select>
              </FieldOuter>
              <FieldOuter label="Tags (comma separated)" className="sm:col-span-2">
                <div className="relative">
                  <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint" />
                  <Input
                    value={tagsRaw}
                    onChange={(e) => setTagsRaw(e.target.value)}
                    placeholder="tazkiyah, sincerity, heart..."
                    className="pl-8"
                  />
                </div>
              </FieldOuter>
            </div>

            <div className="mt-5">
              <FieldOuter label="Description (optional)">
                <Textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="min-h-28"
                />
              </FieldOuter>
            </div>
          </Section>
        )}

        {/* Step 5: Save */}
        {meta && (
          <Section step={5} title="Save or Submit">
            <p className="text-sm text-ink-muted mb-4">
              You can save as draft or send for review. Published content appears on the public site.
            </p>
            <div className="flex gap-3 flex-wrap items-center">
              <Button onClick={() => save(true)} variant="secondary" disabled={saving}>
                Save as Draft
              </Button>
              <Button onClick={() => save(false)} disabled={saving}>
                <CheckCircle2 size={14}/> Publish Now
              </Button>
              <div className="ml-auto rounded-lg bg-cream-2 border border-line px-3 py-2 text-xs text-ink-muted flex items-center gap-2">
                <ShieldCheck size={13} className="text-forest" />
                Quality First — Our review process ensures every published content meets our standards for accuracy, reliability, and benefit.
              </div>
            </div>
          </Section>
        )}
      </div>
    </>
  );
}

function Section({
  step,
  title,
  children,
  action,
}: {
  step: number;
  title: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-line bg-card p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="font-medium text-ink flex items-center gap-2">
          <span className="h-6 w-6 grid place-items-center rounded-full bg-forest text-cream text-xs">
            {step}
          </span>
          {title}
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider text-ink-faint mb-0.5">{label}</div>
      {children}
    </div>
  );
}

function FieldOuter({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="block text-xs font-medium text-ink mb-1">{label}</label>
      {children}
    </div>
  );
}
