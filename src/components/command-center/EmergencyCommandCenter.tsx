"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AlertTriangle, Phone, MapPin, MessageSquareText, RotateCcw, ShieldCheck, XCircle, CheckCircle2, Copy, ExternalLink, Loader2, Info } from "lucide-react";
import { Alert } from "@/components/ui/Alert";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { createInitialEmergencyState, transition, canActivate, canCancel } from "@/lib/command-center/emergencyStateMachine";
import { type EmergencySituation, type EmergencyState, SITUATION_LABELS, DEFAULT_COUNTDOWN_SECONDS, MIN_COUNTDOWN_SECONDS, MAX_COUNTDOWN_SECONDS } from "@/lib/command-center/types";
import { getGuidanceForSituation } from "@/lib/command-center/guidance";
import { getExternalActionPolicy, GLOBAL_SAFETY_DISCLAIMER, NO_DISPATCH_CLAIM } from "@/lib/command-center/safety";

type LocationStatus = "idle" | "requesting" | "success" | "denied" | "unavailable" | "timeout" | "error";
interface LocationInfo { lat: number; lon: number; accuracy?: number; timestamp: number; }
const SITUATIONS: EmergencySituation[] = ["medical", "personal_safety", "fire", "road_accident", "natural_disaster", "other"];

function formatAge(ms: number): string {
  const sec = Math.max(0, Math.round((Date.now() - ms) / 1000));
  if (sec < 60) return `${sec}s ago`;
  return `${Math.round(sec / 60)}m ago`;
}

function buildEmergencyMessage(state: EmergencyState, location: LocationInfo | null): string {
  const label = SITUATION_LABELS[state.situation];
  const time = state.activatedAt ?? new Date().toISOString();
  let msg = `Raksha AI emergency assistance message (user-prepared, not auto-sent).\nSituation: ${label}\nTime: ${time}\nMode: ${state.mode === "practice" ? "PRACTICE/SIMULATION" : "REAL (user-initiated preparation)"}\n`;
  if (location) {
    msg += `Location: ${location.lat.toFixed(6)}, ${location.lon.toFixed(6)} (accuracy ~${Math.round(location.accuracy ?? 0)}m, ${formatAge(location.timestamp)})\n`;
    msg += `Map: https://www.openstreetmap.org/?mlat=${location.lat}&mlon=${location.lon}#map=18/${location.lat}/${location.lon}\n`;
  } else {
    msg += "Location: not shared/available.\n";
  }
  msg += "Note: If you are in immediate danger, contact local emergency services (e.g. 112 in India).";
  return msg;
}

export default function EmergencyCommandCenter() {
  const [state, setState] = useState<EmergencyState>(() => createInitialEmergencyState("practice", DEFAULT_COUNTDOWN_SECONDS));
  const [lastNotice, setLastNotice] = useState<string | null>(null);
  const [locStatus, setLocStatus] = useState<LocationStatus>("idle");
  const [location, setLocation] = useState<LocationInfo | null>(null);
  const [locError, setLocError] = useState<string | null>(null);
  const [confirmCall, setConfirmCall] = useState(false);
  const [confirmSms, setConfirmSms] = useState(false);
  const [copied, setCopied] = useState(false);
  const [nowTick, setNowTick] = useState(0);
  const timerRef = useRef<number | null>(null);

  const dispatch = useCallback((event: Parameters<typeof transition>[1]) => {
    setState((prev) => {
      const r = transition(prev, event);
      setLastNotice(!r.ok && r.reason ? r.reason : null);
      return r.state;
    });
  }, []);

  useEffect(() => {
    if (state.phase !== "COUNTDOWN") {
      if (timerRef.current) { window.clearInterval(timerRef.current); timerRef.current = null; }
      return;
    }
    timerRef.current = window.setInterval(() => dispatch({ type: "TICK" }), 1000);
    return () => { if (timerRef.current) window.clearInterval(timerRef.current); timerRef.current = null; };
  }, [state.phase, dispatch]);

  useEffect(() => {
    if (!location) return;
    const id = window.setInterval(() => setNowTick((n) => n + 1), 15000);
    return () => window.clearInterval(id);
  }, [location]);

  useEffect(() => { if (state.phase !== "READY_TO_CONTACT") { setConfirmCall(false); setConfirmSms(false); } }, [state.phase]);
  useEffect(() => { setConfirmCall(false); setConfirmSms(false); }, [state.mode]);

  const guidance = useMemo(() => getGuidanceForSituation(state.situation), [state.situation]);
  const message = useMemo(() => buildEmergencyMessage(state, location), [state, location]);
  void nowTick;

  const requestLocation = () => {
    if (!("geolocation" in navigator)) { setLocStatus("unavailable"); setLocError("Geolocation is not available in this browser."); return; }
    setLocStatus("requesting"); setLocError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => { setLocation({ lat: pos.coords.latitude, lon: pos.coords.longitude, accuracy: pos.coords.accuracy, timestamp: pos.timestamp }); setLocStatus("success"); },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) { setLocStatus("denied"); setLocError("Location permission denied. You can still use emergency guidance and contact actions."); }
        else if (err.code === err.POSITION_UNAVAILABLE) { setLocStatus("unavailable"); setLocError("Location unavailable. Try again in an open area or check device location settings."); }
        else if (err.code === err.TIMEOUT) { setLocStatus("timeout"); setLocError("Location request timed out. You can try again."); }
        else { setLocStatus("error"); setLocError("Could not retrieve location. Please try again."); }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  const onActivate = () => { if (canActivate(state)) dispatch({ type: "ACTIVATE", nowIso: new Date().toISOString() }); };
  const onCancel = () => { if (canCancel(state)) dispatch({ type: "CANCEL", nowIso: new Date().toISOString() }); };
  const progress = state.phase === "COUNTDOWN" && state.countdownTotal > 0 ? ((state.countdownTotal - state.secondsRemaining) / state.countdownTotal) * 100 : 0;
  const callPolicy = getExternalActionPolicy(state, { userConfirmed: confirmCall });
  const smsPolicy = getExternalActionPolicy(state, { userConfirmed: confirmSms });
  const copyMessage = async () => {
    try { await navigator.clipboard.writeText(message); setCopied(true); setTimeout(() => setCopied(false), 2000); }
    catch { setLastNotice("Could not copy automatically. Please select and copy the message manually."); }
  };
  const osmUrl = location ? `https://www.openstreetmap.org/?mlat=${location.lat}&mlon=${location.lon}#map=18/${location.lat}/${location.lon}` : null;
  const phaseTone = state.phase === "IDLE" ? "neutral" : state.phase === "COUNTDOWN" ? "danger" : state.phase === "CANCELLED" ? "warning" : state.phase === "READY_TO_CONTACT" ? "danger" : "success";

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Emergency Command Center</h1>
          <p className="mt-2 text-slate-400 max-w-3xl">Human-controlled emergency workflow. {NO_DISPATCH_CLAIM}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2" aria-live="polite">
          <StatusBadge tone={state.mode === "practice" ? "info" : "danger"}>{state.mode === "practice" ? "PRACTICE MODE (default)" : "REAL MODE"}</StatusBadge>
          <StatusBadge tone={phaseTone as "neutral" | "success" | "warning" | "danger" | "info"}>STATE: {state.phase}</StatusBadge>
        </div>
      </div>

      <Alert variant="warning" title="Important safety notice" role="alert">{GLOBAL_SAFETY_DISCLAIMER}</Alert>
      {state.mode === "practice" ? (
        <Alert variant="info" title="Safe simulation enabled">Practice mode lets you experience the full countdown and cancellation flow safely. External calls and SMS actions are disabled and shown as simulations only. No real emergency dispatch is triggered.</Alert>
      ) : (
        <Alert variant="danger" title="Real mode — human-controlled actions only">Real mode enables user-initiated contact actions after countdown (with explicit confirmation). The app will never auto-call, auto-send, or claim delivery/dispatch. Use only for an actual emergency you choose to act on.</Alert>
      )}
      {lastNotice ? <Alert variant="warning" role="status">{lastNotice}</Alert> : null}

      <div className="grid gap-6 xl:grid-cols-[1.15fr,0.85fr]">
        <section className="space-y-6">
          <div className="card p-5 sm:p-6 space-y-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-2">
                <label htmlFor="mode" className="block text-sm font-medium text-slate-200">Mode</label>
                <select id="mode" className="w-full sm:w-64 rounded-lg border border-white/15 bg-navy-950 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emergency/50" value={state.mode} onChange={(e) => dispatch({ type: "SET_MODE", mode: e.target.value as "practice" | "real" })} disabled={state.phase === "COUNTDOWN" || state.phase === "READY_TO_CONTACT"}>
                  <option value="practice">Practice / Simulation (default, safe)</option>
                  <option value="real">Real (user-initiated actions only)</option>
                </select>
                <p className="text-xs text-slate-400">Mode cannot be changed during an active countdown or ready state.</p>
              </div>
              <div className="space-y-2">
                <label htmlFor="countdown" className="block text-sm font-medium text-slate-200">Countdown (seconds)</label>
                <input id="countdown" type="number" min={MIN_COUNTDOWN_SECONDS} max={MAX_COUNTDOWN_SECONDS} value={state.countdownTotal} onChange={(e) => dispatch({ type: "SET_COUNTDOWN_TOTAL", seconds: Number(e.target.value) })} disabled={state.phase === "COUNTDOWN"} className="w-32 rounded-lg border border-white/15 bg-navy-950 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emergency/50" />
                <p className="text-xs text-slate-400">{MIN_COUNTDOWN_SECONDS}–{MAX_COUNTDOWN_SECONDS}s (default {DEFAULT_COUNTDOWN_SECONDS}s).</p>
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="situation" className="block text-sm font-medium text-slate-200">Emergency situation</label>
              <select id="situation" className="w-full sm:max-w-md rounded-lg border border-white/15 bg-navy-950 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emergency/50" value={state.situation} onChange={(e) => dispatch({ type: "SET_SITUATION", situation: e.target.value as EmergencySituation })}>
                {SITUATIONS.map((s) => <option key={s} value={s}>{SITUATION_LABELS[s]}</option>)}
              </select>
            </div>

            <div className="rounded-xl border border-white/10 bg-navy-950/60 p-5 sm:p-6">
              {(state.phase === "IDLE" || state.phase === "CANCELLED" || state.phase === "RESOLVED") && (
                <div className="flex flex-col items-center text-center gap-4">
                  {state.phase === "CANCELLED" && <Alert variant="warning" title="Countdown cancelled" className="w-full text-left">The emergency activation was cancelled. No calls or messages were sent.</Alert>}
                  {state.phase === "RESOLVED" && <Alert variant="success" title="Marked as resolved" className="w-full text-left">This workflow is resolved. You can start a new practice or real flow if needed.</Alert>}
                  <button type="button" onClick={onActivate} disabled={!canActivate(state)} className="group relative flex h-40 w-40 sm:h-48 sm:w-48 items-center justify-center rounded-full bg-emergency text-white shadow-soft ring-4 ring-emergency/30 hover:bg-emergency-light focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40 disabled:opacity-50 disabled:cursor-not-allowed" aria-label={`Activate emergency workflow (${state.mode} mode, ${state.countdownTotal} second countdown)`}>
                    <span className="flex flex-col items-center gap-1">
                      <AlertTriangle className="h-10 w-10" aria-hidden />
                      <span className="text-lg font-bold tracking-wide">ACTIVATE</span>
                      <span className="text-xs opacity-90">{state.countdownTotal}s countdown</span>
                    </span>
                  </button>
                  <p className="text-sm text-slate-400 max-w-md">Pressing activate starts a {state.countdownTotal}-second cancellation window. You can cancel immediately at any time during the countdown.</p>
                </div>
              )}

              {state.phase === "COUNTDOWN" && (
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="relative h-44 w-44 sm:h-52 sm:w-52" aria-live="assertive" aria-atomic="true">
                    <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden>
                      <circle cx="50" cy="50" r="45" className="fill-none stroke-white/10" strokeWidth="8" />
                      <circle cx="50" cy="50" r="45" className="fill-none stroke-emergency transition-all duration-300" strokeWidth="8" strokeLinecap="round" strokeDasharray={2 * Math.PI * 45} strokeDashoffset={2 * Math.PI * 45 * (1 - progress / 100)} />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="text-5xl font-bold tabular-nums">{state.secondsRemaining}</div>
                      <div className="text-xs uppercase tracking-wide text-slate-400">seconds to cancel</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-lg font-medium text-red-100">Emergency workflow activating</p>
                    <p className="text-sm text-slate-400">{state.mode === "practice" ? "Practice simulation: no real calls or messages will be triggered." : "Real mode: after countdown you will see user-initiated contact options (no auto-dispatch)."}</p>
                  </div>
                  <button type="button" onClick={onCancel} disabled={!canCancel(state)} className="btn-secondary border-amber-400/40 bg-amber-500/10 text-amber-100 hover:bg-amber-500/20 px-6 py-3 text-base" aria-label="Cancel emergency activation immediately">
                    <XCircle className="h-5 w-5 mr-2" aria-hidden /> Cancel activation
                  </button>
                </div>
              )}

              {state.phase === "READY_TO_CONTACT" && (
                <div className="space-y-4">
                  <Alert variant="danger" title="Countdown complete — human action required" role="alert">
                    {state.mode === "practice" ? "This is a PRACTICE simulation. Review the steps below safely; external emergency actions are disabled." : "Countdown complete. Choose a contact action only if you intend to. Every external action requires your explicit confirmation and your click. No calls/messages are sent automatically."}
                  </Alert>
                  <div className="flex flex-wrap gap-2">
                    <button type="button" className="btn-secondary" onClick={() => dispatch({ type: "RESOLVE", nowIso: new Date().toISOString() })}><CheckCircle2 className="h-4 w-4 mr-2" aria-hidden /> Mark resolved</button>
                    <button type="button" className="btn-secondary" onClick={() => dispatch({ type: "RESET" })}><RotateCcw className="h-4 w-4 mr-2" aria-hidden /> Reset workflow</button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {state.phase === "READY_TO_CONTACT" && (
            <div className="card p-5 sm:p-6 space-y-5">
              <h2 className="text-xl font-semibold flex items-center gap-2"><Phone className="h-5 w-5 text-emergency" aria-hidden /> Emergency contact actions (user-initiated)</h2>
              <Alert variant="info">
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>Dial action uses a <code>tel:112</code> link on your device/browser if supported. This website cannot place a call for you.</li>
                  <li>Message preparation helps you draft text. Opening an SMS app (if supported) only opens a composer; <strong>it does not send</strong>. Delivery cannot be confirmed by this app.</li>
                  <li>Browser/device limitations may prevent calling or SMS on some devices (e.g. desktops).</li>
                </ul>
              </Alert>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-lg border border-white/10 bg-navy-950/50 p-4 space-y-3">
                  <div className="font-medium">Call emergency number (112)</div>
                  {state.mode === "practice" ? (
                    <div className="text-sm text-slate-300 space-y-2">
                      <p><strong>Simulation:</strong> In a real emergency, you would explicitly choose to open your phone dialer for 112. No dialer is opened in practice mode.</p>
                      <button type="button" className="btn-secondary w-full" disabled aria-disabled="true"><Phone className="h-4 w-4 mr-2" aria-hidden /> tel:112 disabled in practice</button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <label className="flex items-start gap-2 text-sm text-slate-200">
                        <input type="checkbox" className="mt-1 h-4 w-4 accent-red-600" checked={confirmCall} onChange={(e) => setConfirmCall(e.target.checked)} />
                        <span>I understand this will attempt to open my device&apos;s dialer for 112 (if supported). I am choosing to do this now. This app does not place the call.</span>
                      </label>
                      {callPolicy.allowed ? <a href="tel:112" className="btn-primary w-full justify-center"><Phone className="h-4 w-4 mr-2" aria-hidden /> Open dialer for 112</a> : <button type="button" className="btn-secondary w-full" disabled aria-disabled="true"><Phone className="h-4 w-4 mr-2" aria-hidden /> Confirm above to enable dial action</button>}
                      {!callPolicy.allowed && !confirmCall ? <p className="text-xs text-slate-400">{callPolicy.reason}</p> : null}
                    </div>
                  )}
                </div>
                <div className="rounded-lg border border-white/10 bg-navy-950/50 p-4 space-y-3">
                  <div className="font-medium">Prepare emergency message (not sent)</div>
                  {state.mode === "practice" ? (
                    <div className="text-sm text-slate-300 space-y-2">
                      <p><strong>Simulation:</strong> Message drafted below for review/copy practice. SMS app will not open in practice mode.</p>
                      <button type="button" className="btn-secondary w-full" onClick={copyMessage}><Copy className="h-4 w-4 mr-2" aria-hidden /> {copied ? "Copied (simulation)" : "Copy prepared message"}</button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <label className="flex items-start gap-2 text-sm text-slate-200">
                        <input type="checkbox" className="mt-1 h-4 w-4 accent-red-600" checked={confirmSms} onChange={(e) => setConfirmSms(e.target.checked)} />
                        <span>I understand this prepares a message for my review and may open an SMS composer if supported. It will not be sent automatically and delivery is not confirmed.</span>
                      </label>
                      <div className="flex flex-col gap-2">
                        <button type="button" className="btn-secondary w-full" onClick={copyMessage} disabled={!confirmSms}><Copy className="h-4 w-4 mr-2" aria-hidden /> {copied ? "Copied" : "Copy message (after confirm)"}</button>
                        {smsPolicy.allowed ? <a href={`sms:112?&body=${encodeURIComponent(message)}`} className="btn-secondary w-full justify-center"><MessageSquareText className="h-4 w-4 mr-2" aria-hidden /> Open SMS composer (if supported)</a> : <button type="button" className="btn-secondary w-full" disabled aria-disabled="true"><MessageSquareText className="h-4 w-4 mr-2" aria-hidden /> Confirm above to enable SMS action</button>}
                        <p className="text-xs text-slate-400">On many desktops, SMS links are unsupported; copy the message instead.</p>
                      </div>
                    </div>
                  )}
                  <textarea readOnly value={message} rows={6} className="w-full rounded-lg border border-white/10 bg-navy-950 px-3 py-2 text-xs text-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40" aria-label="Prepared emergency message preview" />
                </div>
              </div>
            </div>
          )}

          <div className="card p-5 sm:p-6 space-y-4">
            <h2 className="text-xl font-semibold flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-emerald-300" aria-hidden /> Situation guidance (deterministic)</h2>
            <div>
              <div className="text-sm text-slate-400">Selected: <span className="text-slate-200 font-medium">{SITUATION_LABELS[state.situation]}</span></div>
              <h3 className="mt-1 font-medium text-slate-100">{guidance.title}</h3>
            </div>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-300">{guidance.steps.map((step, i) => <li key={i}>{step}</li>)}</ol>
            <Alert variant="danger" title="Seek professional help">{guidance.seekHelpNow}</Alert>
            {guidance.warning ? <Alert variant="warning">{guidance.warning}</Alert> : null}
          </div>
        </section>

        <aside className="space-y-6">
          <div className="card p-5 sm:p-6 space-y-4">
            <h2 className="text-xl font-semibold flex items-center gap-2"><MapPin className="h-5 w-5 text-sky-300" aria-hidden /> Location assistance (user-initiated)</h2>
            <p className="text-sm text-slate-400">Location is requested only when you click the button below. Coordinates are shown locally in your browser and are not fabricated. Sharing is always your choice.</p>
            <button type="button" onClick={requestLocation} className="btn-secondary w-full sm:w-auto" disabled={locStatus === "requesting"}>
              {locStatus === "requesting" ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" aria-hidden /> Requesting permission…</> : <><MapPin className="h-4 w-4 mr-2" aria-hidden /> Get current location</>}
            </button>
            {locStatus === "success" && location && (
              <div className="rounded-lg border border-emerald-400/20 bg-emerald-500/5 p-4 space-y-2 text-sm">
                <div className="font-medium text-emerald-100">Location acquired</div>
                <div className="text-slate-200 font-mono text-xs sm:text-sm">Lat: {location.lat.toFixed(6)}, Lon: {location.lon.toFixed(6)}</div>
                {typeof location.accuracy === "number" ? <div className="text-slate-400">Accuracy: ~{Math.round(location.accuracy)} m</div> : null}
                <div className="text-slate-400">Freshness: captured {formatAge(location.timestamp)} ({new Date(location.timestamp).toLocaleString()})</div>
                {osmUrl ? <a href={osmUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sky-300 hover:text-sky-200 underline underline-offset-2">Open coordinates in OpenStreetMap <ExternalLink className="h-4 w-4" aria-hidden /></a> : null}
                <p className="text-xs text-slate-500">Opening a map is a user action; this does not share your location automatically.</p>
              </div>
            )}
            {locStatus === "requesting" && <Alert variant="info" title="Waiting for location">Your browser may ask for permission. If you deny it, you can still proceed with guidance and contact actions.</Alert>}
            {locStatus === "denied" && <Alert variant="warning" title="Permission denied">{locError}</Alert>}
            {locStatus === "unavailable" && <Alert variant="warning" title="Location unavailable">{locError}</Alert>}
            {locStatus === "timeout" && <Alert variant="warning" title="Location timeout">{locError}</Alert>}
            {locStatus === "error" && <Alert variant="warning" title="Location error">{locError}</Alert>}
            {locStatus === "idle" && <div className="text-sm text-slate-400 flex items-start gap-2"><Info className="h-4 w-4 mt-0.5 shrink-0" aria-hidden /><span>No location requested yet. Click the button above to request a one-time location fix.</span></div>}
          </div>

          <div className="card p-5 sm:p-6 space-y-3">
            <h2 className="text-lg font-semibold">Workflow status</h2>
            <dl className="grid grid-cols-1 gap-2 text-sm">
              <div className="flex justify-between gap-4 border-b border-white/5 pb-2"><dt className="text-slate-400">Phase</dt><dd className="font-medium">{state.phase}</dd></div>
              <div className="flex justify-between gap-4 border-b border-white/5 pb-2"><dt className="text-slate-400">Mode</dt><dd className="font-medium">{state.mode === "practice" ? "Practice (simulation)" : "Real (user-controlled)"}</dd></div>
              <div className="flex justify-between gap-4 border-b border-white/5 pb-2"><dt className="text-slate-400">Situation</dt><dd className="font-medium text-right">{SITUATION_LABELS[state.situation]}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-slate-400">Countdown</dt><dd className="font-medium">{state.countdownTotal}s configured</dd></div>
            </dl>
            <p className="text-xs text-slate-500">{NO_DISPATCH_CLAIM}</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
