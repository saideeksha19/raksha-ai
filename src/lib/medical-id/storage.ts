export type MedicalIdProfile = {
  fullName: string;
  dateOfBirth: string;
  bloodGroup: string;
  allergies: string;
  conditions: string;
  medications: string;
  emergencyContact: string;
  notes: string;
  updatedAt: string;
};

export const MEDICAL_ID_KEY = "raksha:medical-id:v1";

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function defaultMedicalId(): MedicalIdProfile {
  return { fullName: "", dateOfBirth: "", bloodGroup: "", allergies: "", conditions: "", medications: "", emergencyContact: "", notes: "", updatedAt: "" };
}

export function loadMedicalId(): MedicalIdProfile {
  if (!canUseStorage()) return defaultMedicalId();
  try {
    const raw = window.localStorage.getItem(MEDICAL_ID_KEY);
    if (!raw) return defaultMedicalId();
    const p = JSON.parse(raw) as Partial<MedicalIdProfile>;
    return { ...defaultMedicalId(), ...p };
  } catch {
    return defaultMedicalId();
  }
}

export function saveMedicalId(profile: Omit<MedicalIdProfile, "updatedAt">): MedicalIdProfile {
  const next: MedicalIdProfile = { ...defaultMedicalId(), ...profile, updatedAt: new Date().toISOString() };
  if (canUseStorage()) window.localStorage.setItem(MEDICAL_ID_KEY, JSON.stringify(next));
  return next;
}

export function clearMedicalId(): void {
  if (canUseStorage()) window.localStorage.removeItem(MEDICAL_ID_KEY);
}

export function validateMedicalId(p: MedicalIdProfile): { ok: true } | { ok: false; error: string } {
  if (p.fullName.trim().length > 80) return { ok: false, error: "Name must be 80 characters or fewer." };
  if (p.notes.length > 600) return { ok: false, error: "Notes must be 600 characters or fewer." };
  return { ok: true };
}

export function formatMedicalIdForSharing(p: MedicalIdProfile): string {
  const lines = [
    "Raksha AI — Emergency Medical ID (user-prepared, local-only; not automatically transmitted)",
    `Name: ${p.fullName || "(not provided)"}`,
    `Date of birth: ${p.dateOfBirth || "(not provided)"}`,
    `Blood group: ${p.bloodGroup || "(not provided)"}`,
    `Allergies: ${p.allergies || "(not provided)"}`,
    `Medical conditions: ${p.conditions || "(not provided)"}`,
    `Medications: ${p.medications || "(not provided)"}`,
    `Emergency contact: ${p.emergencyContact || "(not provided)"}`,
    `Notes: ${p.notes || "(not provided)"}`,
    `Last updated: ${p.updatedAt || "(never)"}`,
    "Review before sharing. Share only with trusted responders if you choose.",
  ];
  return lines.join("\n");
}
