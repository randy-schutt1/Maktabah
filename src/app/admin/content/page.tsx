import Link from "next/link";
import { Plus, Edit3, Trash2, Eye, Star, CheckCircle2 } from "lucide-react";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink, Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  SortableHeader,
  parseSort,
} from "@/components/admin/SortableHeader";
import { getSupabaseAdmin } from "@/lib/supabase";
import { speakersByIds } from "@/lib/queries";
import { deleteContent, toggleContentFeatured, publishContent } from "@/lib/admin-actions";
import { requireAdmin } from "@/lib/admin-guard";
import { fmtDate, fmtDuration } from "@/lib/utils";
import type { ContentItem } from "@/lib/types";

export const dynamic = "force-dynamic";

const CONTENT_SORTABLE = [
  "title",
  "content_type",
  "duration_seconds",
  "publication_status",
  "updated_at",
] as const;

export default async function AllContent({
  searchParams,
}: {
  searchParams: Promise<{ sort?: string; dir?: string }>;
}) {
  await requireAdmin();
  const raw = await searchParams;
  const { sort, dir } = parseSort(raw, CONTENT_SORTABLE, {
    sort: "updated_at",
    dir: "desc",
  });
  const sb = getSupabaseAdmin();
  const { data } = await sb
    .from("content_items")
    .select("*")
    .order(sort, { ascending: dir === "asc", nullsFirst: false })
    .limit(100);
  const items = (data || []) as ContentItem[];
  const speakers = await speakersByIds(items.map((i) => i.speaker_id));

  return (
    <>
      <AdminTopbar subtitle="All Content" />
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="serif text-2xl text-ink">All Content</h1>
          <p className="text-sm text-ink-muted">Manage every content item in your library.</p>
        </div>
        <ButtonLink href="/admin/content/new" variant="primary">
          <Plus size={14} /> Add Content
        </ButtonLink>
      </div>

      <div className="rounded-xl border border-line bg-card p-4 mb-3 flex flex-wrap gap-2 items-center">
        <Input placeholder="Search content..." className="max-w-sm" />
        <select className="h-10 rounded-md border border-line-strong bg-card px-3 text-sm"><option>All Statuses</option><option>Published</option><option>Draft</option><option>Needs Review</option></select>
        <select className="h-10 rounded-md border border-line-strong bg-card px-3 text-sm"><option>All Types</option></select>
        <select className="h-10 rounded-md border border-line-strong bg-card px-3 text-sm"><option>All Topics</option></select>
      </div>

      <div className="rounded-xl border border-line bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-cream-2 text-ink-muted text-xs uppercase tracking-wider">
              <SortableHeader
                label="Content"
                field="title"
                currentSort={sort}
                currentDir={dir}
                basePath="/admin/content"
                className="px-4"
              />
              <th className="text-left px-3 py-3">Speaker</th>
              <SortableHeader
                label="Type"
                field="content_type"
                currentSort={sort}
                currentDir={dir}
                basePath="/admin/content"
              />
              <SortableHeader
                label="Duration"
                field="duration_seconds"
                currentSort={sort}
                currentDir={dir}
                basePath="/admin/content"
              />
              <SortableHeader
                label="Status"
                field="publication_status"
                currentSort={sort}
                currentDir={dir}
                basePath="/admin/content"
              />
              <SortableHeader
                label="Updated"
                field="updated_at"
                currentSort={sort}
                currentDir={dir}
                basePath="/admin/content"
                defaultDir="desc"
              />
              <th className="px-3 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {items.map((c) => (
              <tr key={c.id} className="hover:bg-cream-2/40">
                <td className="px-4 py-3 max-w-md">
                  <div className="flex items-center gap-3">
                    {c.thumbnail_url && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={c.thumbnail_url} alt="" className="h-10 w-16 rounded object-cover" />
                    )}
                    <div className="min-w-0">
                      <Link href={`/content/${c.slug}`} className="font-medium text-ink hover:text-forest line-clamp-1">{c.title}</Link>
                      <div className="text-xs text-ink-muted line-clamp-1">{c.description}</div>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-3 text-ink-muted">{speakers.get(c.speaker_id || "")?.name || "—"}</td>
                <td className="px-3 py-3"><Badge tone="gray">{c.content_type || "—"}</Badge></td>
                <td className="px-3 py-3 text-ink-muted">{fmtDuration(c.duration_seconds)}</td>
                <td className="px-3 py-3">
                  <Badge tone={c.publication_status === "published" ? "green" : c.review_status === "needs_review" ? "amber" : "gray"}>
                    {c.publication_status === "published" ? "Published" : c.review_status.replace(/_/g, " ")}
                  </Badge>
                </td>
                <td className="px-3 py-3 text-ink-muted text-xs">{fmtDate(c.updated_at)}</td>
                <td className="px-3 py-3">
                  <div className="flex items-center gap-1">
                    <Link href={`/content/${c.slug}`} title="View on site" className="h-8 w-8 grid place-items-center rounded hover:bg-cream-2 text-ink-muted">
                      <Eye size={14}/>
                    </Link>
                    <Link href={`/admin/content/${c.id}/edit`} title="Edit" className="h-8 w-8 grid place-items-center rounded hover:bg-cream-2 text-ink-muted">
                      <Edit3 size={14}/>
                    </Link>
                    <form action={toggleContentFeatured}>
                      <input type="hidden" name="id" value={c.id} />
                      <button
                        type="submit"
                        title={c.is_home_featured ? "Unfeature" : "Feature on home"}
                        className={`h-8 w-8 grid place-items-center rounded hover:bg-cream-2 ${c.is_home_featured ? "text-gold" : "text-ink-faint"}`}
                      >
                        <Star size={14} fill={c.is_home_featured ? "currentColor" : "none"} />
                      </button>
                    </form>
                    {c.publication_status !== "published" && (
                      <form action={publishContent}>
                        <input type="hidden" name="id" value={c.id} />
                        <button
                          type="submit"
                          title="Publish"
                          className="h-8 w-8 grid place-items-center rounded hover:bg-forest-faint text-forest"
                        >
                          <CheckCircle2 size={14} />
                        </button>
                      </form>
                    )}
                    <form action={deleteContent}>
                      <input type="hidden" name="id" value={c.id} />
                      <Button type="submit" variant="ghost" size="icon" title="Delete">
                        <Trash2 size={14} className="text-rose" />
                      </Button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
