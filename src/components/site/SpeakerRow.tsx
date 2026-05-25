import Link from "next/link";
import { BadgeCheck, ShieldCheck, Star, Clock, Globe, Building2, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { Speaker } from "@/lib/types";

export function SpeakerRow({ speaker }: { speaker: Speaker }) {
  const status = speaker.status_label || "pending_review";

  function getStatusBlock(s: string) {
    if (s === "official_channel") {
      return (
        <div className="hidden lg:flex items-center gap-3 px-4 py-2.5 rounded-lg bg-green-50/60 border border-green-200/40 text-green-900 max-w-[230px] shrink-0">
          <BadgeCheck size={18} className="text-green-600 shrink-0" />
          <div className="text-left">
            <div className="font-semibold text-[11px] leading-none uppercase tracking-wide text-green-700">Official Channel</div>
            <div className="text-[10px] text-green-800/80 leading-tight mt-1">Verified official channel or primary source</div>
          </div>
        </div>
      );
    }
    if (s === "institution_verified") {
      return (
        <div className="hidden lg:flex items-center gap-3 px-4 py-2.5 rounded-lg bg-blue-50/60 border border-blue-200/40 text-blue-900 max-w-[230px] shrink-0">
          <ShieldCheck size={18} className="text-blue-600 shrink-0" />
          <div className="text-left">
            <div className="font-semibold text-[11px] leading-none uppercase tracking-wide text-blue-700">Institution Verified</div>
            <div className="text-[10px] text-blue-800/80 leading-tight mt-1">Verified by recognized institution</div>
          </div>
        </div>
      );
    }
    if (s === "manually_reviewed") {
      return null;
    }
    return (
      <div className="hidden lg:flex items-center gap-3 px-4 py-2.5 rounded-lg bg-gray-50/60 border border-gray-200 text-gray-800 max-w-[230px] shrink-0">
        <Clock size={18} className="text-gray-400 shrink-0" />
        <div className="text-left">
          <div className="font-semibold text-[11px] leading-none uppercase tracking-wide text-gray-600">Pending Review</div>
          <div className="text-[10px] text-gray-700/80 leading-tight mt-1">Awaiting review by the Maktabah team</div>
        </div>
      </div>
    );
  }

  function getCheckBadge(s: string) {
    if (s === "official_channel") return <BadgeCheck size={16} className="text-green-600 shrink-0" />;
    if (s === "institution_verified") return <ShieldCheck size={16} className="text-blue-600 shrink-0" />;
    return null;
  }

  return (
    <Link
      href={`/speakers/${speaker.slug}`}
      className="group flex items-center gap-6 rounded-2xl border border-line bg-card p-5 hover:shadow-lg hover:border-forest/20 transition-all active:scale-[0.99] w-full"
    >
      {/* Avatar */}
      <div className="h-16 w-16 md:h-[72px] md:w-[72px] rounded-full bg-cream-2 overflow-hidden flex-shrink-0 ring-4 ring-cream shadow-sm relative">
        {speaker.avatar_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={speaker.avatar_url}
            alt={speaker.name}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-forest-soft to-forest-deep flex items-center justify-center text-cream font-serif text-lg font-bold">
            {speaker.name.charAt(0)}
          </div>
        )}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="font-semibold text-lg text-ink group-hover:text-forest transition leading-none">
            {speaker.name}
          </h3>
          {getCheckBadge(status)}
        </div>
        
        {speaker.short_role && (
          <p className="text-xs text-ink-muted leading-relaxed font-medium">
            {speaker.short_role}
          </p>
        )}
        
        {speaker.affiliation && (
          <div className="flex items-center gap-1.5 text-xs text-ink-faint mt-1 leading-none">
            <Building2 size={12} />
            <span>{speaker.affiliation}</span>
          </div>
        )}

        <div className="mt-3 flex flex-wrap gap-1.5 items-center">
          {speaker.topics?.slice(0, 4).map((t) => (
            <Badge key={t} tone="outline" className="bg-paper text-ink-muted text-[10px] py-0 px-2 rounded-full font-medium">
              {t}
            </Badge>
          ))}
          {speaker.primary_language && (
            <div className="flex items-center gap-1 text-[10px] text-ink-faint ml-2 font-medium">
              <Globe size={11} />
              <span>{speaker.primary_language}</span>
            </div>
          )}
        </div>
      </div>

      {/* Status Box */}
      {getStatusBlock(status)}

      {/* Navigation chevron */}
      <div className="h-9 w-9 rounded-full bg-cream-2/40 border border-line flex items-center justify-center text-ink-faint group-hover:text-forest group-hover:bg-forest-faint shrink-0 transition duration-300">
        <ChevronRight size={16} />
      </div>
    </Link>
  );
}
