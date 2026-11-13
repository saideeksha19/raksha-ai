import Link from "next/link";
import AppShell from "@/components/AppShell";

export default function AiPage() {
  return (
    <AppShell>
      <div className="space-y-4 max-w-3xl">
        <h1 className="text-3xl font-semibold">AI Emergency Guidance</h1>
        <p className="text-slate-300">
          The implemented AI guidance experience is available in Gemini Emergency Intelligence. It provides
          safety-gated, structured guidance grounded in verified local first-aid protocols with a deterministic safe
          fallback when AI is unavailable. It is not a diagnosis, not medical treatment, and not a substitute for
          emergency services.
        </p>
        <div className="card p-6 space-y-3">
          <p className="text-slate-200">Use the functional interface here:</p>
          <Link href="/ai-intelligence" className="btn-primary inline-flex">Open Gemini Emergency Intelligence</Link>
          <p className="text-sm text-slate-400">In an immediate emergency, call 112 in India (or your local emergency number) now.</p>
        </div>
      </div>
    </AppShell>
  );
}
