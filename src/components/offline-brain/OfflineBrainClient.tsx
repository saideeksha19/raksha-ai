"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  FIRST_AID_PROTOCOLS,
  PROTOCOL_CATEGORIES,
  filterProtocols,
  getCommonEmergencies,
  getProtocolById,
  type FirstAidProtocol,
  type ProtocolCategory,
} from "@/lib/first-aid";
import {
  getCacheVersion,
  getOfflineReadiness,
  getPrecacheResourceList,
  getRequiredResourceList,
  prepareOfflineContent,
  probeConnectivity,
  readPrepMeta,
  registerOfflineServiceWorker,
  getOfflineServiceWorkerRegistration,
  type OfflineConnectionState,
  type OfflineContentState,
  type OfflinePrepMeta,
} from "@/lib/offline-brain";

type PrepState = "idle" | "preparing" | "success" | "failed";

export function OfflineBrainClient() {
  const [connection, setConnection] = useState<OfflineConnectionState>("LIMITED_CONNECTION");
  const [onLine, setOnLine] = useState<boolean | null>(null);
  const [contentState, setContentState] = useState<OfflineContentState>("OFFLINE_CONTENT_NOT_YET_CACHED");
  const [swStatus, setSwStatus] = useState<string>("Not registered");
  const [swRegistered, setSwRegistered] = useState(false);
  const [readiness, setReadiness] = useState<{ ready: boolean; cached: string[]; missing: string[]; allProtocolsCached: boolean }>({
    ready: false,
    cached: [],
    missing: getRequiredResourceList(),
    allProtocolsCached: false,
  });
  const [prepMeta, setPrepMeta] = useState<OfflinePrepMeta | null>(null);
  const [prepState, setPrepState] = useState<PrepState>("idle");
  const [prepMessage, setPrepMessage] = useState<string>("");
  const [cachedNow, setCachedNow] = useState<string[]>([]);
  const [failedNow, setFailedNow] = useState<string[]>([]);

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ProtocolCategory | "all">("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const totalProtocols = FIRST_AID_PROTOCOLS.length;
  const cacheVersion = getCacheVersion();

  const refreshReadiness = useCallback(async () => {
    const r = await getOfflineReadiness();
    setReadiness(r);
    setContentState(r.ready && r.allProtocolsCached ? "OFFLINE_CONTENT_READY" : "OFFLINE_CONTENT_NOT_YET_CACHED");
    setPrepMeta(readPrepMeta());
    return r;
  }, []);

  const refreshConnectivity = useCallback(async () => {
    const state = await probeConnectivity();
    setConnection(state);
    return state;
  }, []);

  useEffect(() => {
    let mounted = true;
    (async () => {
      setPrepMeta(readPrepMeta());
      const reg = await getOfflineServiceWorkerRegistration();
      if (!mounted) return;
      if (reg) {
        setSwRegistered(true);
        setSwStatus(`Registered (scope ${reg.scope})`);
      }
      await refreshReadiness();
      await refreshConnectivity();

      // Register service worker only from this offline route.
      const result = await registerOfflineServiceWorker();
      if (!mounted) return;
      if (result.ok) {
        setSwRegistered(true);
        setSwStatus(`Registered (scope ${result.registration.scope})`);
      } else {
        setSwStatus(`Registration failed: ${result.error}`);
      }
      await refreshReadiness();
    })();
    setOnLine(navigator.onLine);
    const onOnline = () => { setOnLine(true); void refreshConnectivity(); };
    const onOffline = () => { setOnLine(false); setConnection("OFFLINE"); };
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    return () => {
      mounted = false;
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, [refreshConnectivity, refreshReadiness]);

  const handlePrepare = useCallback(async () => {
    setPrepState("preparing");
    setPrepMessage("Preparing offline emergency information...");
    setCachedNow([]);
    setFailedNow([]);
    const result = await prepareOfflineContent({ resources: getPrecacheResourceList(), protocolCount: totalProtocols });
    setCachedNow(result.cached);
    setFailedNow(result.failed);
    if (result.success) {
      setPrepState("success");
      setPrepMessage(`Offline preparation complete. ${result.cached.length} resource(s) cached and verified (cache ${result.cacheVersion}).`);
    } else {
      setPrepState("failed");
      const reason = typeof caches === "undefined"
        ? "Cache API is unavailable in this browser/context. Browser storage/caching may be unavailable."
        : result.failed.length
          ? `Some resources could not be cached (${result.failed.length}).`
          : "Cache readiness could not be verified by the Cache API.";
      setPrepMessage(`Offline preparation incomplete. ${reason} You can retry.`);
    }
    await refreshReadiness();
  }, [refreshReadiness, totalProtocols]);

  const filtered = useMemo(() => filterProtocols(FIRST_AID_PROTOCOLS, { query, category }), [query, category]);
  const common = useMemo(() => getCommonEmergencies(FIRST_AID_PROTOCOLS), []);
  const selected: FirstAidProtocol | undefined = selectedId ? getProtocolById(FIRST_AID_PROTOCOLS, selectedId) : undefined;

  return (
    <div className="min-h-screen bg-[#0b1220] text-slate-100">
      <main className="mx-auto max-w-6xl space-y-5 px-4 py-5 sm:px-6 lg:px-8">
        <header className="space-y-3">
          <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">Offline Emergency Brain</h1>
          <p className="max-w-3xl text-sm text-slate-300 sm:text-base">
            Offline-first access to locally bundled, verified emergency first-aid information. Works without Gemini, internet connection, server API requests, user authentication, or a database once prepared.
          </p>
          <div className="rounded-xl border border-red-500/40 bg-red-950/40 p-4">
            <p className="text-base font-semibold text-red-100">Emergency: call 112 (India) immediately if there is danger or serious illness/injury.</p>
            <p className="mt-1 text-sm text-red-100/90">Do not delay emergency contact. This website cannot dispatch help.</p>
            <div className="mt-3 flex flex-wrap gap-3">
              <a href="tel:112" className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-red-600 px-5 py-2.5 text-base font-bold text-white hover:bg-red-500 focus:outline-none focus:ring-2 focus:ring-red-300 focus:ring-offset-2 focus:ring-offset-[#0b1220]">Call 112 now</a>
              <a href="#offline-library" className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-500 bg-slate-800 px-5 py-2.5 text-base font-semibold text-white hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:ring-offset-[#0b1220]">Open emergency protocols</a>
            </div>
          </div>
        </header>

        <section aria-label="Connectivity and offline status" className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-700 bg-slate-900/70 p-4">
            <h2 className="text-lg font-semibold text-white">Connectivity status</h2>
            <p className="mt-1 text-xs text-slate-400">Browser indicators are best-effort signals and do not by themselves prove verified internet connectivity. <code>navigator.onLine</code> is not treated as verified connectivity.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge label={connection} tone={connection === "ONLINE" ? "ok" : connection === "OFFLINE" ? "danger" : "warn"} />
              <Badge label={contentState} tone={contentState === "OFFLINE_CONTENT_READY" ? "ok" : "warn"} />
            </div>
            <dl className="mt-3 space-y-1 text-sm text-slate-300">
              <div><dt className="inline font-medium text-slate-200">navigator.onLine (best-effort): </dt><dd className="inline">{onLine === null ? "unknown" : String(onLine)}</dd></div>
              <div><dt className="inline font-medium text-slate-200">Connectivity assessment: </dt><dd className="inline">{connection === "ONLINE" ? "Reachable (best-effort same-origin probe succeeded)" : connection === "LIMITED_CONNECTION" ? "Limited/unverified (probe failed or inconclusive; online signal may be present)" : "Offline (browser reports offline)"}</dd></div>
              <div><dt className="inline font-medium text-slate-200">Service worker registration: </dt><dd className="inline">{swStatus}</dd></div>
              <div><dt className="inline font-medium text-slate-200">Cache version: </dt><dd className="inline"><code>{cacheVersion}</code></dd></div>
              <div><dt className="inline font-medium text-slate-200">Cache installation/availability (Cache API): </dt><dd className="inline">{readiness.ready ? "Required resources verified in cache" : "Not fully cached/verified"}</dd></div>
              <div><dt className="inline font-medium text-slate-200">Last successful offline-content preparation: </dt><dd className="inline">{prepMeta?.lastSuccessfulPreparationAt ?? "None recorded"}</dd></div>
            </dl>
            <button type="button" onClick={() => { void refreshConnectivity(); void refreshReadiness(); }} className="mt-4 inline-flex min-h-[44px] items-center rounded-lg border border-slate-500 bg-slate-800 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-400">Refresh status</button>
          </div>

          <div className="rounded-xl border border-slate-700 bg-slate-900/70 p-4">
            <h2 className="text-lg font-semibold text-white">Prepare offline emergency information</h2>
            <p className="mt-1 text-sm text-slate-300">User-controlled preparation. Resources are reported cached only when confirmed by the Cache API.</p>
            <ul className="mt-3 space-y-1 text-sm text-slate-300">
              <li>Protocols available in local bundle: <strong className="text-white">{totalProtocols}/14</strong></li>
              <li>Protocols data asset cached &amp; verified: <strong className="text-white">{readiness.allProtocolsCached ? "Yes (14 protocols)" : "Not yet verified"}</strong></li>
              <li>Required resources verified: <strong className="text-white">{readiness.cached.length}/{getRequiredResourceList().length}</strong></li>
              <li>Service worker registered: <strong className="text-white">{swRegistered ? "Yes" : "No/failed"}</strong></li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-3">
              <button type="button" onClick={() => { void handlePrepare(); }} disabled={prepState === "preparing"} className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-sky-600 px-4 py-2 font-semibold text-white hover:bg-sky-500 disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-sky-300">
                {prepState === "preparing" ? "Preparing..." : "Prepare for offline access"}
              </button>
              <button type="button" onClick={() => { void handlePrepare(); }} disabled={prepState === "preparing"} className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-500 bg-slate-800 px-4 py-2 font-semibold text-white hover:bg-slate-700 disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-sky-400">Retry / check caching</button>
            </div>
            {prepMessage ? <p className="mt-3 text-sm text-slate-200" role="status" aria-live="polite">{prepMessage}</p> : null}
            {(cachedNow.length > 0 || failedNow.length > 0) && (
              <div className="mt-3 grid gap-2 text-xs sm:grid-cols-2">
                <div className="rounded-lg border border-slate-700 bg-slate-950/60 p-2">
                  <p className="font-semibold text-emerald-300">Cached this attempt ({cachedNow.length})</p>
                  {cachedNow.length === 0 ? <p className="mt-1 text-slate-400">None</p> : <ul className="mt-1 max-h-28 overflow-auto text-slate-300">{cachedNow.map((u) => <li key={u}><code>{u}</code></li>)}</ul>}
                </div>
                <div className="rounded-lg border border-slate-700 bg-slate-950/60 p-2">
                  <p className="font-semibold text-amber-300">Failed ({failedNow.length})</p>
                  {failedNow.length === 0 ? <p className="mt-1 text-slate-400">None</p> : <ul className="mt-1 max-h-28 overflow-auto text-slate-300">{failedNow.map((u) => <li key={u}><code>{u}</code></li>)}</ul>}
                </div>
              </div>
            )}
          </div>
        </section>


        <section aria-label="AI availability notice" className="rounded-xl border border-slate-700 bg-slate-900/70 p-4">
          <h2 className="text-lg font-semibold text-white">Gemini / AI assistance</h2>
          <p className="mt-1 text-sm text-slate-300">Gemini AI assistance requires internet access and the server-side AI service. It is not required for this offline library. If Gemini is unavailable or you are offline, the local protocol library remains fully functional—use the locally verified protocols below. This experience never shows fake AI responses and never blocks emergency information behind an AI loading state.</p>
        </section>

        <section id="offline-library" aria-label="Offline emergency protocol library" className="grid gap-4 lg:grid-cols-[1.05fr_1fr]">
          <div className="space-y-4 rounded-xl border border-slate-700 bg-slate-900/70 p-4">
            <div>
              <h2 className="text-lg font-semibold text-white">Local emergency library</h2>
              <p className="text-sm text-slate-300">Search and browse {totalProtocols} verified protocols using locally bundled data only. No Gemini, internet connection, or API request is used.</p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="mb-1 block font-medium text-slate-200">Instant search</span>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Names, categories, symptoms/tags, priorities, warning signs..."
                  className="min-h-[44px] w-full rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  aria-label="Search emergency protocols offline"
                />
              </label>
              <label className="block text-sm">
                <span className="mb-1 block font-medium text-slate-200">Category filter</span>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ProtocolCategory | "all")}
                  className="min-h-[44px] w-full rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 text-slate-100 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  aria-label="Filter by category"
                >
                  <option value="all">All categories</option>
                  {PROTOCOL_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </label>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-200">Common emergencies</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {common.map((p) => (
                  <button key={p.id} type="button" onClick={() => setSelectedId(p.id)} className="min-h-[40px] rounded-full border border-slate-600 bg-slate-800 px-3 py-1.5 text-sm text-slate-100 hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-400">
                    {p.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between text-sm text-slate-400">
              <span>{filtered.length} result{filtered.length === 1 ? "" : "s"}</span>
              {(query || category !== "all") && <button type="button" onClick={() => { setQuery(""); setCategory("all"); }} className="rounded px-2 py-1 underline hover:text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-400">Clear filters</button>}
            </div>

            {filtered.length === 0 ? (
              <div className="rounded-lg border border-dashed border-slate-600 bg-slate-950/50 p-4 text-sm text-slate-300" role="status">
                <p className="font-medium text-slate-100">No protocols match your search.</p>
                <p className="mt-1">Try different words (emergency name, symptoms/tags, category, priorities, or warning signs) or clear filters. If this is a life-threatening emergency, call 112 immediately.</p>
              </div>
            ) : (
              <ul className="max-h-[32rem] space-y-2 overflow-auto pr-1">
                {filtered.map((p) => (
                  <li key={p.id}>
                    <button type="button" onClick={() => setSelectedId(p.id)} className={selectedId === p.id ? "w-full rounded-lg border p-3 text-left focus:outline-none focus:ring-2 focus:ring-sky-400 border-sky-500 bg-sky-950/30" : "w-full rounded-lg border p-3 text-left focus:outline-none focus:ring-2 focus:ring-sky-400 border-slate-700 bg-slate-950/40 hover:bg-slate-800"} aria-pressed={selectedId === p.id}>
                      <p className="font-semibold text-white">{p.title}</p>
                      <p className="mt-0.5 text-xs text-slate-400">{p.category} • {p.severity.label}</p>
                      <p className="mt-1 line-clamp-2 text-sm text-slate-300">{p.summary}</p>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>


          <div className="rounded-xl border border-slate-700 bg-slate-900/70 p-4">
            <h2 className="text-lg font-semibold text-white">Protocol details</h2>
            {!selected ? (
              <div className="mt-3 rounded-lg border border-dashed border-slate-600 bg-slate-950/40 p-4 text-sm text-slate-300">
                Select a protocol from the list or common emergencies to view full verified instructions, including steps, actions to avoid, warning signs, source, and review metadata.
              </div>
            ) : (
              <article className="mt-3 space-y-4 text-sm">
                <div>
                  <h3 className="text-xl font-bold text-white">{selected.title}</h3>
                  <p className="mt-1 text-slate-400">Emergency title and category: <span className="text-slate-200">{selected.title}</span> — <span className="text-slate-200">{selected.category}</span></p>
                  <p className="mt-1 text-slate-400">Severity: <span className="text-slate-200">{selected.severity.label} ({selected.severity.level})</span></p>
                  {selected.severity.limitations ? <p className="mt-1 text-xs text-slate-400">Severity note: {selected.severity.limitations}</p> : null}
                </div>

                <Section title="Immediate priorities">
                  <ul className="list-disc space-y-1 pl-5 text-slate-200">{selected.immediatePriorities.map((x, i) => <li key={i}>{x}</li>)}</ul>
                </Section>
                <Section title="Numbered first-aid steps">
                  <ol className="list-decimal space-y-1 pl-5 text-slate-200">{selected.steps.map((x, i) => <li key={i}>{x}</li>)}</ol>
                </Section>
                <Section title="Actions to avoid">
                  <ul className="list-disc space-y-1 pl-5 text-slate-200">{selected.actionsToAvoid.map((x, i) => <li key={i}>{x}</li>)}</ul>
                </Section>
                <Section title="Warning signs">
                  <ul className="list-disc space-y-1 pl-5 text-slate-200">{selected.warningSigns.map((x, i) => <li key={i}>{x}</li>)}</ul>
                </Section>
                <Section title="When to seek professional help">
                  <ul className="list-disc space-y-1 pl-5 text-slate-200">{selected.whenToSeekProfessionalHelp.map((x, i) => <li key={i}>{x}</li>)}</ul>
                </Section>
                <Section title="When to call 112">
                  <ul className="list-disc space-y-1 pl-5 text-slate-200">{selected.whenToCallEmergencyServices.map((x, i) => <li key={i}>{x}</li>)}</ul>
                </Section>
                <Section title="Medical source and review metadata">
                  <p className="text-slate-200">Medical source name: <strong>{selected.medicalSource.name}</strong></p>
                  {selected.medicalSource.publisher ? <p className="mt-1 text-slate-200">Publisher: {selected.medicalSource.publisher}</p> : null}
                  <p className="mt-1 text-slate-200">Source URL: <a href={selected.medicalSource.url} target="_blank" rel="noreferrer noopener" className="break-all text-sky-300 underline hover:text-sky-200 focus:outline-none focus:ring-2 focus:ring-sky-400">{selected.medicalSource.url}</a></p>
                  <p className="mt-1 text-slate-200">Last reviewed: {selected.lastReviewed}</p>
                  <p className="mt-1 text-xs text-slate-400">Source name, URL, and last-reviewed metadata are locally available. Opening the source URL requires connectivity.</p>
                </Section>
              </article>
            )}
          </div>
        </section>

        <footer className="rounded-xl border border-slate-700 bg-slate-900/60 p-4 text-xs text-slate-400">
          <p>Raksha AI Offline Emergency Brain provides locally bundled, verified first-aid information for preparedness and guidance. It does not replace professional medical care and cannot dispatch emergency services. In an emergency, call 112 immediately.</p>
          <p className="mt-1">No user account, no cloud database, no conversation persistence, no emergency-description transmission, and no Gemini/API dependency for local protocol access. No sensitive user-entered information is cached. Offline readiness is reported only when confirmed by the browser Cache API.</p>
        </footer>
      </main>
    </div>
  );
}

function Badge({ label, tone }: { label: string; tone: "ok" | "warn" | "danger" }) {
  const cls = tone === "ok"
    ? "border-emerald-500/50 bg-emerald-950/40 text-emerald-100"
    : tone === "danger"
      ? "border-red-500/50 bg-red-950/40 text-red-100"
      : "border-amber-500/50 bg-amber-950/40 text-amber-100";
  return <span className={"inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold " + cls}>{label.replace(/_/g, " ")}</span>;
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h4 className="mb-1 font-semibold text-slate-100">{title}</h4>
      {children}
    </section>
  );
}
