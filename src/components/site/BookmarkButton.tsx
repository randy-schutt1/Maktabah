import { Bookmark } from "lucide-react";
import { toggleContentBookmark, toggleSeriesBookmark } from "@/lib/bookmark-actions";
import {
  getCurrentUser,
} from "@/lib/supabase-server";
import { isContentBookmarked, isSeriesBookmarked } from "@/lib/queries";

type BaseProps = {
  /** Path to revalidate after the toggle and to bounce signed-out users back to. */
  returnTo: string;
  /** Visual style — "icon" is a circular icon button; "pill" is a labeled chip. */
  variant?: "icon" | "pill";
  /** Override the label when variant="pill". */
  saveLabel?: string;
  savedLabel?: string;
};

type ContentProps = BaseProps & { contentId: string; seriesId?: never };
type SeriesProps = BaseProps & { seriesId: string; contentId?: never };

/**
 * Server component. Reads bookmark state once on the server, renders a form
 * that posts to the appropriate server action.
 */
export async function BookmarkButton(props: ContentProps | SeriesProps) {
  const {
    returnTo,
    variant = "icon",
    saveLabel = "Save",
    savedLabel = "Saved",
  } = props;

  const user = await getCurrentUser();
  const isSeries = "seriesId" in props && !!props.seriesId;
  const isBookmarked = user
    ? isSeries
      ? await isSeriesBookmarked(user.id, props.seriesId!)
      : await isContentBookmarked(user.id, props.contentId!)
    : false;

  const action = isSeries ? toggleSeriesBookmark : toggleContentBookmark;
  const idFieldName = isSeries ? "series_id" : "content_id";
  const idFieldValue = isSeries ? props.seriesId! : props.contentId!;

  // Signed-out: render a non-form link to /signin
  if (!user) {
    return (
      <a
        href={`/signin?next=${encodeURIComponent(returnTo)}`}
        title="Sign in to save"
        className={
          variant === "icon"
            ? "h-9 w-9 grid place-items-center rounded-full border border-line bg-card text-ink-muted hover:text-forest hover:border-forest/40 transition"
            : "inline-flex items-center gap-2 h-9 px-3 rounded-full border border-line bg-card text-ink-muted text-xs font-semibold hover:text-forest"
        }
      >
        <Bookmark size={14} />
        {variant === "pill" && <span>Save</span>}
      </a>
    );
  }

  return (
    <form action={action}>
      <input type="hidden" name={idFieldName} value={idFieldValue} />
      <input type="hidden" name="return_to" value={returnTo} />
      <button
        type="submit"
        title={isBookmarked ? "Remove from saved" : "Save for later"}
        className={
          variant === "icon"
            ? `h-9 w-9 grid place-items-center rounded-full border transition ${
                isBookmarked
                  ? "bg-forest text-cream border-forest"
                  : "border-line bg-card text-ink-muted hover:text-forest hover:border-forest/40"
              }`
            : `inline-flex items-center gap-2 h-9 px-3 rounded-full border text-xs font-semibold transition ${
                isBookmarked
                  ? "bg-forest text-cream border-forest"
                  : "border-line bg-card text-ink-muted hover:text-forest hover:border-forest/40"
              }`
        }
      >
        <Bookmark size={14} fill={isBookmarked ? "currentColor" : "none"} />
        {variant === "pill" && <span>{isBookmarked ? savedLabel : saveLabel}</span>}
      </button>
    </form>
  );
}
