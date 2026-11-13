"use client";

import { useMemo, useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { StatusBadge } from "@/components/ui/StatusBadge";
import {
  FIRST_AID_PROTOCOLS,
  PROTOCOL_CATEGORIES,
  filterProtocols,
  getCommonEmergencies,
  getProtocolById,
  type ProtocolCategory,
  type FirstAidProtocol,
} from "@/lib/first-aid";

export default function FirstAidLibraryClient() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ProtocolCategory | "all">("all");
  const [selectedId, setSelectedId] = useState<string | null>(FIRST_AID_PROTOCOLS[0]?.id ?? null);

  const total = FIRST_AID_PROTOCOLS.length;
  const common = useMemo(() => getCommonEmergencies(FIRST_AID_PROTOCOLS), []);
  const filtered = useMemo(
    () => filterProtocols(FIRST_AID_PROTOCOLS, { query, category }),
    [query, category]
  );
  const selected = useMemo<FirstAidProtocol | undefined>(
    () => (selectedId ? getProtocolById(FIRST_AID_PROTOCOLS, selectedId) : undefined),
    [selectedId]
  );

  return (
    <div className="space-y-6">
      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge tone="success">{total} verified protocols</StatusBadge>
          <StatusBadge tone="info">Local library</StatusBadge>
        </div>
        <h1 className="text-3xl font-semibold tracking-tight">First-Aid Intelligence</h1>
        <p className="max-w-3xl text-ink-muted">
          Search and browse verified, source-linked first-aid protocols. Guidance is informational only and not a
          substitute for professional medical care. In an emergency, call 112 in India (or your local emergency number)
          immediately.
        </p>
        <Alert variant="danger" title="Emergency guidance" role="alert">
          <p>
            If someone is in immediate danger, unresponsive, not breathing normally, or seriously injured, call{" "}
            <strong>112</strong> now and follow dispatcher instructions. Do not delay emergency contact to read this
            page.
          </p>
          <a href="tel:112" className="btn-danger mt-3 inline-flex">Call 112 now</a>
        </Alert>
      </header>

      <section className="grid gap-4 lg:grid-cols-[1.05fr_1fr]" aria-label="First-aid protocol library">
        <div className="space-y-4 card p-4 sm:p-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-ink">Search protocols</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Emergency name, symptoms/tags, priorities, warning signs..."
                className="w-full rounded-lg border border-line-strong bg-navy-950 px-3 py-2 text-sm text-ink placeholder:text-ink-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emergency/40"
                aria-label="Search first-aid protocols"
              />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-ink">Category filter</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ProtocolCategory | "all")}
                className="w-full rounded-lg border border-line-strong bg-navy-950 px-3 py-2 text-sm text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emergency/40"
                aria-label="Filter by category"
              >
                <option value="all">All categories</option>
                {PROTOCOL_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </label>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-ink">Common emergencies</h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {common.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedId(p.id)}
                  className="rounded-full border border-line-strong bg-cream-50 px-3 py-1.5 text-sm text-ink hover:bg-sage-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emergency/40"
                >
                  {p.title}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between text-sm text-ink-muted">
            <span>{filtered.length} result{filtered.length === 1 ? "" : "s"} (of {total})</span>
            {(query || category !== "all") && (
              <button type="button" onClick={() => { setQuery(""); setCategory("all"); }} className="rounded px-2 py-1 underline hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emergency/40">
                Clear filters
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-lg border border-dashed border-line-strong bg-navy-950/40 p-4 text-sm text-ink-muted" role="status">
              <p className="font-medium text-ink">No protocols match your search.</p>
              <p className="mt-1">Try different words (emergency name, symptoms/tags, category, priorities, or warning signs) or clear filters. If this is a life-threatening emergency, call 112 immediately.</p>
            </div>
          ) : (
            <ul className="max-h-[36rem] space-y-2 overflow-auto pr-1">
              {filtered.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(p.id)}
                    className={selectedId === p.id
                      ? "w-full rounded-lg border border-emergency/40 bg-emergency/10 p-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emergency/40"
                      : "w-full rounded-lg border border-line bg-navy-950/40 p-3 text-left hover:bg-cream-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emergency/40"}
                    aria-pressed={selectedId === p.id}
                  >
                    <p className="font-semibold text-ink">{p.title}</p>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <p className="text-xs text-ink-soft">{p.category}</p>
                      <span className={severityTone(p.severity.level)}>{p.severity.label}</span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-sm text-ink-muted">{p.summary}</p>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="card p-4 sm:p-5">
          <h2 className="text-lg font-semibold text-ink">Protocol details</h2>
          {!selected ? (
            <div className="mt-3 rounded-lg border border-dashed border-line-strong bg-navy-950/40 p-4 text-sm text-ink-muted">
              Select a protocol from the list or common emergencies to view verified instructions: immediate priorities,
              numbered steps, actions to avoid, warning signs, when to seek professional help, when to call 112, and
              medical source/review information.
            </div>
          ) : (
            <article className="mt-3 space-y-4 text-sm">
              <div>
                <h3 className="text-xl font-bold text-ink">{selected.title}</h3>
                <p className="mt-1 text-ink-muted">Category: <span className="text-ink">{selected.category}</span></p>
                <p className="mt-1 text-ink-muted">Severity: <span className="text-ink">{selected.severity.label} ({selected.severity.level})</span></p>
                {selected.severity.limitations ? <p className="mt-1 text-xs text-ink-muted">Severity note: {selected.severity.limitations}</p> : null}
                <p className="mt-2 text-ink-muted">{selected.summary}</p>
              </div>

              <Section title="Immediate priorities">
                <ul className="list-disc space-y-1 pl-5 text-ink">{selected.immediatePriorities.map((x, i) => <li key={i}>{x}</li>)}</ul>
              </Section>
              <Section title="Numbered first-aid steps">
                <ol className="list-decimal space-y-1 pl-5 text-ink">{selected.steps.map((x, i) => <li key={i}>{x}</li>)}</ol>
              </Section>
              <Section title="Actions to avoid">
                <ul className="list-disc space-y-1 pl-5 text-ink">{selected.actionsToAvoid.map((x, i) => <li key={i}>{x}</li>)}</ul>
              </Section>
              <Section title="Warning signs">
                <ul className="list-disc space-y-1 pl-5 text-ink">{selected.warningSigns.map((x, i) => <li key={i}>{x}</li>)}</ul>
              </Section>
              <Section title="When to seek professional help">
                <ul className="list-disc space-y-1 pl-5 text-ink">{selected.whenToSeekProfessionalHelp.map((x, i) => <li key={i}>{x}</li>)}</ul>
              </Section>
              <Section title="When to call 112 / emergency services">
                <ul className="list-disc space-y-1 pl-5 text-ink">{selected.whenToCallEmergencyServices.map((x, i) => <li key={i}>{x}</li>)}</ul>
                <a href="tel:112" className="btn-danger mt-3 inline-flex">Call 112 now</a>
              </Section>
              <Section title="Medical source and review metadata">
                <p className="text-ink">Source: <strong>{selected.medicalSource.name}</strong>{selected.medicalSource.publisher ? " (" + selected.medicalSource.publisher + ")" : ""}</p>
                <p className="mt-1 text-ink">URL: <a href={selected.medicalSource.url} target="_blank" rel="noreferrer noopener" className="break-all text-sage-600 underline hover:text-sage-700">{selected.medicalSource.url}</a></p>
                <p className="mt-1 text-ink">Last reviewed: {selected.lastReviewed}</p>
              </Section>
              {selected.notes && selected.notes.length > 0 ? (
                <Section title="Notes">
                  <ul className="list-disc space-y-1 pl-5 text-ink">{selected.notes.map((x, i) => <li key={i}>{x}</li>)}</ul>
                </Section>
              ) : null}
            </article>
          )}
        </div>
      </section>

      <Alert variant="warning" title="Safety reminder">
        This information comes from verified sources in the local library but is not a diagnosis or medical treatment.
        Seek professional emergency assistance when in doubt. This website cannot place calls or dispatch help for you.
      </Alert>
    </div>
  );
}

function severityTone(level: "critical" | "high" | "moderate" | "low"): string {
  const base = "rounded-full border px-2 py-0.5 text-[11px] font-semibold";
  if (level === "critical") return `${base} border-red-200 bg-red-50 text-red-700`;
  if (level === "high") return `${base} border-coral-200 bg-coral-50 text-coral-700`;
  if (level === "moderate") return `${base} border-sage-200 bg-sage-50 text-sage-700`;
  return `${base} border-line-strong bg-cream-50 text-ink-muted`;
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h4 className="mb-1 font-semibold text-ink">{title}</h4>
      {children}
    </section>
  );
}
