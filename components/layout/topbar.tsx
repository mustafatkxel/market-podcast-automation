"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import {
  Bell,
  ChevronDown,
  Command,
  LogOut,
  Menu,
  Moon,
  Plus,
  Radio,
  Search,
  Settings,
  Sun,
  User
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStudioTheme } from "@/components/providers";
import { projects } from "@/lib/mock-data";
import { showToast } from "@/components/ui/toast-provider";

function breadcrumbFromPath(pathname: string) {
  const parts = pathname.split("/").filter(Boolean).slice(1);
  if (!parts.length) return ["Dashboard"];
  return parts.map((part) =>
    part
      .replace(/-/g, " ")
      .replace(/\[(.+)\]/g, "$1")
      .replace(/\b\w/g, (char) => char.toUpperCase())
  );
}

export function Topbar({ onMenuClick }: { onMenuClick: () => void }) {
  const pathname = usePathname();
  const breadcrumbs = breadcrumbFromPath(pathname);
  const { theme, setTheme } = useStudioTheme();

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/45 backdrop-blur-2xl">
      <div className="flex min-h-18 items-center gap-3 px-4 sm:px-5 lg:px-6">
        <Button variant="icon" className="md:hidden" aria-label="Open navigation" onClick={onMenuClick}>
          <Menu className="h-4 w-4" aria-hidden="true" />
        </Button>

        <div className="hidden min-w-0 flex-1 md:block">
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <Link href="/dashboard" className="transition hover:text-white">
              Dashboard
            </Link>
            {breadcrumbs.map((crumb) => (
              <span key={crumb} className="flex items-center gap-2">
                <span className="text-slate-600">/</span>
                <span className="truncate text-slate-200">{crumb}</span>
              </span>
            ))}
          </div>
          <div className="mt-1.5 flex items-center gap-3">
            <DropdownMenu.Root>
              <DropdownMenu.Trigger asChild>
                <button className="flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-white/12">
                  <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_16px_rgba(16,185,129,0.8)]" />
                  {projects[0].name}
                  <ChevronDown className="h-4 w-4 text-slate-400" aria-hidden="true" />
                </button>
              </DropdownMenu.Trigger>
              <DropdownMenu.Portal>
                <DropdownMenu.Content className="glass-strong z-50 min-w-56 rounded-3xl p-2 text-white">
                  {projects.map((project) => (
                    <DropdownMenu.Item
                      key={project.id}
                      className="flex cursor-pointer items-center gap-3 rounded-2xl px-3 py-2 text-sm outline-none transition hover:bg-white/10"
                      onSelect={() => showToast(`${project.name} selected`)}
                    >
                      <img src={project.logoUrl} alt="" className="h-8 w-8 rounded-xl" />
                      <span>{project.name}</span>
                    </DropdownMenu.Item>
                  ))}
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>
          </div>
        </div>

        <div className="relative hidden w-full max-w-sm items-center lg:flex">
          <Search className="pointer-events-none absolute left-3 h-4 w-4 text-slate-500" aria-hidden="true" />
          <input
            aria-label="Search studio"
            placeholder="Search episodes, assets, guests"
            className="h-11 w-full rounded-2xl border border-white/10 bg-white/8 pl-10 pr-12 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/50 focus:ring-2 focus:ring-cyan-300/20"
          />
          <span className="absolute right-2 inline-flex items-center gap-1 rounded-xl border border-white/10 bg-black/20 px-2 py-1 text-xs text-slate-500">
            <Command className="h-3 w-3" aria-hidden="true" /> K
          </span>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <Button variant="secondary" className="hidden xl:inline-flex" asChild>
            <Link href="/dashboard/episodes/new">
              <Plus className="h-4 w-4" aria-hidden="true" />
              Create Episode
            </Link>
          </Button>
          <Button variant="primary" className="hidden sm:inline-flex" asChild>
            <Link href="/dashboard/recording">
              <Radio className="h-4 w-4" aria-hidden="true" />
              Record Now
            </Link>
          </Button>
          <Button
            variant="icon"
            className="inline-flex"
            aria-label="Toggle theme"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <Sun className="theme-icon-dark h-4 w-4" aria-hidden="true" />
            <Moon className="theme-icon-light h-4 w-4" aria-hidden="true" />
          </Button>
          <Button
            variant="icon"
            className="hidden sm:inline-flex"
            aria-label="Notifications"
            onClick={() => showToast("No new critical alerts")}
          >
            <Bell className="h-4 w-4" aria-hidden="true" />
          </Button>

          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <button className="hidden h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-300/20 to-fuchsia-300/20 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/10 sm:grid">
                MC
              </button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content align="end" className="glass-strong z-50 min-w-52 rounded-3xl p-2 text-white">
                <DropdownMenu.Item className="flex cursor-pointer items-center gap-2 rounded-2xl px-3 py-2 text-sm outline-none hover:bg-white/10">
                  <User className="h-4 w-4" aria-hidden="true" /> Profile
                </DropdownMenu.Item>
                <DropdownMenu.Item className="flex cursor-pointer items-center gap-2 rounded-2xl px-3 py-2 text-sm outline-none hover:bg-white/10">
                  <Settings className="h-4 w-4" aria-hidden="true" /> Settings
                </DropdownMenu.Item>
                <DropdownMenu.Separator className="my-2 h-px bg-white/10" />
                <DropdownMenu.Item className="flex cursor-pointer items-center gap-2 rounded-2xl px-3 py-2 text-sm text-rose-100 outline-none hover:bg-rose-500/10">
                  <LogOut className="h-4 w-4" aria-hidden="true" /> Sign out
                </DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </div>
      </div>
    </header>
  );
}
