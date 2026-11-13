"use client";

import { useState, type FormEvent } from "react";
import { Alert } from "@/components/ui/Alert";
import { StatusBadge } from "@/components/ui/StatusBadge";

const CATEGORIES = [
  "Bleeding & wounds",
  "Burns & temperature",
  "Breathing & airway",
  "Neurological & consciousness",
  "Injuries & musculoskeletal",
  "Poisoning & environment",
  "Trauma & incidents",
  "Cardiac & circulation",
  "Other / not sure",
] as const;

type ProtocolRef = { id: string; title: string; medicalSourceName: string; medicalSourceUrl: string; lastReviewed: string };
type Guidance = { immediatePriority: string; recommendedImmediateActions: string[]; whatNotToDo: string[]; warningSigns: string[]; whenToCall112: string; relevantVerifiedProtocolIds: string[]; medicalSourceReferences: ProtocolRef[]; notes?: string };
type ApiSuccess = { ok: true; grounding: { relevantProtocolIds: string[]; verifiedProtocolsAvailable: boolean }; safety: { escalationRecommended: boolean; call112Priority: boolean; reasons: string[] }; guidance: Guidance; disclaimer: string; source: "gemini-grounded" | "safe-fallback" };
type ApiError = { ok: false; error: string; code?: string };
type ApiResponse = ApiSuccess | ApiError;

const EXAMPLES = [
  "An adult is choking on food and cannot breathe or speak.",
  "Someone has a deep cut on their arm and the bleeding will not stop.",
  "A person collapsed and is unresponsive but breathing.",
  "Boiling water spilled on a child's hand and the skin is red and painful.",
];

export function AiIntelligenceClient() {
  const [situation, setSituation] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("Other / not sure");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ApiSuccess | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/ai-intelligence", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ situation, category }) });
      const data = (await res.json().catch(() => null)) as ApiResponse | null;
      if (!data || !("ok" in data)) { setError("Unable to get a safe response. Please try again or call 112 if there is immediate danger."); return; }
      if (!data.ok) { setError(data.error || "Unable to get a safe response. Please try again or call 112 if there is immediate danger."); return; }
      setResult(data);
    } catch {
      setError("Network error. Please try again. If there is immediate danger, call 112 in India now.");
    } finally {
      setLoading(false);
    }
  }

  function clearAll() { setSituation(""); setCategory("Other / not sure"); setError(null); setResult(null); }

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Gemini Emergency Intelligence</h1>
          <StatusBadge tone="info">Phase 5 (isolated)</StatusBadge>
          {result ? <StatusBadge tone={result.source === "gemini-grounded" ? "success" : "warning"}>{result.source === "gemini-grounded" ? "Gemini grounded" : "Safe fallback"}</StatusBadge> : null}
        </div>
        <p className="text-slate-700">Structured, safety-gated emergency guidance grounded in verified Raksha AI first-aid protocols when available. This is not a diagnosis, not medical treatment, and not a substitute for emergency services.</p>
      </header>
      <Alert variant="danger" title="Call 112 for emergencies (India)">
        <p>If there is immediate danger, severe symptoms, or you are unsure, <strong>call 112 now</strong> and follow dispatcher instructions. This website cannot contact emergency services for you and does not auto-dial.</p>
        <div className="mt-3 flex flex-wrap gap-3">
          <a href="tel:112" className="inline-flex items-center justify-center rounded-md bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2">Call 112 now</a>
          <span className="self-center text-sm text-red-900">Local emergency numbers may differ outside India.</span>
        </div>
      </Alert>
      <form onSubmit={submit} className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="space-y-2">
          <label htmlFor="category" className="block text-sm font-medium text-slate-800">Emergency category</label>
          <select id="category" value={category} onChange={(e) => setCategory(e.target.value as (typeof CATEGORIES)[number])} className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500">
            {CATEGORIES.map((c) => (<option key={c} value={c}>{c}</option>))}
          </select>
        </div>
        <div className="space-y-2">
          <label htmlFor="situation" className="block text-sm font-medium text-slate-800">Describe the situation</label>
          <textarea id="situation" value={situation} onChange={(e) => setSituation(e.target.value)} required minLength={5} maxLength={1200} rows={5} className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Example: An adult is choking and cannot breathe..." aria-describedby="situation-help" />
          <p id="situation-help" className="text-sm text-slate-600">Share only what is necessary for guidance. Avoid names, addresses, phone numbers, or other identifying details. (5–1200 characters)</p>
        </div>
        <div className="space-y-2">
          <p className="text-sm font-medium text-slate-800">Example prompts</p>
          <div className="flex flex-wrap gap-2">
            {EXAMPLES.map((ex) => (<button key={ex} type="button" onClick={() => setSituation(ex)} className="rounded-full border border-slate-300 bg-slate-50 px-3 py-1.5 text-left text-sm text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500">{ex}</button>))}
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <button type="submit" disabled={loading} className="inline-flex items-center justify-center rounded-md bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">{loading ? "Getting safe guidance..." : "Get emergency guidance"}</button>
          <button type="button" onClick={clearAll} className="inline-flex items-center justify-center rounded-md border border-slate-300 bg-white px-4 py-2 font-semibold text-slate-800 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">Clear / Reset</button>
          {error ? <button type="button" onClick={() => { void submit({ preventDefault() {} } as unknown as FormEvent); }} className="inline-flex items-center justify-center rounded-md border border-amber-400 bg-amber-50 px-4 py-2 font-semibold text-amber-900 hover:bg-amber-100 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2">Retry</button> : null}
        </div>
      </form>
      {error ? <Alert variant="warning" title="Could not complete safely"><p>{error}</p><p className="mt-2">If there may be immediate danger, call <strong>112</strong> in India now.</p></Alert> : null}
      {result ? (
        <section className="space-y-4" aria-live="polite">
          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-700">
            <span className="font-medium">Source:</span>
            <StatusBadge tone={result.source === "gemini-grounded" ? "info" : "warning"}>{result.source === "gemini-grounded" ? "Gemini + verified grounding" : "Deterministic safe fallback"}</StatusBadge>
            {result.safety.call112Priority ? <StatusBadge tone="danger">112 priority</StatusBadge> : null}
            {!result.grounding.verifiedProtocolsAvailable ? <StatusBadge tone="warning">No verified protocol matched</StatusBadge> : null}
          </div>
          <ResponseSection number={1} title="Immediate priority"><p className="text-slate-900">{result.guidance.immediatePriority}</p></ResponseSection>
          <ResponseSection number={2} title="Recommended immediate actions"><ul className="list-disc space-y-1 pl-5 text-slate-900">{result.guidance.recommendedImmediateActions.map((s, i) => <li key={i}>{s}</li>)}</ul></ResponseSection>
          <ResponseSection number={3} title="What not to do"><ul className="list-disc space-y-1 pl-5 text-slate-900">{result.guidance.whatNotToDo.map((s, i) => <li key={i}>{s}</li>)}</ul></ResponseSection>
          <ResponseSection number={4} title="Warning signs"><ul className="list-disc space-y-1 pl-5 text-slate-900">{result.guidance.warningSigns.map((s, i) => <li key={i}>{s}</li>)}</ul></ResponseSection>
          <ResponseSection number={5} title="When to call 112"><p className="font-medium text-red-800">{result.guidance.whenToCall112}</p><a href="tel:112" className="mt-3 inline-flex items-center justify-center rounded-md bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2">Call 112 now</a></ResponseSection>
          <ResponseSection number={6} title="Relevant verified first-aid protocols">
            {result.guidance.relevantVerifiedProtocolIds.length === 0 ? <p className="text-slate-800">No specific verified first-aid protocol in the local library matched this situation with confidence. Seek professional medical guidance or emergency services.</p> : <ul className="list-disc space-y-1 pl-5 text-slate-900">{result.guidance.relevantVerifiedProtocolIds.map((id) => <li key={id}><code className="rounded bg-slate-100 px-1 py-0.5">{id}</code></li>)}</ul>}
          </ResponseSection>
          <ResponseSection number={7} title="Medical source references">
            {result.guidance.medicalSourceReferences.length === 0 ? <p className="text-slate-800">No verified medical source references are available for this specific situation in the local library.</p> : <ul className="space-y-3">{result.guidance.medicalSourceReferences.map((ref) => (<li key={ref.id} className="rounded-md border border-slate-200 p-3"><p className="font-medium text-slate-900">{ref.title} <span className="text-sm font-normal text-slate-600">({ref.id})</span></p><p className="text-sm text-slate-700">Source: <a href={ref.medicalSourceUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline hover:text-blue-900">{ref.medicalSourceName}</a></p><p className="text-sm text-slate-600">Last reviewed: {ref.lastReviewed}</p><p className="mt-1 break-all text-xs text-slate-500">{ref.medicalSourceUrl}</p></li>))}</ul>}
          </ResponseSection>
          {result.guidance.notes ? <Alert variant="info" title="Notes"><p>{result.guidance.notes}</p></Alert> : null}
          <Alert variant="info" title="Disclaimer"><p>{result.disclaimer}</p><p className="mt-2 text-sm">Gemini does not independently verify medical facts. Sourced protocol references above come from the verified local library when matched.</p></Alert>
        </section>
      ) : null}
    </div>
  );
}

function ResponseSection({ number, title, children }: { number: number; title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <h2 className="mb-2 text-lg font-semibold text-slate-900"><span className="mr-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white">{number}</span>{title}</h2>
      <div className="pl-0 sm:pl-9">{children}</div>
    </section>
  );
}
