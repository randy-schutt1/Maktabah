import Link from "next/link";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { fetchSpeakers } from "@/lib/queries";
import { deleteSpeaker } from "@/lib/admin-actions";
import { Plus, Edit3, Trash2 } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminSpeakersPage() {
  const speakers = await fetchSpeakers();
  return (
    <>
      <AdminTopbar subtitle="Manage Speakers" />
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="serif text-2xl text-ink">Speakers</h1>
          <p className="text-sm text-ink-muted">
            Manage your roster of trusted scholars and du&apos;at. {speakers.length} total.
          </p>
        </div>
        <ButtonLink href="/admin/speakers/new" variant="primary">
          <Plus size={14} /> Add Speaker
        </ButtonLink>
      </div>
      <div className="rounded-xl border border-line bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-cream-2 text-ink-muted text-xs uppercase tracking-wider">
              <th className="text-left px-4 py-3">Speaker</th>
              <th className="text-left px-3 py-3">Role</th>
              <th className="text-left px-3 py-3">Affiliation</th>
              <th className="text-left px-3 py-3">Topics</th>
              <th className="px-3 py-3 w-px"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {speakers.map((s) => (
              <tr key={s.id} className="hover:bg-cream-2/40">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-cream-2 overflow-hidden">
                      {s.avatar_url && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={s.avatar_url} alt="" className="h-full w-full object-cover" />
                      )}
                    </div>
                    <Link href={`/speakers/${s.slug}`} className="font-medium text-ink hover:text-forest">
                      {s.name}
                    </Link>
                  </div>
                </td>
                <td className="px-3 py-3 text-ink-muted">{s.short_role}</td>
                <td className="px-3 py-3 text-ink-muted">{s.affiliation}</td>
                <td className="px-3 py-3">
                  <div className="flex flex-wrap gap-1">
                    {s.topics?.slice(0, 3).map((t) => (
                      <Badge key={t} tone="gray">{t}</Badge>
                    ))}
                  </div>
                </td>
                <td className="px-3 py-3">
                  <div className="flex items-center gap-1">
                    <ButtonLink href={`/admin/speakers/${s.id}/edit`} variant="ghost" size="sm">
                      <Edit3 size={12} /> Edit
                    </ButtonLink>
                    <form action={deleteSpeaker}>
                      <input type="hidden" name="id" value={s.id} />
                      <Button type="submit" variant="ghost" size="icon" title="Delete speaker">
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
