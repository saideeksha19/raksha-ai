import AppShell from "@/components/AppShell";
import Link from "next/link";
import { Bot, ShieldCheck, WifiOff } from "lucide-react";
import { ShieldIllustration } from "@/components/home/ShieldIllustration";

export default function AboutPage() {
  return (
    <AppShell>
      <div className="space-y-6 max-w-4xl">
        <p className="inline-flex rounded-full bg-sage-50 px-3 py-1 text-xs font-semibold text-sage-700">
          About Raksha AI
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Innovating for a safer, more prepared community</h1>
        <p className="max-w-3xl text-ink-muted">
          Raksha AI is an offline-first emergency guidance platform combining AI assistance, verified first-aid
          protocols and preparedness tools — built so the most useful information still works when the network does not.
        </p>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="card p-5">
            <ShieldCheck className="h-5 w-5 text-sage-600" aria-hidden />
            <h2 className="mt-3 font-medium text-ink">Trusted first-aid protocols</h2>
            <p className="mt-1 text-sm text-ink-muted">14 source-linked protocols with review dates and escalation guidance.</p>
          </div>
          <div className="card p-5">
            <Bot className="h-5 w-5 text-sage-600" aria-hidden />
            <h2 className="mt-3 font-medium text-ink">AI-powered guidance</h2>
            <p className="mt-1 text-sm text-ink-muted">Safety-gated answers grounded in the local library, with an honest fallback.</p>
          </div>
          <div className="card p-5">
            <WifiOff className="h-5 w-5 text-sage-600" aria-hidden />
            <h2 className="mt-3 font-medium text-ink">Offline-first design</h2>
            <p className="mt-1 text-sm text-ink-muted">Cache-verified protocols stay readable with no connection at all.</p>
          </div>
        </div>
        <h2 className="text-xl font-semibold tracking-tight">Mission & provenance</h2>
        <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr] lg:items-start">
        <div className="card p-6 space-y-4 text-ink-muted">
          <p>
            <strong className="text-ink">Raksha AI — When Every Second Matters</strong> is an intelligent
            emergency preparedness and response platform focused on context-aware guidance, offline-first safety
            resources, and human-controlled response workflows.
          </p>
          <p>
            <strong className="text-ink">Web-only transformation (IceHacks 2026):</strong> This website is a new
            implementation in <code className="text-ink">web/</code> (Next.js/TypeScript). It does not use
            Android/Kotlin/Jetpack Compose/Android SDKs.
          </p>
          <p>
            <strong className="text-ink">Pre-existing/historical work (preserved):</strong> The repository also
            contains an earlier native Android implementation under <code className="text-ink">app/</code> and
            related Gradle/config/docs at the root. These were created prior to this web transformation and are
            preserved unchanged as historical work; concepts and data structures (helplines, first-aid protocol
            organization, SOS/offline/medical ID/checklist ideas) informed the web app but are re-implemented for the
            browser. See <code className="text-ink">web/PRE_EXISTING_AND_NEW_WORK.md</code> and{" "}
            <code className="text-ink">web/README.md</code> for details.
          </p>
          <p>
            <strong className="text-ink">Honesty statement:</strong> Earlier Raksha AI concept/Android work
            predates this hackathon web build. No claim is made that pre-existing artifacts were created during the
            hackathon. The web application represents substantial new development for IceHacks 2026.
          </p>
          <p>
            <Link href="/safety" className="text-sage-600 hover:underline">Read safety boundaries and disclaimers</Link>.
          </p>
        </div>
        <div className="overflow-hidden rounded-2xl border border-line bg-cream-50">
          <ShieldIllustration className="h-full w-full" />
        </div>
        </div>
      </div>
    </AppShell>
  );
}
