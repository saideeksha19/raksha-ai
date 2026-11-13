import Link from "next/link";
import {
  ArrowRight,
  Bot,
  ClipboardCheck,
  FlaskConical,
  HeartPulse,
  IdCard,
  LifeBuoy,
  Lock,
  Search,
  ShieldAlert,
  ShieldCheck,
  Users,
  WifiOff,
} from "lucide-react";
import AppShell from "@/components/AppShell";
import { Alert } from "@/components/ui/Alert";

const steps = [
  {
    step: "Step 1",
    title: "Identify the Emergency",
    desc: "Select the situation in front of you and get guidance built for that moment, not a generic checklist.",
    icon: Search,
  },
  {
    step: "Step 2",
    title: "Get Intelligent Guidance",
    desc: "AI Emergency Intelligence returns structured guidance grounded in verified first-aid protocols, with a safe fallback when AI is unavailable.",
    icon: Bot,
  },
  {
    step: "Step 3",
    title: "Access Emergency Support",
    desc: "Open the Emergency Command Center for a human-controlled response, plus location assistance, trusted contacts and your medical ID.",
    icon: LifeBuoy,
  },
  {
    step: "Step 4",
    title: "Stay Prepared, Even Offline",
    desc: "The Offline Emergency Brain keeps locally cached protocols readable without internet or Gemini.",
    icon: WifiOff,
  },
];

const modules = [
  {
    href: "/command-center",
    title: "Emergency Command Center",
    desc: "Cancellable countdown, practice mode, situation guidance, location assistance and user-initiated 112 or message preparation.",
    icon: ShieldAlert,
  },
  {
    href: "/ai-intelligence",
    title: "AI Emergency Intelligence",
    desc: "Safety-gated guidance grounded in verified protocols, with a deterministic fallback when the AI service is unavailable.",
    icon: Bot,
  },
  {
    href: "/first-aid",
    title: "First Aid Library",
    desc: "14 sourced protocols with priorities, numbered steps, actions to avoid, warning signs and when to call 112.",
    icon: HeartPulse,
  },
  {
    href: "/offline-brain",
    title: "Offline Emergency Brain",
    desc: "Prepare and verify cached protocols, then keep them readable with no connection, no API and no account.",
    icon: LifeBuoy,
  },
  {
    href: "/contacts",
    title: "Emergency Contacts",
    desc: "Trusted contacts stored on this device for manual sharing. No automatic calls or messages.",
    icon: Users,
  },
  {
    href: "/medical-id",
    title: "Medical ID",
    desc: "A local emergency profile you review and share yourself. Nothing is transmitted automatically.",
    icon: IdCard,
  },
  {
    href: "/preparedness",
    title: "Emergency Preparedness",
    desc: "A household readiness checklist that tracks progress on your own device.",
    icon: ClipboardCheck,
  },
  {
    href: "/playground",
    title: "Evaluator Playground",
    desc: "Rehearse the emergency workflow safely. Simulation only — no real actions are taken.",
    icon: FlaskConical,
  },
];

const reasons = [
  {
    title: "Offline-first emergency information",
    desc: "The protocol library is cached and read back through the Cache API before readiness is ever shown.",
    icon: WifiOff,
  },
  {
    title: "AI-assisted, safety-gated guidance",
    desc: "AI answers must stay grounded in local protocols; unsafe or ungrounded output becomes a labelled fallback.",
    icon: ShieldCheck,
  },
  {
    title: "Verified first-aid protocols",
    desc: "14 protocols carry named public sources and review dates, and escalate clearly when professional help is needed.",
    icon: HeartPulse,
  },
  {
    title: "Human-controlled emergency actions",
    desc: "Nothing dials, sends or dispatches on its own. Every outbound action needs an explicit choice from you.",
    icon: ShieldAlert,
  },
  {
    title: "Local emergency preparedness",
    desc: "Contacts, medical ID and checklist progress are kept in your browser so they are there when you need them.",
    icon: ClipboardCheck,
  },
  {
    title: "Privacy-conscious design",
    desc: "No account required and no automatic upload of personal details; you decide what is stored and what is shared.",
    icon: Lock,
  },
];

const heroStats = ["14 verified protocols", "Offline after preparation", "Never auto-dials or dispatches"];

export default function Home() {
  return (
    <AppShell>
      <div className="space-y-14">
        {/* 1. Hero introduction */}
        <section className="card relative overflow-hidden p-6 sm:p-10 lg:p-12">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(181,18,27,0.28),transparent_62%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -left-24 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-emergency/10 blur-3xl"
          />
          <div className="relative animate-fade-up">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emergency-light">
              Emergency preparedness &amp; assistance
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">Raksha AI</h1>
            <p className="mt-2 text-xl font-medium text-slate-200 sm:text-2xl">When Every Second Matters.</p>
            <p className="mt-4 max-w-3xl text-base text-slate-300 sm:text-lg">
              Raksha AI is an intelligent, offline-first emergency preparedness and assistance platform designed to help
              people respond to emergencies with confidence. It combines AI-powered emergency guidance, verified
              first-aid information, location assistance, emergency preparedness tools, and offline access to essential
              emergency protocols.
            </p>
            <p className="mt-4 inline-flex rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-slate-100">
              Be Prepared. Act Smart. Stay Safe.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/command-center" className="btn-primary w-full sm:w-auto">
                Open Emergency Command Center
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
              </Link>
              <Link href="#explore" className="btn-secondary w-full sm:w-auto">
                Explore all modules
              </Link>
              <Link href="#how-it-works" className="btn-secondary w-full sm:w-auto">
                How it works
              </Link>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400">
              {heroStats.map((stat) => (
                <li key={stat} className="flex items-center gap-2">
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {stat}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 2. How it works */}
        <section id="how-it-works" aria-labelledby="how-it-works-heading" className="scroll-mt-24">
          <div className="max-w-3xl">
            <h2 id="how-it-works-heading" className="text-2xl font-semibold tracking-tight">
              How Raksha AI Works
            </h2>
            <p className="mt-2 text-slate-400">
              Four steps from not knowing what to do to acting on verified guidance — and staying useful when the
              network is gone.
            </p>
          </div>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, index) => (
              <li
                key={s.title}
                className="card card-lift animate-fade-up group relative flex flex-col p-5"
                style={{ animationDelay: `${index * 90}ms` }}
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-emergency/15 text-emergency-light">
                    <s.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">{s.step}</span>
                </div>
                <h3 className="font-medium text-slate-100">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{s.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 3. Explore the existing project */}
        <section id="explore" aria-labelledby="explore-heading" className="scroll-mt-24">
          <div className="max-w-3xl">
            <h2 id="explore-heading" className="text-2xl font-semibold tracking-tight">
              Explore Raksha AI
            </h2>
            <p className="mt-2 text-slate-400">
              Every module below is part of the working application. Open any of them to see the same verified data and
              safety boundaries in action.
            </p>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {modules.map((m) => (
              <Link
                key={m.href}
                href={m.href}
                className="card card-lift group flex flex-col p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emergency/60"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 text-emergency-light transition group-hover:bg-emergency/15">
                    <m.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <ArrowRight
                    className="h-4 w-4 text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-slate-200"
                    aria-hidden
                  />
                </div>
                <h3 className="font-medium text-slate-100">{m.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{m.desc}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* 4. Why Raksha AI */}
        <section aria-labelledby="why-heading">
          <div className="max-w-3xl">
            <h2 id="why-heading" className="text-2xl font-semibold tracking-tight">
              Why Raksha AI?
            </h2>
            <p className="mt-2 text-slate-400">
              The design decisions that matter in the minutes before professional help arrives.
            </p>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r) => (
              <div key={r.title} className="card p-5">
                <r.icon className="h-5 w-5 text-emergency-light" aria-hidden />
                <h3 className="mt-3 font-medium text-slate-100">{r.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{r.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Safety statement */}
        <section aria-labelledby="safety-heading">
          <h2 id="safety-heading" className="sr-only">
            Safety statement
          </h2>
          <Alert variant="warning" title="Safety statement">
            Raksha AI is a preparedness and emergency guidance platform. It does not replace professional medical care or
            emergency services. It cannot automatically dispatch emergency assistance. In India, call 112 during an
            emergency.
          </Alert>
        </section>
      </div>
    </AppShell>
  );
}
