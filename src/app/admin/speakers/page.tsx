import Link from "next/link";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { fetchSpeakers } from "@/lib/queries";
import { SPEAKER_LABELS } from "@/lib/types";
import { Plus, Edit3 } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminSpeakersPage() {
  const speakers = await fetchSpeakers();
  return (
    <>
      <AdminTopbar subtitle="Manage Speakers" />
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="serif text-2xl text-ink">Speakers</h1>
          <p className="text-sm text-ink-muted">Manage your roster of trusted scholars and du&apos;at.</p>
        </div>
        <Button variant="primary"><Plus size={14}/> Add Speaker</Button>
      </div>
      <div className="rounded-xl border border-line bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-cream-2 text-ink-muted text-xs uppercase tracking-wider">
              <th className="text-left px-4 py-3">Speaker</th>
              <th className="text-left px-3 py-3">Role</th>
              <th className="text-left px-3 py-3">Status</th>
              <th className="text-left px-3 py-3">Topics</th>
              <th className="px-3 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {speakers.map((s) => {
              const label = SPEAKER_LABELS[s.status_label || "pending_review"];
              return (
                <tr key={s.id} className="hover:bg-cream-2/40">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-cream-2 overflow-hidden">
                        {s.avatar_url && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={s.avatar_url} alt="" className="h-full w-full object-cover" />
                        )}
                      </div>
                      <div>
                        <div className="font-medium text-ink">{s.name}</div>
                        <div className="text-xs text-ink-muted">{s.affiliation}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3 text-ink-muted">{s.short_role}</td>
                  <td className="px-3 py-3">{label && <Badge tone={label.tone}>{label.label}</Badge>}</td>
                  <td className="px-3 py-3"><div className="flex flex-wrap gap-1">{s.topics?.slice(0, 3).map(t => <Badge key={t} tone="gray">{t}</Badge>)}</div></td>
                  <td className="px-3 py-3 text-right"><Link href={`/speakers/${s.slug}`} className="text-forest text-xs hover:underline"><Edit3 size={12} className="inline mr-1"/>Manage</Link></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
