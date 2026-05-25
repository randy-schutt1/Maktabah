import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { SPEAKER_LABELS, type Speaker } from "@/lib/types";

export function SpeakerRow({ speaker }: { speaker: Speaker }) {
  const label = SPEAKER_LABELS[speaker.status_label || "pending_review"];
  return (
    <Link
      href={`/speakers/${speaker.slug}`}
      className="group flex items-center gap-4 rounded-xl border border-line bg-card p-4 hover:shadow-md hover:border-forest/20 transition-all"
    >
      <div className="h-14 w-14 rounded-full bg-cream-2 overflow-hidden flex-shrink-0 ring-2 ring-cream">
        {speaker.avatar_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={speaker.avatar_url} alt={speaker.name} className="h-full w-full object-cover" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <div className="font-medium text-ink group-hover:text-forest">{speaker.name}</div>
          {speaker.status_label === "institution_verified" && (
            <svg className="text-forest" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5L7.2 17l.9-5.4-3.9-3.8 5.4-.8L12 2z" />
            </svg>
          )}
        </div>
        {speaker.short_role && (
          <div className="text-xs text-ink-muted">{speaker.short_role}</div>
        )}
        <div className="mt-2 flex flex-wrap gap-1.5">
          {speaker.topics?.slice(0, 4).map((t) => (
            <Badge key={t} tone="gray">
              {t}
            </Badge>
          ))}
          {speaker.primary_language && (
            <Badge tone="outline">{speaker.primary_language}</Badge>
          )}
        </div>
      </div>
      <div className="hidden sm:block">{label && <Badge tone={label.tone}>{label.label}</Badge>}</div>
    </Link>
  );
}
