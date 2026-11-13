export const PROTOCOL_CATEGORIES = [
  "Bleeding & wounds",
  "Burns & temperature",
  "Breathing & airway",
  "Neurological & consciousness",
  "Injuries & musculoskeletal",
  "Poisoning & environment",
  "Trauma & incidents",
  "Cardiac & circulation",
] as const;

export type ProtocolCategory = (typeof PROTOCOL_CATEGORIES)[number];

export const SEVERITY_LEVELS = ["low", "moderate", "high", "critical"] as const;
export type SeverityLevel = (typeof SEVERITY_LEVELS)[number];

export interface SeverityInfo {
  level: SeverityLevel;
  label: string;
  limitations: string;
}

export interface SourceInfo {
  name: string;
  url: string;
  publisher?: string;
}

export interface FirstAidProtocol {
  id: string;
  version: string;
  title: string;
  category: ProtocolCategory;
  severity: SeverityInfo;
  summary: string;
  immediatePriorities: string[];
  steps: string[];
  actionsToAvoid: string[];
  warningSigns: string[];
  whenToSeekProfessionalHelp: string[];
  whenToCallEmergencyServices: string[];
  medicalSource: SourceInfo;
  lastReviewed: string; // ISO date (YYYY-MM-DD) of verification/review for this entry
  tags: string[];
  notes?: string[];
}

export interface ProtocolValidationIssue {
  path: string;
  message: string;
}
