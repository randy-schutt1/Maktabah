import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badge = cva(
  "inline-flex items-center gap-1 rounded-full text-xs font-medium px-2.5 py-0.5 border",
  {
    variants: {
      tone: {
        green: "bg-forest-faint text-forest border-forest/15",
        gold: "bg-gold-faint text-gold border-gold/20",
        amber: "bg-amber-50 text-amber border-amber/30",
        blue: "bg-blue-50 text-info border-info/20",
        rose: "bg-rose-50 text-rose border-rose/20",
        gray: "bg-cream-2 text-ink-muted border-line-strong",
        ink: "bg-ink text-cream border-ink",
        outline: "bg-transparent text-ink border-line-strong",
      },
    },
    defaultVariants: { tone: "gray" },
  }
);

export function Badge({
  className,
  tone,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badge>) {
  return <span className={cn(badge({ tone }), className)} {...props} />;
}
