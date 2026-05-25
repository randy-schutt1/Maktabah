import { cn } from "@/lib/utils";

export function Container({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mx-auto max-w-7xl px-6", className)} {...props} />;
}

export function SectionHead({
  eyebrow,
  title,
  action,
}: {
  eyebrow?: string;
  title: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-end justify-between gap-4 mb-5">
      <div>
        {eyebrow && (
          <div className="text-xs uppercase tracking-[0.18em] text-ink-faint mb-1">{eyebrow}</div>
        )}
        <h2 className="serif text-2xl text-ink">{title}</h2>
      </div>
      {action}
    </div>
  );
}
