import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Input, Textarea, Select } from "@/components/ui/Input";
import { CATEGORY_GROUP_ORDER, type Topic } from "@/lib/types";
import { upsertTopic } from "@/lib/admin-actions";

const ICON_CHOICES = [
  "BookOpen",
  "BookOpenText",
  "BookHeart",
  "BookMarked",
  "Compass",
  "Sparkles",
  "Sunrise",
  "Heart",
  "Quote",
  "Star",
  "Users",
  "Building2",
  "GraduationCap",
  "Briefcase",
  "Megaphone",
  "Languages",
  "Scale",
  "Anchor",
  "Landmark",
  "HandCoins",
  "AlertCircle",
];

export function TopicForm({ topic }: { topic?: Topic }) {
  const isEdit = !!topic;
  return (
    <>
      <nav className="text-xs text-ink-muted flex items-center gap-1 mb-3">
        <Link href="/admin" className="hover:text-forest">Dashboard</Link>
        <ChevronRight size={12} />
        <Link href="/admin/topics" className="hover:text-forest">Topics</Link>
        <ChevronRight size={12} />
        <span className="text-ink">{isEdit ? "Edit" : "New"}</span>
      </nav>

      <div className="flex items-center justify-between mb-6">
        <h1 className="serif text-2xl text-ink">
          {isEdit ? `Edit topic — ${topic.name}` : "New topic"}
        </h1>
        <div className="flex gap-2">
          <ButtonLink href="/admin/topics" variant="secondary" size="sm">
            Cancel
          </ButtonLink>
        </div>
      </div>

      <form action={upsertTopic} className="rounded-xl border border-line bg-card p-6 space-y-5 max-w-3xl">
        {isEdit && <input type="hidden" name="id" value={topic.id} />}

        <div className="grid md:grid-cols-2 gap-4">
          <Field label="Legacy name (internal)" required>
            <Input name="name" defaultValue={topic?.name} required />
          </Field>
          <Field label="Slug">
            <Input
              name="slug"
              defaultValue={topic?.slug}
              placeholder="auto from name"
            />
          </Field>
          <Field label="Display name (shown on the site)">
            <Input
              name="display_name"
              defaultValue={topic?.display_name || ""}
              placeholder="e.g. Knowing Allah"
            />
          </Field>
          <Field label="Tagline">
            <Input
              name="tagline"
              defaultValue={topic?.tagline || ""}
              placeholder="One sentence that explains it to a new Muslim."
            />
          </Field>
        </div>

        <Field label="Description">
          <Textarea
            name="description"
            defaultValue={topic?.description || ""}
            className="min-h-20"
          />
        </Field>

        <div className="grid md:grid-cols-3 gap-4">
          <Field label="Category group">
            <Select name="category_group" defaultValue={topic?.category_group || ""}>
              <option value="">(none)</option>
              {CATEGORY_GROUP_ORDER.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </Select>
          </Field>
          <Field label="Icon (Lucide name)">
            <Select name="icon" defaultValue={topic?.icon || "BookOpen"}>
              {ICON_CHOICES.map((i) => (
                <option key={i} value={i}>{i}</option>
              ))}
            </Select>
          </Field>
          <div className="flex items-end gap-5">
            <label className="inline-flex items-center gap-2 text-sm text-ink">
              <input
                type="checkbox"
                name="beginner_friendly"
                defaultChecked={topic?.beginner_friendly}
                className="accent-forest"
              />
              Beginner friendly
            </label>
            <label className="inline-flex items-center gap-2 text-sm text-ink">
              <input
                type="checkbox"
                name="is_featured"
                defaultChecked={topic?.is_featured}
                className="accent-forest"
              />
              Featured
            </label>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-3 border-t border-line">
          <ButtonLink href="/admin/topics" variant="secondary">
            Cancel
          </ButtonLink>
          <Button type="submit" variant="primary">
            {isEdit ? "Save changes" : "Create topic"}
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
