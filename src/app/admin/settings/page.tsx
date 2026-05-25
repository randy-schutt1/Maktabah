import { AdminTopbar } from "@/components/admin/AdminTopbar";

export default function SettingsPage() {
  return (
    <>
      <AdminTopbar subtitle="Settings" />
      <div className="mb-6">
        <h1 className="serif text-2xl text-ink">Settings</h1>
        <p className="text-sm text-ink-muted">
          Platform settings will live here once authentication, roles, and production operations are ready.
        </p>
      </div>
      <div className="rounded-xl border border-line bg-card px-6 py-12 text-center text-ink-muted">
        No configurable settings are active yet.
      </div>
    </>
  );
}
