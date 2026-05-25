import { Bell, Search } from "lucide-react";

export function AdminTopbar({ subtitle }: { subtitle?: string }) {
  return (
    <div className="flex items-center justify-between gap-4 py-4 pl-1 pr-2 border-b border-line mb-6">
      <div className="text-sm text-ink-muted">{subtitle}</div>
      <div className="flex items-center gap-2">
        <button className="h-9 w-9 grid place-items-center rounded-md hover:bg-cream-2 text-ink-muted">
          <Search size={16} />
        </button>
        <button className="relative h-9 w-9 grid place-items-center rounded-md hover:bg-cream-2 text-ink-muted">
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose" />
        </button>
        <div className="flex items-center gap-2 pl-2 ml-1 border-l border-line">
          <div className="h-8 w-8 rounded-full bg-forest text-cream grid place-items-center text-xs font-medium">
            MA
          </div>
          <div className="hidden sm:block">
            <div className="text-sm font-medium text-ink leading-tight">Maktabah Admin</div>
            <div className="text-[11px] text-ink-faint">admin@maktabah.app</div>
          </div>
        </div>
      </div>
    </div>
  );
}
