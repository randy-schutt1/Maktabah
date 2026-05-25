import { headers } from "next/headers";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { adminStats } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const hdrs = await headers();
  const pathname = hdrs.get("x-pathname") || "";
  // Login screen renders without the dashboard chrome.
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  const stats = await adminStats();

  return (
    <div className="min-h-screen flex bg-cream">
      <AdminSidebar
        counts={{
          needsReview: stats.needsReview,
          flags: stats.flags,
          suggestions: stats.suggestions,
        }}
      />
      <div className="flex-1 min-w-0 px-8">{children}</div>
    </div>
  );
}
