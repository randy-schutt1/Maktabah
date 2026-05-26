import { Pencil } from "lucide-react";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { fetchSiteContentFresh } from "@/lib/site-content";
import { upsertSiteContent } from "@/lib/admin-actions";
import { fmtDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminSiteContentPage() {
  const rows = await fetchSiteContentFresh();

  // Group rows by prefix before the first "."
  const groups = new Map<string, typeof rows>();
  for (const r of rows) {
    const head = r.id.split(".")[0];
    const arr = groups.get(head) || [];
    arr.push(r);
    groups.set(head, arr);
  }

  return (
    <>
      <AdminTopbar subtitle="Site Content" />
      <div className="mb-6">
        <h1 className="serif text-2xl text-ink flex items-center gap-2">
          <Pencil size={20} className="text-forest" /> Site Content
        </h1>
        <p className="text-sm text-ink-muted">
          Edit user-facing text without touching code. Changes go live within ~60 seconds.
        </p>
      </div>

      <div className="space-y-6">
        {Array.from(groups.entries())
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([head, items]) => (
            <section key={head} className="rounded-xl border border-line bg-card overflow-hidden">
              <header className="bg-cream-2 px-5 py-3 border-b border-line">
                <h2 className="text-sm font-bold text-ink uppercase tracking-wider">
                  {head}
                </h2>
              </header>
              <div className="divide-y divide-line">
                {items.map((r) => (
                  <form
                    key={r.id}
                    action={upsertSiteContent}
                    className="px-5 py-4 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-4 items-start"
                  >
                    <div>
                      <div className="font-medium text-ink text-sm">{r.label}</div>
                      {r.description && (
                        <p className="text-xs text-ink-muted mt-1 leading-relaxed">
                          {r.description}
                        </p>
                      )}
                      <div className="mt-2 text-[10px] uppercase tracking-wider text-ink-faint">
                        {r.kind} · <code className="font-mono text-[10px]">{r.id}</code>
                      </div>
                      <div className="text-[10px] text-ink-faint mt-1">
                        Updated {fmtDate(r.updated_at)}
                      </div>
                    </div>
                    <div>
                      <input type="hidden" name="id" value={r.id} />
                      {r.kind === "markdown" ? (
                        <textarea
                          name="value"
                          defaultValue={r.value}
                          rows={Math.min(20, Math.max(4, r.value.split(/\n/).length + 1))}
                          className="w-full rounded-lg border border-line-strong bg-card p-3 text-sm font-mono text-ink focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest/30"
                        />
                      ) : r.kind === "url" ? (
                        <input
                          type="url"
                          name="value"
                          defaultValue={r.value}
                          className="w-full h-10 rounded-lg border border-line-strong bg-card px-3 text-sm text-ink focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest/30"
                        />
                      ) : (
                        <textarea
                          name="value"
                          defaultValue={r.value}
                          rows={r.value.length > 80 ? 3 : 1}
                          className="w-full rounded-lg border border-line-strong bg-card p-2.5 text-sm text-ink focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest/30 resize-none"
                        />
                      )}
                      <div className="mt-2 flex justify-end">
                        <button
                          type="submit"
                          className="h-9 px-4 rounded-md bg-forest text-cream text-xs font-semibold hover:bg-forest-deep transition"
                        >
                          Save
                        </button>
                      </div>
                    </div>
                  </form>
                ))}
              </div>
            </section>
          ))}
      </div>
    </>
  );
}
