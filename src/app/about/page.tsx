import AppShell from "@/components/AppShell";
import Link from "next/link";

export default function AboutPage() {
  return (
    <AppShell>
      <div className="space-y-6 max-w-4xl">
        <h1 className="text-3xl font-semibold">About & Provenance</h1>
        <div className="card p-6 space-y-4 text-slate-300">
          <p>
            <strong className="text-slate-100">Raksha AI — When Every Second Matters</strong> is an intelligent
            emergency preparedness and response platform focused on context-aware guidance, offline-first safety
            resources, and human-controlled response workflows.
          </p>
          <p>
            <strong className="text-slate-100">Web-only transformation (IceHacks 2026):</strong> This website is a new
            implementation in <code className="text-slate-200">web/</code> (Next.js/TypeScript). It does not use
            Android/Kotlin/Jetpack Compose/Android SDKs.
          </p>
          <p>
            <strong className="text-slate-100">Pre-existing/historical work (preserved):</strong> The repository also
            contains an earlier native Android implementation under <code className="text-slate-200">app/</code> and
            related Gradle/config/docs at the root. These were created prior to this web transformation and are
            preserved unchanged as historical work; concepts and data structures (helplines, first-aid protocol
            organization, SOS/offline/medical ID/checklist ideas) informed the web app but are re-implemented for the
            browser. See <code className="text-slate-200">web/PRE_EXISTING_AND_NEW_WORK.md</code> and{" "}
            <code className="text-slate-200">web/README.md</code> for details.
          </p>
          <p>
            <strong className="text-slate-100">Honesty statement:</strong> Earlier Raksha AI concept/Android work
            predates this hackathon web build. No claim is made that pre-existing artifacts were created during the
            hackathon. The web application represents substantial new development for IceHacks 2026.
          </p>
          <p>
            <Link href="/safety" className="text-sky-300 hover:underline">Read safety boundaries and disclaimers</Link>.
          </p>
        </div>
      </div>
    </AppShell>
  );
}
