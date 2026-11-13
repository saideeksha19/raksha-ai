"use client";

import { useMemo, useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { SCENARIOS } from "@/lib/playground/scenarios";

export default function PlaygroundClient() {
  const [scenarioId, setScenarioId] = useState(SCENARIOS[0]?.id ?? "");
  const [stepIndex, setStepIndex] = useState(0);
  const [decisions, setDecisions] = useState<string[]>([]);

  const scenario = useMemo(() => SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0], [scenarioId]);
  const step = scenario?.steps[stepIndex];
  const done = scenario ? stepIndex >= scenario.steps.length : true;

  function choose(action: "advance" | "pause" | "escalate") {
    if (!scenario) return;
    const label = action === "advance" ? "Follow this step safely" : action === "pause" ? "Pause and reassess safety" : "Escalate to emergency services (simulated)";
    setDecisions((d) => [...d, `${scenario.steps[stepIndex]?.title ?? "Step"}: ${label}`]);
    if (action === "escalate") {
      setStepIndex(scenario.steps.length);
    } else {
      setStepIndex((i) => Math.min(i + 1, scenario.steps.length));
    }
  }

  function reset() {
    setStepIndex(0);
    setDecisions([]);
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <header className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <StatusBadge tone="info">Simulation only</StatusBadge>
          <StatusBadge tone="warning">No real calls or messages</StatusBadge>
        </div>
        <h1 className="text-3xl font-semibold">Evaluator Playground</h1>
        <p className="text-ink-muted">Practice emergency decision-making with safe, simulation-only scenarios. This demonstrates state transitions and safety decisions — it never places calls, sends messages, or dispatches help.</p>
        <Alert variant="danger" title="Simulation notice" role="alert">
          This is a training simulation. In a real emergency, call <strong>112</strong> (or your local emergency number) immediately. No button here initiates an actual emergency call, SMS, or dispatch.
        </Alert>
      </header>

      <section className="card p-5 space-y-4">
        <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-ink">Scenario</span>
            <select value={scenarioId} onChange={(e) => { setScenarioId(e.target.value); setStepIndex(0); setDecisions([]); }} className="w-full rounded-lg border border-line-strong bg-navy-950 px-3 py-2 text-ink">
              {SCENARIOS.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </label>
          <button type="button" className="btn-secondary" onClick={reset}>Restart simulation</button>
        </div>
        {scenario ? (
          <div className="space-y-3">
            <p className="text-ink-muted">{scenario.summary}</p>
            <p className="text-sm text-ink-muted">State: step {Math.min(stepIndex + 1, scenario.steps.length)} of {scenario.steps.length} {done ? "(completed/escalated)" : "(in progress)"}</p>

            {!done && step ? (
              <div className="rounded-lg border border-line bg-navy-950/40 p-4 space-y-3">
                <h2 className="text-lg font-semibold text-ink">{step.title}</h2>
                <p className="text-ink">{step.detail}</p>
                <Alert variant="warning" title="Safety decision point">{step.safety}</Alert>
                <div className="flex flex-wrap gap-2">
                  <button type="button" className="btn-primary" onClick={() => choose("advance")}>Apply safe action & continue</button>
                  <button type="button" className="btn-secondary" onClick={() => choose("pause")}>Pause & reassess</button>
                  <button type="button" className="btn-secondary" onClick={() => choose("escalate")}>Escalate to 112 (simulated)</button>
                </div>
              </div>
            ) : (
              <div className="rounded-lg border border-sage-200 bg-sage-50 p-4 space-y-2">
                <h2 className="text-lg font-semibold text-sage-800">Simulation complete</h2>
                <p className="text-sm text-ink">You reached the end of this practice flow. In a real situation, continue following dispatcher/professional guidance and keep safety first. No real emergency service was contacted.</p>
              </div>
            )}

            <div className="rounded-lg border border-line bg-navy-950/40 p-4">
              <h3 className="font-semibold text-ink">Decision/state log</h3>
              {decisions.length === 0 ? <p className="mt-2 text-sm text-ink-muted">No decisions yet. Choose an action to see state transitions.</p> : (
                <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-ink-muted">
                  {decisions.map((d, i) => <li key={i}>{d}</li>)}
                </ol>
              )}
            </div>
          </div>
        ) : <p className="text-ink-muted">No scenarios available.</p>}
      </section>
    </div>
  );
}
