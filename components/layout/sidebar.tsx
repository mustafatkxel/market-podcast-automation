"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  CalendarDays,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  FolderKanban,
  Home,
  Layers3,
  Library,
  Mic2,
  Network,
  Radio,
  Settings,
  Sparkles,
  UploadCloud,
  Users,
  WandSparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import { projectStatusMeta } from "@/lib/status";
import { projects } from "@/lib/mock-data";
import { cn, initials } from "@/lib/utils";

const mainNav = [
  { label: "Dashboard", href: "/dashboard", icon: Home },
  { label: "Projects", href: "/dashboard/projects", icon: FolderKanban },
  { label: "AI Planning", href: "/dashboard/planning", icon: WandSparkles },
  { label: "Scheduling", href: "/dashboard/scheduling", icon: CalendarDays },
  { label: "Recording Studio", href: "/dashboard/recording", icon: Radio },
  { label: "Uploads", href: "/dashboard/uploads", icon: UploadCloud },
  { label: "Post-Production", href: "/dashboard/post-production", icon: Sparkles },
  { label: "Clips", href: "/dashboard/clips", icon: Clapperboard },
  { label: "Repurposing", href: "/dashboard/repurposing", icon: Layers3 },
  { label: "Review & Approval", href: "/dashboard/review", icon: CheckSquare },
  { label: "Publishing", href: "/dashboard/publishing", icon: Network },
  { label: "Analytics", href: "/dashboard/analytics", icon: BarChart3 }
];

const managementNav = [
  { label: "Media Library", href: "/dashboard/media", icon: Library },
  { label: "Integrations", href: "/dashboard/integrations", icon: Network },
  { label: "Team", href: "/dashboard/team", icon: Users },
  { label: "Settings", href: "/dashboard/settings", icon: Settings }
];

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onCollapsedChange: (value: boolean) => void;
  onMobileOpenChange: (value: boolean) => void;
}

function NavGroup({
  title,
  items,
  collapsed,
  onNavigate
}: {
  title: string;
  items: typeof mainNav;
  collapsed: boolean;
  onNavigate: () => void;
}) {
  const pathname = usePathname();

  return (
    <div className="space-y-1.5">
      {!collapsed ? (
        <p className="px-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-slate-500">{title}</p>
      ) : null}
      <div className="grid gap-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "group relative flex min-h-10 items-center gap-2.5 rounded-xl border border-transparent px-2.5 text-[0.84rem] font-medium text-slate-400 transition-all duration-200 hover:border-white/10 hover:bg-white/8 hover:text-white",
                active && "border-white/10 bg-white/10 text-white shadow-[0_0_32px_rgba(34,211,238,0.12)]",
                collapsed && "justify-center px-2"
              )}
              aria-current={active ? "page" : undefined}
            >
              {active ? (
                <span className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-gradient-to-b from-cyan-300 via-fuchsia-300 to-emerald-300" />
              ) : null}
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {!collapsed ? <span className="truncate">{item.label}</span> : null}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export function Sidebar({ collapsed, mobileOpen, onCollapsedChange, onMobileOpenChange }: SidebarProps) {
  const activeProject = projects[0];

  return (
    <>
      <button
        className={cn(
          "fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition md:hidden",
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        type="button"
        aria-label="Close navigation"
        onClick={() => onMobileOpenChange(false)}
      />
      <aside
        className={cn(
          "fixed bottom-0 left-0 top-0 z-50 flex flex-col border-r border-white/10 bg-slate-950/78 p-2.5 text-white shadow-2xl backdrop-blur-2xl transition-all duration-300 md:sticky md:z-20 md:h-screen",
          collapsed ? "w-[5rem]" : "w-[16.75rem]",
          mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}
      >
        <div className={cn("flex px-1.5 py-2", collapsed ? "flex-col items-center gap-2" : "items-center justify-between gap-3")}>
          <div className={cn("flex min-w-0 items-center gap-3", collapsed && "justify-center")}>
            <div className="relative grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-cyan-300 via-fuchsia-400 to-emerald-300 text-slate-950 shadow-[0_0_36px_rgba(34,211,238,0.24)]">
              <Mic2 className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />
            </div>
            {!collapsed ? (
              <div className="min-w-0">
                <p className="truncate text-[0.95rem] font-bold">PodCoast AI</p>
                <p className="truncate text-xs text-slate-400">Marketing Content Studio</p>
              </div>
            ) : null}
          </div>
          <Button
            variant="icon"
            className="hidden h-8 min-h-8 w-8 rounded-xl md:inline-flex"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={() => onCollapsedChange(!collapsed)}
          >
            {collapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
          </Button>
        </div>

        <div className={cn("my-2 rounded-2xl border border-white/10 bg-white/7 p-3", collapsed && "p-2")}>
          {!collapsed ? (
            <>
              <div className="flex items-center gap-3">
                <img src={activeProject.logoUrl} alt="" className="h-9 w-9 rounded-xl object-cover" />
                <div className="min-w-0">
                  <p className="truncate text-[0.84rem] font-semibold">{activeProject.name}</p>
                  <p className="truncate text-xs text-slate-400">Workspace: Studio One</p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between gap-2">
                <StatusBadge meta={projectStatusMeta[activeProject.status]} />
                <span className="text-xs text-slate-500">{activeProject.episodeCount} eps</span>
              </div>
            </>
          ) : (
            <img src={activeProject.logoUrl} alt="" className="mx-auto h-9 w-9 rounded-xl object-cover" />
          )}
        </div>

        <nav className="min-h-0 flex-1 space-y-5 overflow-y-auto pr-1">
          <NavGroup title="Main" items={mainNav} collapsed={collapsed} onNavigate={() => onMobileOpenChange(false)} />
          <NavGroup
            title="Management"
            items={managementNav}
            collapsed={collapsed}
            onNavigate={() => onMobileOpenChange(false)}
          />
        </nav>

        <div className={cn("mt-3 rounded-2xl border border-white/10 bg-white/7 p-3", collapsed && "p-2")}>
          <div className={cn("flex items-center gap-3", collapsed && "justify-center")}>
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 text-xs font-bold">
              {initials(activeProject.hostName)}
            </div>
            {!collapsed ? (
              <div className="min-w-0">
                <p className="truncate text-[0.84rem] font-semibold">{activeProject.hostName}</p>
                <p className="truncate text-xs text-slate-400">Owner</p>
              </div>
            ) : null}
          </div>
        </div>

      </aside>
    </>
  );
}
