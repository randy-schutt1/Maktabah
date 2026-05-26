import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { Badge } from "@/components/ui/Badge";
import { getSupabaseAdmin } from "@/lib/supabase";
import { requireAdmin } from "@/lib/admin-guard";
import type { ContentItem } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function BrokenLinksPage() {
  await requireAdmin();
  const sb = getSupabaseAdmin();
  const { data } = await sb
    .from("content_items")
    .select("*")
    .is("embed_url", null)
    .order("updated_at", { ascending: false })
    .limit(100);
  const items = (data || []) as ContentItem[];

  return (
    <>
      <AdminTopbar subtitle="Broken Links" />
      <div className="mb-6">
        <h1 className="serif text-2xl text-ink">Broken Links</h1>
        <p className="text-sm text-ink-muted">
          Items missing an embed URL. Source links should be checked before publishing.
        </p>
      </div>
      <div className="rounded-xl border border-line bg-card p-5">
        {items.length === 0 ? (
          <div className="rounded-lg border border-forest/20 bg-forest-faint px-4 py-8 text-center text-sm text-forest">
            No content items are currently missing embed URLs.
          </div>
        ) : (
          <div className="divide-y divide-line">
            {items.map((item) => (
              <div key={item.id} className="py-3 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <Link href={`/admin/content/${item.id}/edit`} className="font-medium text-ink hover:text-forest line-clamp-1">
                    {item.title}
                  </Link>
                  <Badge tone="amber" className="mt-1">Missing embed</Badge>
                </div>
                <a href={item.source_url} target="_blank" rel="noreferrer" className="text-sm text-forest hover:text-forest-deep inline-flex items-center gap-1">
                  Source <ExternalLink size={12} />
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
