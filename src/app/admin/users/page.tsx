import { AdminTopbar } from "@/components/admin/AdminTopbar";

export default function UsersPage() {
  return (
    <>
      <AdminTopbar subtitle="Users" />
      <div className="mb-6">
        <h1 className="serif text-2xl text-ink">Users</h1>
        <p className="text-sm text-ink-muted">
          Public accounts are intentionally disabled for this MVP. Admin authentication can be wired here later.
        </p>
      </div>
      <div className="rounded-xl border border-line bg-card px-6 py-12 text-center text-ink-muted">
        No user management is active yet.
      </div>
    </>
  );
}
