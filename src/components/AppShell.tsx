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
  ShieldCheck,
  Lock,
  HeartPulse,
  MapPin,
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

const trustStrip = [
  { icon: ShieldCheck, title: "Trusted & Verified", sub: "First-Aid Protocols" },
  { icon: HeartPulse, title: "Offline-First", sub: "Access" },
  { icon: Lock, title: "Privacy Focused", sub: "No Unnecessary Data" },
  { icon: MapPin, title: "For a Safer India", sub: "112 in emergencies" },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const connectivity = useOnlineStatus();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 shrink-0 items-center gap-3">
            <Link href="/" className="flex shrink-0 items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sage-100 text-sage-700">
                <ShieldCheck className="h-6 w-6" aria-hidden />
              </span>
              <span className="leading-tight">
                <span className="block text-[17px] font-semibold tracking-tight text-ink">
                  Raksha <span className="text-sage-600">AI</span>
                </span>
                <span className="block text-[11px] text-ink-soft">When Every Second Matters</span>
              </span>
            </Link>
            <div className="hidden lg:block" aria-live="polite">
              {connectivity === "online" ? (
                <StatusBadge tone="success" className="whitespace-nowrap">
                  <Wifi className="h-3.5 w-3.5" aria-hidden /> Online
                </StatusBadge>
              ) : (
                <StatusBadge tone="warning" className="whitespace-nowrap">
                  <WifiOff className="h-3.5 w-3.5" aria-hidden /> Offline
                </StatusBadge>
              )}
            </div>
          </div>

          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary">
            {nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] transition",
                    active
                      ? "bg-sage-50 font-medium text-sage-800"
                      : "text-ink-muted hover:bg-cream-50 hover:text-ink"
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
            <div className="lg:hidden" aria-live="polite">
              {connectivity === "offline" ? (
                <StatusBadge tone="warning"><WifiOff className="h-3.5 w-3.5" aria-hidden /> Offline</StatusBadge>
              ) : null}
            </div>
            <Link href="/command-center" className="btn-primary hidden text-sm md:inline-flex xl:hidden">
              Command Center
            </Link>
            <button
              type="button"
              className="btn-secondary p-2 xl:hidden"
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
            className="border-t border-line bg-white xl:hidden"
            aria-label="Mobile"
          >
            <div className="mx-auto grid max-w-7xl gap-1 px-4 py-3 sm:grid-cols-2 sm:px-6">
              {nav.map((item) => {
                const active = pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-3 text-sm",
                      active ? "bg-sage-50 font-medium text-sage-800" : "text-ink-muted hover:bg-cream-50 hover:text-ink"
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
        <div className="border-b border-coral-200 bg-coral-50">
          <div className="mx-auto max-w-7xl px-4 py-2 text-sm text-coral-700 sm:px-6" role="status">
            You appear to be offline. Core guidance on this page remains available, but AI/network features may be
            limited. In an immediate emergency, contact local emergency services (e.g. 112 in India) if possible.
          </div>
        </div>
      ) : null}

      <main id="main" className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
        {children}
      </main>

      <footer className="mt-auto border-t border-line bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {trustStrip.map((item) => (
              <li key={item.title} className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage-50 text-sage-600">
                  <item.icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-medium text-ink">{item.title}</span>
                  <span className="block text-xs text-ink-soft">{item.sub}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-2 border-t border-line pt-5 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between">
            <div>Raksha AI — Web (New). Android implementation preserved as historical work.</div>
            <div className="flex gap-4">
              <Link href="/about" className="hover:text-sage-700">About &amp; Provenance</Link>
              <Link href="/safety" className="hover:text-sage-700">Safety &amp; Boundaries</Link>
            </div>
          </div>
          <p className="mt-3 text-xs text-ink-soft">
            A website cannot guarantee emergency response or replace local emergency services. Raksha AI never calls,
            texts or dispatches help on its own.
          </p>
          <p className="mt-2 text-sm italic text-ink-soft">Raksha AI — Because Preparation Saves Lives.</p>
        </div>
      </footer>
    </div>
  );
}
