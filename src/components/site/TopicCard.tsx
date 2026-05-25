import Link from "next/link";
import * as Icons from "lucide-react";
import { topicLabel, type Topic } from "@/lib/types";

export function TopicCard({ topic }: { topic: Topic }) {
  const Icon =
    (Icons as unknown as Record<string, React.ComponentType<{ size?: number }>>)[
      topic.icon || "BookOpen"
    ] || Icons.BookOpen;
  const label = topicLabel(topic);
  const blurb = topic.tagline || topic.description;
  return (
    <Link
      href={`/topics/${topic.slug}`}
      className="group relative rounded-xl border border-line bg-card p-4 flex flex-col gap-3 hover:shadow-md hover:border-forest/30 transition-all active:scale-[0.98]"
    >
      {topic.beginner_friendly && (
        <div className="absolute top-3 right-3 text-gold" title="Beginner Friendly">
          <Icons.Star size={14} fill="currentColor" className="drop-shadow-sm" />
        </div>
      )}
      <div className="h-10 w-10 grid place-items-center rounded-lg bg-forest-faint text-forest group-hover:bg-forest group-hover:text-cream transition">
        <Icon size={20} />
      </div>
      <div>
        <div className="font-medium text-ink leading-tight">{label}</div>
        {blurb && (
          <p className="mt-1 text-xs text-ink-muted leading-snug line-clamp-2">{blurb}</p>
        )}
      </div>
      <div className="mt-auto text-[11px] text-ink-faint uppercase tracking-wider">
        {topic.content_count} {topic.content_count === 1 ? "lecture" : "lectures"}
      </div>
    </Link>
  );
}
