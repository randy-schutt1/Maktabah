import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, ShieldCheck, Upload, Trash2, Image as ImageIcon, ExternalLink } from "lucide-react";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Input, Textarea, Select } from "@/components/ui/Input";
import { getSupabaseAdmin } from "@/lib/supabase";
import { requireAdmin } from "@/lib/admin-guard";
import { speakersByIds, topicsByIds } from "@/lib/queries";
import type { ContentItem } from "@/lib/types";
import { CONTENT_TYPES, LEVELS, LANGUAGES } from "@/lib/types";
import { fmtDate, fmtDuration } from "@/lib/utils";
import { saveContent } from "./actions";

export const dynamic = "force-dynamic";

export default async function EditContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await requireAdmin();
  const sb = getSupabaseAdmin();
  const { data } = await sb.from("content_items").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  const item = data as ContentItem;
  const speakers = await speakersByIds([item.speaker_id]);
  const topics = await topicsByIds([item.primary_topic_id]);
  const speaker = speakers.get(item.speaker_id || "");
  const topic = topics.get(item.primary_topic_id || "");

  return (
    <>
      <AdminTopbar subtitle="Dashboard / All Content / Edit Content" />
      <nav className="text-xs text-ink-muted flex items-center gap-1 mb-3">
        <Link href="/admin" className="hover:text-forest">Dashboard</Link>
        <ChevronRight size={12} />
        <Link href="/admin/content" className="hover:text-forest">All Content</Link>
        <ChevronRight size={12} />
        <span className="text-ink">Edit Content</span>
      </nav>

      <form action={saveContent} className="grid lg:grid-cols-[1fr_320px] gap-6 pb-12">
        <input type="hidden" name="id" value={item.id} />
        <div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="serif text-2xl text-ink">Edit Content Metadata</h1>
              <p className="text-sm text-ink-muted">Ensure all details are accurate and properly classified.</p>
            </div>
            <div className="flex gap-2">
              <ButtonLink href="/admin/content" variant="secondary" size="sm">Cancel</ButtonLink>
              <Button type="submit" name="action" value="draft" variant="secondary" size="sm">Save as Draft</Button>
              <Button type="submit" name="action" value="save" variant="primary" size="sm">Save Changes</Button>
            </div>
          </div>

          <Block title="1. Basic Information">
            <FieldOuter label="Title">
              <Input name="title" defaultValue={item.title} />
            </FieldOuter>
            <FieldOuter label="Description">
              <Textarea name="description" defaultValue={item.description || ""} className="min-h-28" />
              <div className="text-[11px] text-ink-faint mt-1 flex justify-between">
                <span>A deep and practical lecture on the purification of the heart according to the Qur&apos;an and Sunnah...</span>
                <span>{(item.description || "").length} / 500</span>
              </div>
            </FieldOuter>
            <div className="grid sm:grid-cols-2 gap-4">
              <FieldOuter label="Speaker *">
                <Input name="speaker_name" defaultValue={speaker?.name || ""} />
              </FieldOuter>
              <FieldOuter label="Institution">
                <Input name="institution" defaultValue={speaker?.affiliation || ""} />
              </FieldOuter>
              <FieldOuter label="Embed URL *">
                <Input name="embed_url" defaultValue={item.embed_url || ""} />
              </FieldOuter>
              <FieldOuter label="Original Source URL *">
                <Input name="source_url" defaultValue={item.source_url} />
              </FieldOuter>
              <FieldOuter label="Language">
                <Select name="language" defaultValue={item.language || "English"}>
                  {LANGUAGES.map((l) => <option key={l} value={l}>{l}</option>)}
                </Select>
              </FieldOuter>
              <FieldOuter label="Duration (sec)">
                <Input name="duration_seconds" type="number" defaultValue={item.duration_seconds || 0} />
              </FieldOuter>
            </div>
          </Block>

          <Block title="2. Classification">
            <div className="grid sm:grid-cols-2 gap-4">
              <FieldOuter label="Primary Topic">
                <Input name="primary_topic" defaultValue={topic?.name || ""} />
              </FieldOuter>
              <FieldOuter label="Content Type">
                <Select name="content_type" defaultValue={item.content_type || "Lecture"}>
                  {CONTENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </Select>
              </FieldOuter>
              <FieldOuter label="Level">
                <Select name="level" defaultValue={item.level || "Beginner"}>
                  {LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
                </Select>
              </FieldOuter>
              <FieldOuter label="Series (optional)">
                <Input name="series" defaultValue={""} placeholder="Select a series" />
              </FieldOuter>
            </div>
          </Block>

          <Block title="3. Tags">
            <FieldOuter label="Tags (comma separated)">
              <Input name="tags" defaultValue={item.tags?.join(", ") || ""} />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {(item.tags?.length ? item.tags : ["tazkiyah", "sincerity", "heart"]).map((t) => (
                  <Badge key={t} tone="green">{t}</Badge>
                ))}
              </div>
            </FieldOuter>
          </Block>
        </div>

        <aside className="space-y-5">
          <Block title="4. Thumbnail">
            <div className="aspect-video rounded-md bg-cream-2 overflow-hidden mb-3 relative">
              {item.thumbnail_url && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.thumbnail_url} alt="" className="h-full w-full object-cover" />
              )}
            </div>
            <Button type="button" variant="secondary" size="sm" className="w-full">
              <Upload size={13} /> Upload New Thumbnail
            </Button>
            <p className="text-[11px] text-ink-faint mt-2">JPG, PNG, or WebP. Max 5MB. Aspect 16:9.</p>
          </Block>

          <Block title="Preview" subdued>
            <div className="aspect-video rounded-md bg-cream-2 overflow-hidden mb-3 relative">
              {item.thumbnail_url && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.thumbnail_url} alt="" className="h-full w-full object-cover" />
              )}
            </div>
            <div className="font-medium text-ink leading-snug">{item.title}</div>
            <div className="text-xs text-ink-muted mt-1">{speaker?.name || ""} • {topic?.name || ""}</div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {item.content_type && <Badge tone="green">{item.content_type}</Badge>}
              {item.level && <Badge tone="gold">{item.level}</Badge>}
              {item.language && <Badge tone="gray">{item.language}</Badge>}
            </div>
          </Block>

          <Block title="Metadata Summary">
            <dl className="grid grid-cols-2 gap-y-1.5 text-xs">
              <dt className="text-ink-faint">ID</dt><dd className="text-ink truncate">{item.id.slice(0, 8)}…</dd>
              <dt className="text-ink-faint">Created</dt><dd className="text-ink">{fmtDate(item.created_at)}</dd>
              <dt className="text-ink-faint">Updated</dt><dd className="text-ink">{fmtDate(item.updated_at)}</dd>
              <dt className="text-ink-faint">Views</dt><dd className="text-ink">{item.views}</dd>
              <dt className="text-ink-faint">Duration</dt><dd className="text-ink">{fmtDuration(item.duration_seconds)}</dd>
            </dl>
          </Block>

          <Block title="Source Information">
            <div className="text-xs text-ink-muted space-y-1.5">
              <div className="flex justify-between"><span>Platform</span><Badge tone="rose">{item.source_platform}</Badge></div>
              <div className="flex justify-between"><span>Source Type</span><Badge tone="green">Official Content</Badge></div>
              <div className="flex justify-between"><span>Published</span><span className="text-ink">{fmtDate(item.published_at)}</span></div>
              <a href={item.source_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-forest hover:underline">
                <ExternalLink size={11}/> Original
              </a>
            </div>
          </Block>

          <Block title="Danger zone" subdued>
            <Button type="button" variant="danger" size="sm" className="w-full">
              <Trash2 size={13}/> Delete Content
            </Button>
          </Block>

          <div className="rounded-lg bg-forest-faint border border-forest/20 p-3 text-xs text-ink-muted flex gap-2">
            <ShieldCheck size={14} className="text-forest mt-0.5" />
            <div>
              <div className="font-medium text-forest">Quality First</div>
              <p>Ensure all details are accurate and properly classified before publishing.</p>
            </div>
          </div>
        </aside>
      </form>
    </>
  );
}

function Block({ title, subdued, children }: { title: string; subdued?: boolean; children: React.ReactNode }) {
  return (
    <div className={`rounded-xl border border-line ${subdued ? "bg-paper" : "bg-card"} p-5 mb-5`}>
      <div className="font-medium text-ink mb-3 flex items-center gap-2">
        {title === "4. Thumbnail" && <ImageIcon size={14} />}
        {title}
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

function FieldOuter({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-medium text-ink mb-1">{label}</label>
      {children}
    </div>
  );
}
