import Link from "next/link";
import { Eye, Edit3 } from "lucide-react";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { Badge } from "@/components/ui/Badge";
import { getSupabaseAdmin } from "@/lib/supabase";
import { requireAdmin } from "@/lib/admin-guard";
import { speakersByIds } from "@/lib/queries";
import { fmtDate, fmtDuration } from "@/lib/utils";
import type { ContentItem } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function PublishedPage() {
  await requireAdmin();
  const sb = getSupabaseAdmin();
  const { data } = await sb
    .from("content_items")
    .select("*")
    .eq("publication_status", "published")
    .order("published_at", { ascending: false })
    .limit(100);
  const items = (data || []) as ContentItem[];
  const speakers = await speakersByIds(items.map((item) => item.speaker_id));

  return (
    <>
      <AdminTopbar subtitle="Published Content" />
      <div className="mb-6">
        <h1 className="serif text-2xl text-ink">Published</h1>
        <p className="text-sm text-ink-muted">Published resources currently visible on the public site.</p>
      </div>
      <div className="rounded-xl border border-line bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-cream-2 text-ink-muted text-xs uppercase tracking-wider">
              <th className="text-left px-4 py-3">Content</th>
              <th className="text-left px-3 py-3">Speaker</th>
              <th className="text-left px-3 py-3">Duration</th>
              <th className="text-left px-3 py-3">Published</th>
              <th className="px-3 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-cream-2/40">
                <td className="px-4 py-3 max-w-md">
                  <Link href={`/content/${item.slug}`} className="font-medium text-ink hover:text-forest line-clamp-1">
                    {item.title}
                  </Link>
                  <div className="mt-1 flex gap-1.5">
                    <Badge tone="green">Published</Badge>
                    <Badge tone="gray">{item.source_platform || "Source"}</Badge>
                  </div>
                </td>
                <td className="px-3 py-3 text-ink-muted">{speakers.get(item.speaker_id || "")?.name || "-"}</td>
                <td className="px-3 py-3 text-ink-muted">{fmtDuration(item.duration_seconds)}</td>
                <td className="px-3 py-3 text-xs text-ink-muted">{fmtDate(item.published_at || item.updated_at)}</td>
                <td className="px-3 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <Link href={`/content/${item.slug}`} className="h-8 w-8 grid place-items-center rounded hover:bg-cream-2 text-ink-muted"><Eye size={14} /></Link>
                    <Link href={`/admin/content/${item.id}/edit`} className="h-8 w-8 grid place-items-center rounded hover:bg-cream-2 text-ink-muted"><Edit3 size={14} /></Link>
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
