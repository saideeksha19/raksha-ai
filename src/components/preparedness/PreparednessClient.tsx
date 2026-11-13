"use client";

import { useEffect, useMemo, useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { DEFAULT_CHECKLIST, loadChecklist, progress, saveChecklist, type ChecklistItem } from "@/lib/preparedness/storage";

export default function PreparednessClient() {
  const [items, setItems] = useState<ChecklistItem[]>(DEFAULT_CHECKLIST);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => { setItems(loadChecklist()); }, []);

  const p = useMemo(() => progress(items), [items]);

  function toggle(id: string) {
    const next = items.map((i) => i.id === id ? { ...i, checked: !i.checked } : i);
    setItems(next);
    saveChecklist(next);
    setNotice("Checklist progress saved locally.");
  }

  function reset() {
    if (!window.confirm("Reset checklist progress on this device?")) return;
    const next = DEFAULT_CHECKLIST.map((i) => ({ ...i }));
    setItems(next);
    saveChecklist(next);
    setNotice("Checklist reset locally.");
  }

  const categories = Array.from(new Set(items.map((i) => i.category)));

  return (
    <div className="space-y-6 max-w-4xl">
      <header className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <StatusBadge tone="info">Local persistence</StatusBadge>
          <StatusBadge tone="success">{p.percent}% ready</StatusBadge>
        </div>
        <h1 className="text-3xl font-semibold">Preparedness</h1>
        <p className="text-ink-muted">Build a basic emergency kit and household readiness plan. Track progress locally and review items periodically.</p>
        <Alert variant="info" title="Practical guidance">
          Preparedness needs vary by location, household, health conditions, and hazards. Use this as a general starting checklist and adapt it. In an immediate emergency, call 112 in India (or your local emergency number).
        </Alert>
      </header>

      <section className="card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">Emergency kit checklist</h2>
            <p className="text-sm text-ink-muted">{p.done} of {p.total} items completed</p>
          </div>
          <button type="button" className="btn-secondary" onClick={reset}>Reset progress</button>
        </div>
        <div className="flex items-center gap-5">
          <div className="relative h-24 w-24 shrink-0" role="img" aria-label={`Preparedness ${p.percent}% complete`}>
            <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden>
              <circle cx="50" cy="50" r="42" className="fill-none stroke-cream-200" strokeWidth="9" />
              <circle
                cx="50" cy="50" r="42"
                className="fill-none stroke-sage-500"
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 42}
                strokeDashoffset={2 * Math.PI * 42 * (1 - p.percent / 100)}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-bold text-ink">{p.percent}%</span>
              <span className="text-[10px] uppercase tracking-wide text-ink-soft">ready</span>
            </div>
          </div>
          <div className="min-w-0 flex-1">
            <div className="h-3 w-full overflow-hidden rounded-full bg-cream-200" aria-hidden>
              <div className="h-full bg-sage-500" style={{ width: `${p.percent}%` }} />
            </div>
            <p className="mt-2 text-sm text-ink-muted">{p.done} of {p.total} readiness items complete</p>
          </div>
        </div>
        {notice ? <p className="text-sm text-sage-700" role="status">{notice}</p> : null}

        <div className="space-y-4">
          {categories.map((cat) => (
            <div key={cat} className="space-y-2">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-ink-muted">{cat}</h3>
              <ul className="space-y-2">
                {items.filter((i) => i.category === cat).map((i) => (
                  <li key={i.id} className="rounded-lg border border-line bg-navy-950/40 p-3">
                    <label className="flex cursor-pointer items-start gap-3">
                      <input type="checkbox" checked={i.checked} onChange={() => toggle(i.id)} className="mt-1 h-4 w-4" />
                      <span className={i.checked ? "text-ink-muted line-through" : "text-ink"}>{i.label}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="card p-5 space-y-2">
        <h2 className="text-lg font-semibold">Preparedness tips</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-ink-muted">
          <li>Keep emergency numbers accessible and make sure household members know how to call for help.</li>
          <li>Review medications, allergies, and important documents periodically.</li>
          <li>Plan safe exits, a meeting point, and how to assist children, older adults, or people with disabilities.</li>
          <li>Store supplies in an easy-to-reach place and check expiry dates regularly.</li>
          <li>Follow local authority guidance for hazards common in your area (floods, heat, earthquakes, etc.).</li>
        </ul>
      </section>
    </div>
  );
}
