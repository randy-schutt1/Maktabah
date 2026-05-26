import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { AdminKpi } from "@/components/admin/AdminKpi";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { getSupabaseAdmin } from "@/lib/supabase";
import { requireAdmin } from "@/lib/admin-guard";
import {
  ThumbsUp,
  ThumbsDown,
  Eye,
  AlertTriangle,
  Flame,
  ShieldAlert,
} from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AdminAnalyticsPage() {
  await requireAdmin();
  const sb = getSupabaseAdmin();

  // 1. Fetch all content view events
  const { data: rawEvents } = await sb
    .from("content_view_events")
    .select("*")
    .order("created_at", { ascending: false });

  const events = rawEvents || [];

  // 2. Fetch flags (unresolved/new ones)
  const { data: rawFlags } = await sb
    .from("content_flags")
    .select("*")
    .order("created_at", { ascending: false });
  const flags = rawFlags || [];

  // 3. Resolve content titles & speakers
  const contentIds = Array.from(
    new Set(
      [
        ...events.map((e) => e.content_item_id),
        ...flags.map((f) => f.content_item_id),
      ].filter(Boolean)
    )
  );

  const contentMap = new Map();
  const speakersMap = new Map();

  if (contentIds.length > 0) {
    const { data: items } = await sb
      .from("content_items")
      .select("id, title, slug, content_type, speaker_id")
      .in("id", contentIds);

    if (items) {
      items.forEach((item) => contentMap.set(item.id, item));
      const speakerIds = Array.from(
        new Set(items.map((i) => i.speaker_id).filter(Boolean))
      );

      if (speakerIds.length > 0) {
        const { data: speakers } = await sb
          .from("speakers")
          .select("id, name")
          .in("id", speakerIds);
        speakers?.forEach((s) => speakersMap.set(s.id, s.name));
      }
    }
  }

  // 4. Calculate analytics aggregates
  let totalViews = 0;
  let totalLikes = 0;
  let totalDislikes = 0;

  // Key: content_item_id -> { views: 0, likes: 0, dislikes: 0 }
  const statsMap = new Map<string, { views: number; likes: number; dislikes: number }>();

  events.forEach((e) => {
    if (e.event_type === "view") totalViews++;
    else if (e.event_type === "like") totalLikes++;
    else if (e.event_type === "dislike") totalDislikes++;

    if (e.content_item_id) {
      if (!statsMap.has(e.content_item_id)) {
        statsMap.set(e.content_item_id, { views: 0, likes: 0, dislikes: 0 });
      }
      const s = statsMap.get(e.content_item_id)!;
      if (e.event_type === "view") s.views++;
      else if (e.event_type === "like") s.likes++;
      else if (e.event_type === "dislike") s.dislikes++;
    }
  });

  const processedItems = Array.from(statsMap.entries()).map(([id, stats]) => {
    const item = contentMap.get(id);
    const speakerName = item?.speaker_id ? speakersMap.get(item.speaker_id) : null;
    return {
      id,
      title: item?.title || "Unknown Lecture",
      slug: item?.slug || "",
      contentType: item?.content_type || "Video",
      speakerName: speakerName || "Unknown Speaker",
      views: stats.views,
      likes: stats.likes,
      dislikes: stats.dislikes,
    };
  });

  // Sort by views desc
  const topWatched = [...processedItems]
    .sort((a, b) => b.views - a.views)
    .slice(0, 8);

  // Highly disliked videos (>= 3 dislikes)
  const highlyDisliked = processedItems.filter((item) => item.dislikes >= 3);

  // Active open flags
  const activeFlags = flags.filter((f) => f.status === "new");

  // Calculate stats
  const likesRatio = totalLikes + totalDislikes > 0
    ? Math.round((totalLikes / (totalLikes + totalDislikes)) * 100)
    : 100;

  // Formulate a beautiful donut representation of likes/dislikes ratio
  const totalFeedback = totalLikes + totalDislikes;
  const likesPercentage = totalFeedback > 0 ? (totalLikes / totalFeedback) * 100 : 100;
  const dislikesPercentage = totalFeedback > 0 ? (totalDislikes / totalFeedback) * 100 : 0;

  return (
    <>
      <AdminTopbar subtitle="Analytics" />
      <div className="pb-12">
        {/* Title */}
        <div className="mb-6">
          <h1 className="serif text-2xl text-ink">Analytics & Curation</h1>
          <p className="text-sm text-ink-muted">
            Track user views, helpful feedback, and automatically identify content needing curation.
          </p>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mb-7">
          <AdminKpi
            label="Total Views"
            value={totalViews}
            icon={Eye}
            tone="green"
            subtitle="Video plays"
          />
          <AdminKpi
            label="Beneficial (Likes)"
            value={totalLikes}
            icon={ThumbsUp}
            tone="green"
            subtitle="Helpful votes"
          />
          <AdminKpi
            label="Unhelpful (Dislikes)"
            value={totalDislikes}
            icon={ThumbsDown}
            tone="rose"
            subtitle="Review candidates"
          />
          <AdminKpi
            label="Approval Rate"
            value={`${likesRatio}%`}
            icon={Flame}
            tone={likesRatio >= 80 ? "green" : likesRatio >= 50 ? "amber" : "rose"}
            subtitle="Likes ratio"
          />
          <AdminKpi
            label="Highly Disliked"
            value={highlyDisliked.length}
            icon={ShieldAlert}
            tone={highlyDisliked.length > 0 ? "rose" : "green"}
            subtitle=">= 3 dislikes"
          />
        </div>

        {/* Feedback visual breakdown */}
        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-6 mb-7">
          {/* Top Watched */}
          <div className="rounded-xl border border-line bg-card p-5">
            <h2 className="font-medium text-ink mb-1">Top Viewed Lectures</h2>
            <p className="text-xs text-ink-muted mb-4">
              Most popular content by actual user play sessions.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-line text-ink-muted uppercase tracking-wider text-[10px]">
                    <th className="py-2.5 font-medium">Lecture Title</th>
                    <th className="py-2.5 font-medium">Speaker</th>
                    <th className="py-2.5 font-medium text-right">Views</th>
                    <th className="py-2.5 font-medium text-right">Likes</th>
                    <th className="py-2.5 font-medium text-right">Dislikes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line text-ink">
                  {topWatched.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-ink-muted">
                        No play events recorded yet.
                      </td>
                    </tr>
                  ) : (
                    topWatched.map((item) => (
                      <tr key={item.id} className="hover:bg-cream-2/20">
                        <td className="py-2.5 pr-3 font-medium line-clamp-1 max-w-[240px]">
                          <Link
                            href={`/content/${item.slug}`}
                            target="_blank"
                            className="hover:text-forest transition"
                          >
                            {item.title}
                          </Link>
                        </td>
                        <td className="py-2.5 text-ink-muted">{item.speakerName}</td>
                        <td className="py-2.5 text-right font-semibold">{item.views}</td>
                        <td className="py-2.5 text-right text-forest font-medium">+{item.likes}</td>
                        <td className="py-2.5 text-right text-rose font-medium">-{item.dislikes}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Feedback Ratio card */}
          <div className="rounded-xl border border-line bg-card p-5 flex flex-col justify-between">
            <div>
              <h2 className="font-medium text-ink mb-1">Community Sentiment</h2>
              <p className="text-xs text-ink-muted mb-6">
                Ratio of beneficial vs unhelpful clicks on video player.
              </p>
              
              <div className="flex items-center gap-6 my-4">
                <svg viewBox="0 0 100 100" className="h-28 w-28 -rotate-90 flex-shrink-0">
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#efe7d7" strokeWidth="12" />
                  {totalFeedback > 0 ? (
                    <>
                      {/* Likes circle */}
                      <circle
                        cx="50"
                        cy="50"
                        r="38"
                        fill="none"
                        stroke="#1b4332"
                        strokeWidth="12"
                        strokeDasharray={`${(totalLikes / totalFeedback) * 2 * Math.PI * 38} ${2 * Math.PI * 38}`}
                      />
                      {/* Dislikes circle */}
                      <circle
                        cx="50"
                        cy="50"
                        r="38"
                        fill="none"
                        stroke="#b94f5a"
                        strokeWidth="12"
                        strokeDasharray={`${(totalDislikes / totalFeedback) * 2 * Math.PI * 38} ${2 * Math.PI * 38}`}
                        strokeDashoffset={-((totalLikes / totalFeedback) * 2 * Math.PI * 38)}
                      />
                    </>
                  ) : (
                    <circle cx="50" cy="50" r="38" fill="none" stroke="#2d6a4f" strokeWidth="12" />
                  )}
                </svg>
                <div className="flex-1 space-y-3">
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-forest mb-1">
                      <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded bg-forest-deep inline-block" /> Beneficial</span>
                      <span>{likesPercentage.toFixed(0)}%</span>
                    </div>
                    <div className="text-xs text-ink-muted">{totalLikes} votes</div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-rose mb-1">
                      <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded bg-rose inline-block" /> Unhelpful</span>
                      <span>{dislikesPercentage.toFixed(0)}%</span>
                    </div>
                    <div className="text-xs text-ink-muted">{totalDislikes} votes</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="text-[11px] text-ink-muted border-t border-line pt-4 leading-relaxed">
              <strong>Teacher Curation Model:</strong> Ratings totals are completely hidden from the public to avoid peer pressure or discouragement. Poorly rated videos with &ge; 3 dislikes are automatically highlighted below for your pedagogical review.
            </div>
          </div>
        </div>

        {/* Highly Disliked & Curation Flags */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Action Required: Highly Disliked */}
          <div className="rounded-xl border border-line bg-card p-5">
            <div className="flex items-center gap-2 mb-1">
              <ShieldAlert className="text-rose" size={18} />
              <h2 className="font-medium text-ink font-sans">Pedagogical Review (&ge; 3 Dislikes)</h2>
            </div>
            <p className="text-xs text-ink-muted mb-4">
              These videos have received repeated negative feedback from users.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-line text-ink-muted uppercase tracking-wider text-[10px]">
                    <th className="py-2.5 font-medium">Lecture</th>
                    <th className="py-2.5 font-medium text-center">Dislikes</th>
                    <th className="py-2.5 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line text-ink">
                  {highlyDisliked.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="py-8 text-center text-ink-muted">
                        No videos currently meet the curation threshold. Excellent!
                      </td>
                    </tr>
                  ) : (
                    highlyDisliked.map((item) => (
                      <tr key={item.id} className="hover:bg-cream-2/20">
                        <td className="py-2.5 pr-3">
                          <div className="font-semibold">{item.title}</div>
                          <div className="text-[10px] text-ink-faint">{item.speakerName} • {item.contentType}</div>
                        </td>
                        <td className="py-2.5 text-center text-rose font-bold text-sm">
                          {item.dislikes}
                        </td>
                        <td className="py-2.5 text-right whitespace-nowrap">
                          <div className="flex items-center justify-end gap-1.5">
                            <ButtonLink
                              href={`/admin/content/${item.id}/edit`}
                              variant="secondary"
                              size="sm"
                            >
                              Edit
                            </ButtonLink>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Active Flags */}
          <div className="rounded-xl border border-line bg-card p-5">
            <div className="flex items-center gap-2 mb-1">
              <AlertTriangle className="text-amber" size={18} />
              <h2 className="font-medium text-ink font-sans">Active Issue Reports</h2>
            </div>
            <p className="text-xs text-ink-muted mb-4">
              Unresolved flag reports submitted directly by users on video frames.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-line text-ink-muted uppercase tracking-wider text-[10px]">
                    <th className="py-2.5 font-medium">Issue</th>
                    <th className="py-2.5 font-medium">Details</th>
                    <th className="py-2.5 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line text-ink">
                  {activeFlags.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="py-8 text-center text-ink-muted">
                        No outstanding flags. All clear!
                      </td>
                    </tr>
                  ) : (
                    activeFlags.slice(0, 6).map((flag) => {
                      const item = contentMap.get(flag.content_item_id);
                      return (
                        <tr key={flag.id} className="hover:bg-cream-2/20">
                          <td className="py-2.5 pr-2">
                            <Badge tone="rose">{flag.issue_type.replace(/_/g, " ")}</Badge>
                            <div className="text-[10px] text-ink-faint truncate max-w-[120px] mt-1">
                              {item?.title || "Unknown Lecture"}
                            </div>
                          </td>
                          <td className="py-2.5 text-ink-muted max-w-[140px] truncate" title={flag.details || ""}>
                            {flag.details || "No details provided"}
                          </td>
                          <td className="py-2.5 text-right whitespace-nowrap">
                            <ButtonLink
                              href="/admin/flagged"
                              variant="secondary"
                              size="sm"
                            >
                              Review
                            </ButtonLink>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
