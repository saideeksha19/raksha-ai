"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  ShieldAlert,
  BookOpenText,
  Bot,
  LifeBuoy,
  Users,
  IdCard,
  ClipboardCheck,
  FlaskConical,
  Menu,
  X,
  Wifi,
  WifiOff,
} from "lucide-react";
import { useOnlineStatus } from "@/lib/useOnlineStatus";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/command-center", label: "Command Center", icon: ShieldAlert },
  { href: "/ai-intelligence", label: "AI Guidance", icon: Bot },
  { href: "/first-aid", label: "First Aid", icon: BookOpenText },
  { href: "/offline-brain", label: "Offline Brain", icon: LifeBuoy },
  { href: "/contacts", label: "Trusted Contacts", icon: Users },
  { href: "/medical-id", label: "Medical ID", icon: IdCard },
  { href: "/preparedness", label: "Preparedness", icon: ClipboardCheck },
  { href: "/playground", label: "Evaluator Playground", icon: FlaskConical },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const connectivity = useOnlineStatus();

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-navy-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 shrink-0 items-center gap-3">
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <ShieldAlert className="text-emergency h-6 w-6" aria-hidden />
              <div className="leading-tight">
                <div className="font-semibold text-sm sm:text-base">Raksha AI</div>
                <div className="text-[11px] sm:text-xs text-slate-400">When Every Second Matters</div>
              </div>
            </Link>
            <div className="hidden sm:block" aria-live="polite">
              {connectivity === "online" ? (
                <StatusBadge tone="success" className="whitespace-nowrap">
                  <Wifi className="h-3.5 w-3.5" aria-hidden /> ONLINE
                </StatusBadge>
              ) : (
                <StatusBadge tone="danger" className="whitespace-nowrap">
                  <WifiOff className="h-3.5 w-3.5" aria-hidden /> OFFLINE
                </StatusBadge>
              )}
            </div>
          </div>

          <nav className="hidden xl:flex shrink-0 items-center gap-1" aria-label="Primary">
            {nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] transition",
                    active
                      ? "bg-white/10 text-white"
                      : "text-slate-300 hover:bg-white/5 hover:text-slate-100"
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  <item.icon className="h-4 w-4" aria-hidden />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="sm:hidden" aria-live="polite">
              {connectivity === "offline" ? (
                <StatusBadge tone="danger"><WifiOff className="h-3.5 w-3.5" aria-hidden /> OFFLINE</StatusBadge>
              ) : null}
            </div>
            <Link href="/command-center" className="btn-primary hidden md:inline-flex xl:hidden text-sm px-3 py-2">
              Command Center
            </Link>
            <button
              type="button"
              className="xl:hidden btn-secondary p-2"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open ? (
          <nav
            id="mobile-nav"
            className="xl:hidden border-t border-white/10 bg-navy-950"
            aria-label="Mobile"
          >
            <div className="mx-auto max-w-7xl px-4 py-3 grid gap-1 sm:grid-cols-2 sm:px-6">
              {nav.map((item) => {
                const active = pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-3 text-sm",
                      active ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5 hover:text-white"
                    )}
                    aria-current={active ? "page" : undefined}
                  >
                    <item.icon className="h-4 w-4" aria-hidden />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </nav>
        ) : null}
      </header>

      {connectivity === "offline" ? (
        <div className="border-b border-amber-400/20 bg-amber-500/10">
          <div className="mx-auto max-w-7xl px-4 py-2 text-sm text-amber-100 sm:px-6" role="status">
            You appear to be offline. Core guidance on this page remains available, but AI/network features may be
            limited. In an immediate emergency, contact local emergency services (e.g. 112 in India) if possible.
          </div>
        </div>
      ) : null}

      <main id="main" className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
        {children}
      </main>

      <footer className="border-t border-white/10 mt-auto">
        <div className="mx-auto max-w-7xl px-4 py-6 text-sm text-slate-400 sm:px-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>Raksha AI — Web (New). Android implementation preserved as historical work.</div>
            <div className="flex gap-4">
              <Link href="/about" className="hover:text-slate-200">About & Provenance</Link>
              <Link href="/safety" className="hover:text-slate-200">Safety & Boundaries</Link>
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            A website cannot guarantee emergency response or replace local emergency services.
          </p>
        </div>
      </footer>
    </div>
  );
}
