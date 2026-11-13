import Link from "next/link";
import { ShieldAlert, Bot, HeartPulse, LifeBuoy, Users, IdCard } from "lucide-react";
import { Alert } from "@/components/ui/Alert";

const modules = [
  { href: "/command-center", title: "Emergency Command Center", desc: "Functional: 5s cancellable countdown, practice mode, situation guidance, user-initiated 112/message prep, location assist.", icon: ShieldAlert, live: true },
  { href: "/ai-intelligence", title: "AI Emergency Guidance", desc: "Safety-gated Gemini-assisted guidance grounded in verified local protocols, with deterministic safe fallback when unavailable.", icon: Bot, live: true },
  { href: "/first-aid", title: "First-Aid Intelligence", desc: "Searchable, source-linked library of 14 verified first-aid protocols with warnings, steps, actions to avoid, and escalation guidance.", icon: HeartPulse, live: true },
  { href: "/offline-brain", title: "Offline Emergency Brain", desc: "User-controlled offline preparation with Cache API-verified local access to 14 verified protocols (no Gemini/internet/API/auth/DB required once prepared).", icon: LifeBuoy, live: true },
  { href: "/contacts", title: "Trusted Contacts", desc: "Local-only contact list for preparation and manual sharing. No automatic calls or SMS.", icon: Users, live: true },
  { href: "/medical-id", title: "Emergency Medical ID", desc: "Local-only editable emergency profile for review/sharing by you. No automatic transmission.", icon: IdCard, live: true },
];

export default function Home() {
  return (
    <div className="space-y-10">
      <section className="card p-8 sm:p-10 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-r from-emergency/10 to-transparent pointer-events-none" />
        <div className="relative">
          <p className="text-emergency font-medium mb-2">Raksha AI — When Every Second Matters</p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight max-w-3xl">
            Emergency intelligence, preparedness, and human-controlled response assistance.
          </h1>
          <p className="text-slate-300 mt-4 max-w-3xl">
            Raksha AI provides human-controlled emergency assistance: a deterministic Emergency Command Center, grounded
            AI guidance with safe fallback, a searchable 14-protocol first-aid library, and an offline emergency brain
            with Cache API-verified local access. It also includes local-only preparedness and personal-safety planning
            tools. This web app complements (not replaces) local emergency services.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/command-center" className="btn-primary">Open Emergency Command Center</Link>
            <Link href="/ai-intelligence" className="btn-secondary">AI Guidance</Link>
            <Link href="/offline-brain" className="btn-secondary">Offline Brain</Link>
            <Link href="/safety" className="btn-secondary">Safety & boundaries</Link>
          </div>
        </div>
        <p className="mt-4 text-sm text-slate-400">Additional modules: <Link href="/preparedness" className="text-sky-300 hover:underline">Preparedness checklist</Link> and <Link href="/playground" className="text-sky-300 hover:underline">Simulation playground</Link> (practice-only) are available from the menu. No feature here places calls, sends messages, or dispatches help automatically.</p>
      </section>

      <Alert variant="warning" title="Website safety boundary" role="status">
        A website cannot guarantee emergency response or replace local emergency services. Raksha AI never automatically
        places calls, sends SMS, or dispatches help.
      </Alert>

      <section>
        <h2 className="text-xl font-semibold mb-4">Product modules</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {modules.map((m) => (
            <Link key={m.href} href={m.href} className="card p-5 hover:border-white/20 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emergency/50">
              <div className="flex items-center justify-between mb-3">
                <m.icon className="h-5 w-5 text-emergency" aria-hidden />
                {m.live ? <span className="text-xs rounded-full bg-emerald-500/15 text-emerald-200 border border-emerald-400/20 px-2 py-0.5">Available</span> : <span className="text-xs rounded-full bg-slate-500/15 text-slate-300 border border-slate-400/20 px-2 py-0.5">Planned</span>}
              </div>
              <h3 className="font-medium">{m.title}</h3>
              <p className="text-sm text-slate-400 mt-1">{m.desc}</p>
            </Link>
          ))}
        </div>
        <p className="mt-4 text-sm text-slate-400">Additional modules: <Link href="/preparedness" className="text-sky-300 hover:underline">Preparedness checklist</Link> and <Link href="/playground" className="text-sky-300 hover:underline">Simulation playground</Link> (practice-only) are available from the menu. No feature here places calls, sends messages, or dispatches help automatically.</p>
      </section>
    </div>
  );
}
