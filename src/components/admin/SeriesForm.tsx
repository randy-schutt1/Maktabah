import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Input, Textarea, Select } from "@/components/ui/Input";
import type { Series, Speaker, Topic } from "@/lib/types";
import { LEVELS, LANGUAGES } from "@/lib/types";
import { upsertSeries } from "@/lib/admin-actions";

export function SeriesForm({
  series,
  speakers,
  topics,
}: {
  series?: Series;
  speakers: Pick<Speaker, "id" | "name">[];
  topics: Pick<Topic, "id" | "name" | "display_name">[];
}) {
  const isEdit = !!series;
  return (
    <>
      <nav className="text-xs text-ink-muted flex items-center gap-1 mb-3">
        <Link href="/admin" className="hover:text-forest">Dashboard</Link>
        <ChevronRight size={12} />
        <Link href="/admin/series" className="hover:text-forest">Series</Link>
        <ChevronRight size={12} />
        <span className="text-ink">{isEdit ? "Edit" : "New"}</span>
      </nav>

      <div className="flex items-center justify-between mb-6">
        <h1 className="serif text-2xl text-ink">
          {isEdit ? `Edit series — ${series.title}` : "New series"}
        </h1>
        <ButtonLink href="/admin/series" variant="secondary" size="sm">Cancel</ButtonLink>
      </div>

      <form action={upsertSeries} className="rounded-xl border border-line bg-card p-6 space-y-5 max-w-3xl">
        {isEdit && <input type="hidden" name="id" value={series.id} />}

        <div className="grid md:grid-cols-2 gap-4">
          <Field label="Title" required>
            <Input name="title" defaultValue={series?.title} required />
          </Field>
          <Field label="Slug">
            <Input name="slug" defaultValue={series?.slug} placeholder="auto from title" />
          </Field>
        </div>

        <Field label="Description">
          <Textarea name="description" defaultValue={series?.description || ""} className="min-h-24" />
        </Field>

        <Field label="Thumbnail URL">
          <Input
            name="thumbnail_url"
            defaultValue={series?.thumbnail_url || ""}
            placeholder="https://..."
          />
        </Field>

        <div className="grid md:grid-cols-2 gap-4">
          <Field label="Primary speaker">
            <Select name="speaker_id" defaultValue={series?.speaker_id || ""}>
              <option value="">(none)</option>
              {speakers.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </Select>
          </Field>
          <Field label="Primary topic">
            <Select name="primary_topic_id" defaultValue={series?.primary_topic_id || ""}>
              <option value="">(none)</option>
              {topics.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.display_name || t.name}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Language">
            <Select name="language" defaultValue={series?.language || "English"}>
              {LANGUAGES.map((l) => <option key={l} value={l}>{l}</option>)}
            </Select>
          </Field>
          <Field label="Level">
            <Select name="level" defaultValue={series?.level || "General"}>
              {(["General", ...LEVELS] as const).map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </Select>
          </Field>
        </div>

        <label className="inline-flex items-center gap-2 text-sm text-ink">
          <input
            type="checkbox"
            name="is_featured"
            defaultChecked={series?.is_featured}
            className="accent-forest"
          />
          Featured on the public site
        </label>

        <div className="flex justify-end gap-2 pt-3 border-t border-line">
          <ButtonLink href="/admin/series" variant="secondary">Cancel</ButtonLink>
          <Button type="submit" variant="primary">
            {isEdit ? "Save changes" : "Create series"}
          </Button>
        </div>
      </form>
    </>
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
      <label className="block text-xs font-medium text-ink mb-1">
        {label} {required && <span className="text-rose">*</span>}
      </label>
      {children}
    </div>
  );
}
