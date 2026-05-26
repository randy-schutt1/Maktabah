import Link from "next/link";
import { ArrowUp, ArrowDown, ChevronsUpDown } from "lucide-react";

type SortDir = "asc" | "desc";

export function SortableHeader({
  label,
  field,
  currentSort,
  currentDir,
  basePath,
  preserve = {},
  align = "left",
  className = "",
  defaultDir = "asc",
}: {
  label: string;
  field: string;
  currentSort?: string;
  currentDir?: SortDir;
  basePath: string;
  preserve?: Record<string, string | undefined>;
  align?: "left" | "right" | "center";
  className?: string;
  defaultDir?: SortDir;
}) {
  const active = currentSort === field;
  // Toggle direction when re-clicking the active column. Otherwise use the
  // column's natural default (e.g. "updated" defaults to desc).
  const nextDir: SortDir = active
    ? currentDir === "asc"
      ? "desc"
      : "asc"
    : defaultDir;

  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(preserve)) {
    if (v) params.set(k, v);
  }
  params.set("sort", field);
  params.set("dir", nextDir);
  const href = `${basePath}?${params.toString()}`;

  const alignClass =
    align === "right"
      ? "text-right"
      : align === "center"
        ? "text-center"
        : "text-left";

  return (
    <th className={`${alignClass} px-3 py-3 ${className}`}>
      <Link
        href={href}
        className={`inline-flex items-center gap-1 hover:text-ink transition ${
          active ? "text-ink font-semibold" : ""
        }`}
      >
        {label}
        {active ? (
          currentDir === "asc" ? (
            <ArrowUp size={11} />
          ) : (
            <ArrowDown size={11} />
          )
        ) : (
          <ChevronsUpDown size={11} className="opacity-40" />
        )}
      </Link>
    </th>
  );
}

/** Normalize raw search-param values into `{ sort, dir }`. */
export function parseSort<T extends string>(
  raw: { sort?: string; dir?: string } | undefined,
  allowed: readonly T[],
  fallback: { sort: T; dir: SortDir }
): { sort: T; dir: SortDir } {
  const sort = (allowed as readonly string[]).includes(raw?.sort ?? "")
    ? (raw!.sort as T)
    : fallback.sort;
  const dir: SortDir = raw?.dir === "asc" || raw?.dir === "desc"
    ? raw.dir
    : fallback.dir;
  return { sort, dir };
}
