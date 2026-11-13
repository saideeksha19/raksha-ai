export type ChecklistItem = { id: string; label: string; checked: boolean; category: string };

export const PREP_KEY = "raksha:preparedness:v1";

export const DEFAULT_CHECKLIST: ChecklistItem[] = [
  { id: "water", label: "Drinking water (at least 3 days supply)", checked: false, category: "Essentials" },
  { id: "food", label: "Non-perishable food (at least 3 days)", checked: false, category: "Essentials" },
  { id: "firstaid", label: "First-aid kit with basic supplies", checked: false, category: "Health" },
  { id: "meds", label: "Personal medications and prescriptions list", checked: false, category: "Health" },
  { id: "flashlight", label: "Flashlight and spare batteries", checked: false, category: "Safety" },
  { id: "phone", label: "Charged phone and power bank/charger", checked: false, category: "Communication" },
  { id: "contacts", label: "Written emergency contacts (family, local emergency numbers)", checked: false, category: "Communication" },
  { id: "docs", label: "Copies of important documents in a safe place", checked: false, category: "Documents" },
  { id: "cash", label: "Small amount of emergency cash", checked: false, category: "Essentials" },
  { id: "whistle", label: "Whistle or way to signal for help", checked: false, category: "Safety" },
  { id: "plan", label: "Family emergency meeting point and plan discussed", checked: false, category: "Planning" },
  { id: "radio", label: "Battery/hand-crank radio for alerts (if available)", checked: false, category: "Communication" },
];

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function loadChecklist(): ChecklistItem[] {
  if (!canUseStorage()) return DEFAULT_CHECKLIST.map((i) => ({ ...i }));
  try {
    const raw = window.localStorage.getItem(PREP_KEY);
    if (!raw) return DEFAULT_CHECKLIST.map((i) => ({ ...i }));
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return DEFAULT_CHECKLIST.map((i) => ({ ...i }));
    const isEntry = (x: unknown): x is { id: string; checked?: boolean } =>
      typeof x === "object" && x !== null && typeof (x as { id?: unknown }).id === "string";
    const byId = new Map(parsed.filter(isEntry).map((x) => [x.id, x.checked === true] as const));
    return DEFAULT_CHECKLIST.map((i) => ({ ...i, checked: byId.get(i.id) ?? false }));
  } catch {
    return DEFAULT_CHECKLIST.map((i) => ({ ...i }));
  }
}

export function saveChecklist(items: ChecklistItem[]): void {
  if (!canUseStorage()) return;
  window.localStorage.setItem(PREP_KEY, JSON.stringify(items.map(({ id, checked }) => ({ id, checked }))));
}

export function progress(items: ChecklistItem[]): { done: number; total: number; percent: number } {
  const total = items.length;
  const done = items.filter((i) => i.checked).length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);
  return { done, total, percent };
}
