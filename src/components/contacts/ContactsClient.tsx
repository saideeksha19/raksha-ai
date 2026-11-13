"use client";

import { useEffect, useMemo, useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { createContact, loadContacts, saveContacts, validateContact, type TrustedContact } from "@/lib/contacts/storage";

type Form = { name: string; phone: string; relationship: string; notes: string };
const empty: Form = { name: "", phone: "", relationship: "", notes: "" };

export default function ContactsClient() {
  const [contacts, setContacts] = useState<TrustedContact[]>([]);
  const [form, setForm] = useState<Form>(empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => { setContacts(loadContacts()); }, []);

  const sorted = useMemo(() => [...contacts].sort((a, b) => a.name.localeCompare(b.name)), [contacts]);

  function persist(next: TrustedContact[], msg?: string) {
    setContacts(next);
    saveContacts(next);
    if (msg) setNotice(msg);
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null); setNotice(null);
    const v = validateContact(form);
    if (!v.ok) { setError(v.error); return; }
    const clean = { name: form.name.trim(), phone: form.phone.trim(), relationship: form.relationship.trim(), notes: form.notes.trim() };
    if (editingId) {
      const next = contacts.map((c) => c.id === editingId ? { ...c, ...clean, updatedAt: new Date().toISOString() } : c);
      persist(next, "Contact updated locally.");
      setEditingId(null);
    } else {
      persist([...contacts, createContact(clean)], "Contact saved locally.");
    }
    setForm(empty);
  }

  function onEdit(c: TrustedContact) {
    setEditingId(c.id);
    setForm({ name: c.name, phone: c.phone, relationship: c.relationship, notes: c.notes ?? "" });
    setError(null); setNotice(null);
  }

  function onDelete(id: string) {
    if (!window.confirm("Delete this contact from local storage on this device?")) return;
    persist(contacts.filter((c) => c.id !== id), "Contact deleted locally.");
    if (editingId === id) { setEditingId(null); setForm(empty); }
  }

  return (
    <div className="space-y-6 max-w-5xl">
      <header className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <StatusBadge tone="info">Local storage only</StatusBadge>
          <StatusBadge tone="warning">No automatic calls/SMS</StatusBadge>
        </div>
        <h1 className="text-3xl font-semibold">Trusted Contacts</h1>
        <p className="text-ink-muted">Keep a local list of people you may want to contact in an emergency. This helps you prepare and share information manually when you choose.</p>
        <Alert variant="info" title="Privacy notice">
          Contacts are saved only in this browser&apos;s local storage on this device. They are not uploaded by this module. This app does not send SMS, place calls, or message contacts automatically — any call or message is always your action outside this list.
        </Alert>
      </header>

      <section className="grid gap-4 lg:grid-cols-[1fr_1.1fr]">
        <form onSubmit={onSubmit} className="card p-5 space-y-3" aria-label="Add or edit trusted contact">
          <h2 className="text-lg font-semibold">{editingId ? "Edit contact" : "Add a contact"}</h2>
          {error ? <Alert variant="danger" title="Please check the form">{error}</Alert> : null}
          {notice ? <Alert variant="success" title="Saved locally">{notice}</Alert> : null}
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-ink">Name *</span>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-lg border border-line-strong bg-navy-950 px-3 py-2" required minLength={2} maxLength={80} />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-ink">Phone *</span>
            <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full rounded-lg border border-line-strong bg-navy-950 px-3 py-2" required placeholder="e.g. +91 98765 43210" />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-ink">Relationship *</span>
            <input value={form.relationship} onChange={(e) => setForm({ ...form, relationship: e.target.value })} className="w-full rounded-lg border border-line-strong bg-navy-950 px-3 py-2" required placeholder="e.g. Parent, Friend, Neighbor" />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-ink">Notes (optional)</span>
            <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="w-full rounded-lg border border-line-strong bg-navy-950 px-3 py-2" rows={3} maxLength={300} placeholder="Any helpful note (kept local)" />
          </label>
          <div className="flex flex-wrap gap-2">
            <button type="submit" className="btn-primary">{editingId ? "Update contact" : "Save contact"}</button>
            {editingId ? <button type="button" className="btn-secondary" onClick={() => { setEditingId(null); setForm(empty); setError(null); }}>Cancel edit</button> : null}
          </div>
        </form>

        <div className="card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Saved contacts</h2>
            <span className="text-sm text-ink-muted">{sorted.length} contact{sorted.length === 1 ? "" : "s"}</span>
          </div>
          {sorted.length === 0 ? (
            <p className="text-sm text-ink-muted rounded-lg border border-dashed border-line-strong p-4">No contacts saved yet. Add trusted people you may want to reach manually in an emergency.</p>
          ) : (
            <ul className="space-y-2">
              {sorted.map((c) => (
                <li key={c.id} className="rounded-xl border border-line bg-cream-50 p-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage-100 text-sm font-semibold text-sage-800">
                        {c.name.trim().slice(0, 1).toUpperCase()}
                      </span>
                      <div>
                      <p className="font-semibold text-ink">{c.name}</p>
                      <p className="text-sm text-ink-muted">{c.relationship} • <a className="text-sage-600 underline" href={`tel:${c.phone.replace(/\s/g, "")}`}>{c.phone}</a></p>
                      {c.notes ? <p className="mt-1 text-sm text-ink-muted">{c.notes}</p> : null}
                      <p className="mt-1 text-xs text-ink-soft">Updated {new Date(c.updatedAt).toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button type="button" className="btn-secondary text-sm" onClick={() => onEdit(c)}>Edit</button>
                      <button type="button" className="btn-secondary text-sm" onClick={() => onDelete(c.id)}>Delete</button>
                    </div>
                  </div>
                  <p className="mt-2 text-xs text-ink-muted">Calling uses your device&apos;s dialer only when you tap the number. This app does not auto-call or auto-message.</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
