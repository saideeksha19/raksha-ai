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
  PhoneCall,
} from "lucide-react";
import AppShell from "@/components/AppShell";
import { Alert } from "@/components/ui/Alert";
import { ShieldIllustration } from "@/components/home/ShieldIllustration";

const tiles = [
  { href: "/ai-intelligence", title: "AI Guidance", icon: Bot },
  { href: "/first-aid", title: "First Aid", icon: HeartPulse },
  { href: "/offline-brain", title: "Offline Brain", icon: LifeBuoy },
  { href: "/contacts", title: "Contacts", icon: Users },
  { href: "/medical-id", title: "Medical ID", icon: IdCard },
  { href: "/preparedness", title: "Preparedness", icon: ClipboardCheck },
];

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
    icon: PhoneCall,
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

export default function Home() {
  return (
    <AppShell>
      <div className="space-y-14">
        {/* Hero */}
        <section className="animate-fade-up">
          <div className="grid gap-6 lg:grid-cols-[1.02fr_1fr] lg:items-stretch">
            <div className="card p-6 sm:p-9">
              <p className="inline-flex items-center gap-2 rounded-full bg-coral-50 px-3 py-1 text-xs font-semibold text-coral-600">
                <HeartPulse className="h-3.5 w-3.5" aria-hidden />
                When Every Second Matters
              </p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                Raksha <span className="text-sage-600">AI</span>
              </h1>
              <p className="mt-2 text-xl font-semibold text-ink sm:text-2xl">Be Prepared. Act Smart. Stay Safe.</p>
              <p className="mt-4 max-w-xl text-ink-muted">
                An intelligent, offline-first emergency assistance platform to help you respond to emergencies with
                confidence — combining AI guidance, verified first-aid information, location assistance, preparedness
                tools and offline access to essential protocols.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link href="/command-center" className="btn-danger w-full sm:w-auto">
                  Open Command Center
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
                </Link>
                <Link href="#explore" className="btn-secondary w-full sm:w-auto">
                  Explore Features
                </Link>
              </div>
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-soft">
                <li className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-sage-600" aria-hidden /> 14 verified protocols
                </li>
                <li className="inline-flex items-center gap-2">
                  <WifiOff className="h-4 w-4 text-sage-600" aria-hidden /> Offline after preparation
                </li>
                <li className="inline-flex items-center gap-2">
                  <PhoneCall className="h-4 w-4 text-coral-500" aria-hidden /> Never auto-dials
                </li>
              </ul>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-line bg-cream-50">
              <ShieldIllustration className="h-full w-full object-cover" />
              <div className="absolute left-4 top-4 rounded-xl border border-line bg-white/95 px-3 py-2 shadow-card">
                <p className="text-[11px] uppercase tracking-wide text-ink-soft">Emergency readiness</p>
                <p className="text-sm font-semibold text-sage-700">Protocols cached locally</p>
              </div>
              <div className="absolute bottom-4 right-4 rounded-xl border border-line bg-white/95 px-3 py-2 shadow-card">
                <p className="text-[11px] uppercase tracking-wide text-ink-soft">If there is danger</p>
                <p className="text-sm font-semibold text-emergency">Call 112 (India)</p>
              </div>
            </div>
          </div>
        </section>

        {/* Feature tiles */}
        <section aria-label="Quick access" className="-mt-2">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {tiles.map((tile) => (
              <Link
                key={tile.href}
                href={tile.href}
                className="card card-lift flex flex-col items-center gap-2 p-4 text-center"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sage-50 text-sage-600">
                  <tile.icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="text-sm font-medium text-ink">{tile.title}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" aria-labelledby="how-it-works-heading" className="scroll-mt-24">
          <div className="max-w-3xl">
            <h2 id="how-it-works-heading" className="text-2xl font-semibold tracking-tight">
              How Raksha AI Works
            </h2>
            <p className="mt-2 text-ink-muted">
              Four steps from not knowing what to do to acting on verified guidance — and staying useful when the
              network is gone.
            </p>
          </div>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, index) => (
              <li
                key={s.title}
                className="card card-lift animate-fade-up flex flex-col p-5"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sage-50 text-sage-600">
                    <s.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft">{s.step}</span>
                </div>
                <h3 className="font-medium text-ink">{s.title}</h3>
                <p className="mt-2 text-sm text-ink-muted">{s.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Explore */}
        <section id="explore" aria-labelledby="explore-heading" className="scroll-mt-24">
          <div className="max-w-3xl">
            <h2 id="explore-heading" className="text-2xl font-semibold tracking-tight">
              Explore Raksha AI
            </h2>
            <p className="mt-2 text-ink-muted">
              Every module below is part of the working application. Open any of them to see the same verified data and
              safety boundaries in action.
            </p>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {modules.map((m) => (
              <Link
                key={m.href}
                href={m.href}
                className="card card-lift group flex flex-col p-5 focus-visible:outline-none"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cream-100 text-sage-700 transition group-hover:bg-sage-100">
                    <m.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <ArrowRight className="h-4 w-4 text-ink-soft transition group-hover:translate-x-0.5 group-hover:text-sage-700" aria-hidden />
                </div>
                <h3 className="font-medium text-ink">{m.title}</h3>
                <p className="mt-2 text-sm text-ink-muted">{m.desc}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Why */}
        <section aria-labelledby="why-heading">
          <div className="max-w-3xl">
            <h2 id="why-heading" className="text-2xl font-semibold tracking-tight">
              Why Raksha AI?
            </h2>
            <p className="mt-2 text-ink-muted">
              The design decisions that matter in the minutes before professional help arrives.
            </p>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r) => (
              <div key={r.title} className="card p-5">
                <r.icon className="h-5 w-5 text-sage-600" aria-hidden />
                <h3 className="mt-3 font-medium text-ink">{r.title}</h3>
                <p className="mt-2 text-sm text-ink-muted">{r.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Safety */}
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
