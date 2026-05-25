import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Input, Textarea, Select } from "@/components/ui/Input";
import type { Speaker } from "@/lib/types";
import { upsertSpeaker } from "@/lib/admin-actions";

const STATUS_OPTIONS = [
  { value: "manually_reviewed", label: "Manually reviewed" },
  { value: "institution_verified", label: "Institution verified" },
  { value: "official_channel", label: "Official channel" },
  { value: "community_suggested", label: "Community suggested" },
  { value: "pending_review", label: "Pending review" },
];

export function SpeakerForm({ speaker }: { speaker?: Speaker }) {
  const isEdit = !!speaker;
  return (
    <>
      <nav className="text-xs text-ink-muted flex items-center gap-1 mb-3">
        <Link href="/admin" className="hover:text-forest">Dashboard</Link>
        <ChevronRight size={12} />
        <Link href="/admin/speakers" className="hover:text-forest">Speakers</Link>
        <ChevronRight size={12} />
        <span className="text-ink">{isEdit ? "Edit" : "New"}</span>
      </nav>

      <div className="flex items-center justify-between mb-6">
        <h1 className="serif text-2xl text-ink">
          {isEdit ? `Edit speaker — ${speaker.name}` : "New speaker"}
        </h1>
        <ButtonLink href="/admin/speakers" variant="secondary" size="sm">Cancel</ButtonLink>
      </div>

      <form action={upsertSpeaker} className="rounded-xl border border-line bg-card p-6 space-y-5 max-w-3xl">
        {isEdit && <input type="hidden" name="id" value={speaker.id} />}

        <div className="grid md:grid-cols-2 gap-4">
          <Field label="Name" required>
            <Input name="name" defaultValue={speaker?.name} required />
          </Field>
          <Field label="Slug">
            <Input name="slug" defaultValue={speaker?.slug} placeholder="auto from name" />
          </Field>
          <Field label="Short role">
            <Input
              name="short_role"
              defaultValue={speaker?.short_role || ""}
              placeholder="e.g. Imam and Spiritual Educator"
            />
          </Field>
          <Field label="Affiliation / channel">
            <Input
              name="affiliation"
              defaultValue={speaker?.affiliation || ""}
              placeholder="e.g. Yaqeen Institute"
            />
          </Field>
        </div>

        <Field label="Bio">
          <Textarea
            name="bio"
            defaultValue={speaker?.bio || ""}
            className="min-h-28"
          />
        </Field>

        <div className="grid md:grid-cols-3 gap-4">
          <Field label="Primary language">
            <Input
              name="primary_language"
              defaultValue={speaker?.primary_language || "English"}
            />
          </Field>
          <Field label="Avatar URL">
            <Input
              name="avatar_url"
              defaultValue={speaker?.avatar_url || ""}
              placeholder="auto-generated from initials if blank"
            />
          </Field>
          <Field label="Status">
            <Select name="status_label" defaultValue={speaker?.status_label || "manually_reviewed"}>
              {STATUS_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </Select>
          </Field>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <Field label="Official YouTube URL">
            <Input name="official_youtube_url" defaultValue={speaker?.official_youtube_url || ""} />
          </Field>
          <Field label="Official website">
            <Input name="official_website_url" defaultValue={speaker?.official_website_url || ""} />
          </Field>
        </div>

        <Field label="Topics (comma separated)">
          <Input
            name="topics"
            defaultValue={speaker?.topics?.join(", ") || ""}
            placeholder="e.g. Seerah, Tafsir, Tazkiyah"
          />
        </Field>

        <div className="flex justify-end gap-2 pt-3 border-t border-line">
          <ButtonLink href="/admin/speakers" variant="secondary">Cancel</ButtonLink>
          <Button type="submit" variant="primary">
            {isEdit ? "Save changes" : "Create speaker"}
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
