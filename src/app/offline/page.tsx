import Link from "next/link";
import AppShell from "@/components/AppShell";

export default function OfflinePage() {
  return (
    <AppShell>
      <div className="space-y-4 max-w-3xl">
        <h1 className="text-3xl font-semibold">Offline Emergency Brain</h1>
        <p className="text-slate-300">
          The implemented Offline Emergency Brain is available at <code className="text-slate-100">/offline-brain</code>.
          It uses a scoped service worker and <strong>Cache API</strong>-verified, user-controlled preparation to provide
          local access to 14 verified first-aid protocols (bundled protocol data). It does not rely on Gemini, internet
          connectivity, server API requests, authentication, or a database for local protocol access once prepared.
        </p>
        <div className="card p-6 space-y-3">
          <p className="text-slate-200">Open the functional offline experience:</p>
          <Link href="/offline-brain" className="btn-primary inline-flex">Open Offline Emergency Brain</Link>
          <p className="text-sm text-slate-400">Offline readiness is reported only when required resources are verified in the Cache API. In an immediate emergency, call 112.</p>
        </div>
      </div>
    </AppShell>
  );
}
