import AppShell from "@/components/AppShell";

export default function SafetyPage() {
  return (
    <AppShell>
      <div className="space-y-6 max-w-4xl">
        <h1 className="text-3xl font-semibold">Safety & Boundaries</h1>
        <div className="card p-6 space-y-4 text-slate-300">
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-slate-100">No automatic emergency dispatch:</strong> Raksha AI never automatically calls 112 or sends distress messages. Any SOS workflow requires explicit human action and includes cancellation controls.</li>
            <li><strong className="text-slate-100">Simulated vs real actions:</strong> The Evaluator Playground and labeled simulations never trigger real calls/messages. Real device/browser actions (if any) are clearly distinguished and user-initiated.</li>
            <li><strong className="text-slate-100">No delivery claims:</strong> Preparing a message does not mean it was delivered. Location sharing occurs only with permission and explicit user action.</li>
            <li><strong className="text-slate-100">AI limitations:</strong> AI-generated guidance may be incomplete or uncertain, is not a diagnosis, and must not be treated as verified medical advice. Always seek professional emergency assistance. If AI is unavailable, the app falls back to verified local guidance.</li>
            <li><strong className="text-slate-100">First aid:</strong> Protocols are informational and structured for clarity; CPR and medical steps should follow reputable, verified sources and local emergency guidance. Do not delay contacting emergency services.</li>
            <li><strong className="text-slate-100">Privacy:</strong> Personal/medical information is minimized and stored locally by default where implemented, with edit/delete controls. Do not enter unnecessary sensitive data.</li>
          </ul>
          <p className="text-amber-200">If you are in immediate danger or facing a medical emergency, contact your local emergency number (e.g. 112 in India) immediately.</p>
        </div>
      </div>
    </AppShell>
  );
}
