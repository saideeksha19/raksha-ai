export type TrustedContact = {
  id: string;
  name: string;
  phone: string;
  relationship: string;
  notes?: string;
  updatedAt: string;
};

export const CONTACTS_KEY = "raksha:contacts:v1";

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function loadContacts(): TrustedContact[] {
  if (!canUseStorage()) return [];
  try {
    const raw = window.localStorage.getItem(CONTACTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isContact);
  } catch {
    return [];
  }
}

export function saveContacts(contacts: TrustedContact[]): void {
  if (!canUseStorage()) return;
  window.localStorage.setItem(CONTACTS_KEY, JSON.stringify(contacts));
}

export function createContact(input: Omit<TrustedContact, "id" | "updatedAt">): TrustedContact {
  const id = typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `c_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  return { ...input, id, updatedAt: new Date().toISOString() };
}

export function validateContact(input: { name: string; phone: string; relationship: string; notes?: string }): { ok: true } | { ok: false; error: string } {
  const name = input.name.trim();
  const phone = input.phone.trim();
  const relationship = input.relationship.trim();
  if (name.length < 2) return { ok: false, error: "Name must be at least 2 characters." };
  if (!/^[+0-9()\-\s]{7,20}$/.test(phone)) return { ok: false, error: "Phone must be 7–20 characters and contain only digits, spaces, +, -, or parentheses." };
  if (relationship.length < 2) return { ok: false, error: "Relationship must be at least 2 characters." };
  if ((input.notes ?? "").length > 300) return { ok: false, error: "Notes must be 300 characters or fewer." };
  return { ok: true };
}

export function isContact(v: unknown): v is TrustedContact {
  if (!v || typeof v !== "object") return false;
  const o = v as Record<string, unknown>;
  return typeof o.id === "string" && typeof o.name === "string" && typeof o.phone === "string" && typeof o.relationship === "string" && typeof o.updatedAt === "string";
}
