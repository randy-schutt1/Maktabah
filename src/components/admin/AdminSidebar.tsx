"use client";

import Link from "next/link";
import type { ComponentType } from "react";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Files,
  CheckSquare,
  CheckCircle2,
  Flag,
  Sparkles,
  Tags,
  Users,
  Layers,
  Link2,
  BarChart3,
  Settings,
  LogOut,
  HelpCircle,
  Star,
  MessageSquare,
  Pencil,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";
import { signOutAdmin } from "@/lib/auth-actions";

type SidebarCounts = {
  needsReview: number;
  flags: number;
  suggestions: number;
};

function sections(counts: SidebarCounts): { title: string; items: { label: string; href: string; icon: ComponentType<{ size?: number }>; badge?: number | string; tone?: string }[] }[] {
  return [
    {
      title: "Overview",
      items: [
        { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
        { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
        { label: "All Content", href: "/admin/content", icon: Files },
      ],
    },
    {
      title: "Content",
      items: [
        { label: "Featured", href: "/admin/featured", icon: Star },
        { label: "Needs Review", href: "/admin/review", icon: CheckSquare, badge: counts.needsReview, tone: "amber" },
        { label: "Published", href: "/admin/published", icon: CheckCircle2 },
        { label: "Flagged", href: "/admin/flagged", icon: Flag, badge: counts.flags, tone: "rose" },
        { label: "Suggested Resources", href: "/admin/suggestions", icon: Sparkles, badge: counts.suggestions, tone: "blue" },
        { label: "Site Feedback", href: "/admin/site-suggestions", icon: MessageSquare },
      ],
    },
    {
      title: "Manage",
      items: [
        { label: "Site Content", href: "/admin/site-content", icon: Pencil },
        { label: "Topics", href: "/admin/topics", icon: Tags },
        { label: "Speakers", href: "/admin/speakers", icon: Users },
        { label: "Series", href: "/admin/series", icon: Layers },
      ],
    },
    {
      title: "Quality",
      items: [
        { label: "Broken Links", href: "/admin/broken-links", icon: Link2 },
        { label: "Reports", href: "/admin/reports", icon: BarChart3 },
      ],
    },
    {
      title: "Settings",
      items: [
        { label: "Users", href: "/admin/users", icon: Users },
        { label: "Settings", href: "/admin/settings", icon: Settings },
      ],
    },
  ];
}

export function AdminSidebar({ counts }: { counts: SidebarCounts }) {
  const pathname = usePathname();
  const navSections = sections(counts);
  return (
    <aside className="h-screen w-64 bg-forest-deep text-cream/90 flex flex-col sticky top-0">
      <div className="px-5 py-5 border-b border-cream/10">
        <Logo dark />
      </div>
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5 text-sm">
        {navSections.map((sec) => (
          <div key={sec.title}>
            <div className="px-2 mb-2 text-[10px] uppercase tracking-[0.18em] text-cream/40">
              {sec.title}
            </div>
            <ul className="space-y-0.5">
              {sec.items.map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href !== "/admin" && pathname.startsWith(item.href));
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 px-2 py-2 rounded-md transition-colors",
                        active
                          ? "bg-forest text-cream"
                          : "text-cream/70 hover:bg-forest/40 hover:text-cream"
                      )}
                    >
                      <item.icon size={16} />
                      <span className="flex-1">{item.label}</span>
                      {typeof item.badge !== "undefined" && (
                        <span
                          className={cn(
                            "px-1.5 py-0.5 rounded-full text-[10px] font-medium",
                            item.tone === "amber" && "bg-amber/20 text-amber",
                            item.tone === "rose" && "bg-rose/20 text-rose",
                            item.tone === "blue" && "bg-info/20 text-info"
                          )}
                        >
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      <div className="border-t border-cream/10 p-3 space-y-1 text-sm">
        <Link href="/" className="flex items-center gap-3 px-2 py-2 rounded-md text-cream/70 hover:bg-forest/40 hover:text-cream">
          <HelpCircle size={16} /> Help center
        </Link>
        <form action={signOutAdmin}>
          <button
            type="submit"
            className="w-full flex items-center gap-3 px-2 py-2 rounded-md text-cream/70 hover:bg-forest/40 hover:text-cream text-left"
          >
            <LogOut size={16} /> Sign out
          </button>
        </form>
      </div>
    </aside>
  );
}
