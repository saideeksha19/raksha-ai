"use client";

import { useEffect, useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { clearMedicalId, defaultMedicalId, formatMedicalIdForSharing, loadMedicalId, saveMedicalId, validateMedicalId, type MedicalIdProfile } from "@/lib/medical-id/storage";

export default function MedicalIdClient() {
  const [profile, setProfile] = useState<MedicalIdProfile>(defaultMedicalId());
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => { setProfile(loadMedicalId()); }, []);

  function update<K extends keyof MedicalIdProfile>(key: K, value: MedicalIdProfile[K]) {
    setProfile((p) => ({ ...p, [key]: value }));
  }

  function onSave(e: React.FormEvent) {
    e.preventDefault();
    setError(null); setNotice(null);
    const v = validateMedicalId(profile);
    if (!v.ok) { setError(v.error); return; }
    const saved = saveMedicalId({ fullName: profile.fullName.trim(), dateOfBirth: profile.dateOfBirth, bloodGroup: profile.bloodGroup, allergies: profile.allergies, conditions: profile.conditions, medications: profile.medications, emergencyContact: profile.emergencyContact, notes: profile.notes });
    setProfile(saved);
    setNotice("Medical ID saved locally on this device.");
  }

  async function onCopy() {
    setError(null); setNotice(null);
    try {
      await navigator.clipboard.writeText(formatMedicalIdForSharing(profile));
      setNotice("Prepared summary copied. Review it before sharing with anyone.");
    } catch {
      setError("Could not copy automatically. You can select and copy the preview text manually.");
    }
  }

  function onClear() {
    if (!window.confirm("Clear Medical ID data from local storage on this device?")) return;
    clearMedicalId();
    setProfile(defaultMedicalId());
    setNotice("Medical ID cleared locally.");
    setError(null);
  }

  return (
    <div className="space-y-6 max-w-5xl">
      <header className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <StatusBadge tone="info">Local storage only</StatusBadge>
          <StatusBadge tone="warning">No automatic transmission</StatusBadge>
        </div>
        <h1 className="text-3xl font-semibold">Emergency Medical ID</h1>
        <p className="text-slate-300">Prepare key medical information you may choose to show or share with responders. Keep it accurate and review it before sharing.</p>
        <Alert variant="warning" title="Privacy warning">
          This information is stored only in this browser&apos;s local storage on this device. It is not automatically sent, uploaded, or shared by this app. Only share it yourself with trusted responders or contacts when you decide it is appropriate.
        </Alert>
      </header>

      <section className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
        <form onSubmit={onSave} className="card p-5 space-y-3" aria-label="Emergency Medical ID form">
          <h2 className="text-lg font-semibold">Editable emergency profile</h2>
          {error ? <Alert variant="danger" title="Issue">{error}</Alert> : null}
          {notice ? <Alert variant="success" title="Local update">{notice}</Alert> : null}
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Full name"><input value={profile.fullName} onChange={(e) => update("fullName", e.target.value)} className={inputCls} maxLength={80} /></Field>
            <Field label="Date of birth"><input value={profile.dateOfBirth} onChange={(e) => update("dateOfBirth", e.target.value)} className={inputCls} placeholder="e.g. 1995-04-10" /></Field>
            <Field label="Blood group"><input value={profile.bloodGroup} onChange={(e) => update("bloodGroup", e.target.value)} className={inputCls} placeholder="e.g. O+" /></Field>
            <Field label="Emergency contact (name/phone)"><input value={profile.emergencyContact} onChange={(e) => update("emergencyContact", e.target.value)} className={inputCls} /></Field>
          </div>
          <Field label="Allergies"><textarea value={profile.allergies} onChange={(e) => update("allergies", e.target.value)} className={inputCls} rows={2} placeholder="Medications, foods, other allergies" /></Field>
          <Field label="Medical conditions"><textarea value={profile.conditions} onChange={(e) => update("conditions", e.target.value)} className={inputCls} rows={2} /></Field>
          <Field label="Medications"><textarea value={profile.medications} onChange={(e) => update("medications", e.target.value)} className={inputCls} rows={2} /></Field>
          <Field label="Additional notes"><textarea value={profile.notes} onChange={(e) => update("notes", e.target.value)} className={inputCls} rows={3} maxLength={600} placeholder="Optional notes (kept local)" /></Field>
          <div className="flex flex-wrap gap-2">
            <button type="submit" className="btn-primary">Save locally</button>
            <button type="button" className="btn-secondary" onClick={onCopy}>Copy review text</button>
            <button type="button" className="btn-secondary" onClick={onClear}>Clear local data</button>
          </div>
          {profile.updatedAt ? <p className="text-xs text-slate-400">Last saved: {new Date(profile.updatedAt).toLocaleString()}</p> : <p className="text-xs text-slate-400">Not saved yet.</p>}
        </form>

        <div className="card p-5 space-y-3">
          <h2 className="text-lg font-semibold">Review before sharing</h2>
          <p className="text-sm text-slate-300">This preview is for you to review. Copying or sharing is a manual action you control; this app does not transmit it automatically.</p>
          <pre className="whitespace-pre-wrap rounded-lg border border-white/10 bg-navy-950/60 p-3 text-sm text-slate-200">{formatMedicalIdForSharing(profile)}</pre>
          <Alert variant="info" title="Limitation">This is a preparedness aid, not an official medical record and not a replacement for professional care or emergency services (call 112 in an immediate emergency).</Alert>
        </div>
      </section>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block text-sm"><span className="mb-1 block font-medium text-slate-200">{label}</span>{children}</label>;
}

const inputCls = "w-full rounded-lg border border-white/15 bg-navy-950 px-3 py-2 text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emergency/40";
