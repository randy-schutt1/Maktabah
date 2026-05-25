import { cn } from "@/lib/utils";

export function AdminKpi({
  label,
  value,
  delta,
  tone = "green",
  icon: Icon,
  subtitle,
}: {
  label: string;
  value: string | number;
  delta?: string;
  tone?: "green" | "amber" | "blue" | "rose";
  icon: React.ComponentType<{ size?: number; className?: string }>;
  subtitle?: string;
}) {
  const accent = {
    green: "bg-forest-faint text-forest",
    amber: "bg-amber-50 text-amber",
    blue: "bg-info/10 text-info",
    rose: "bg-rose-50 text-rose",
  }[tone];
  return (
    <div className="rounded-xl border border-line bg-card p-5">
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className={cn("h-9 w-9 grid place-items-center rounded-md", accent)}>
          <Icon size={18} />
        </div>
        {delta && (
          <span className="text-xs font-medium text-forest bg-forest-faint px-2 py-0.5 rounded-full">
            {delta}
          </span>
        )}
      </div>
      <div className="serif text-3xl text-ink leading-none">{value}</div>
      <div className="mt-1 text-sm text-ink-muted">{label}</div>
      {subtitle && <div className="mt-1 text-xs text-ink-faint">{subtitle}</div>}
    </div>
  );
}
