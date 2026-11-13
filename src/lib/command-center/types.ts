export type EmergencyPhase =
  | "IDLE"
  | "COUNTDOWN"
  | "CANCELLED"
  | "READY_TO_CONTACT"
  | "RESOLVED";

export type EmergencyMode = "practice" | "real";

export type EmergencySituation =
  | "medical"
  | "personal_safety"
  | "fire"
  | "road_accident"
  | "natural_disaster"
  | "other";

export interface EmergencyState {
  phase: EmergencyPhase;
  mode: EmergencyMode;
  situation: EmergencySituation;
  /** Total countdown seconds configured for this activation */
  countdownTotal: number;
  /** Seconds remaining while in COUNTDOWN; 0 otherwise unless completed */
  secondsRemaining: number;
  /** ISO timestamp when activation started (COUNTDOWN) */
  activatedAt?: string;
  /** ISO timestamp when countdown completed */
  readyAt?: string;
  /** ISO timestamp when cancelled/resolved */
  endedAt?: string;
}

export type EmergencyEvent =
  | { type: "ACTIVATE"; nowIso: string }
  | { type: "TICK" }
  | { type: "CANCEL"; nowIso: string }
  | { type: "RESOLVE"; nowIso: string }
  | { type: "RESET" }
  | { type: "SET_SITUATION"; situation: EmergencySituation }
  | { type: "SET_MODE"; mode: EmergencyMode }
  | { type: "SET_COUNTDOWN_TOTAL"; seconds: number };

export interface TransitionResult {
  state: EmergencyState;
  /** true if the event was accepted and caused a valid transition or valid no-op update */
  ok: boolean;
  /** reason when ok is false */
  reason?: string;
}

export const SITUATION_LABELS: Record<EmergencySituation, string> = {
  medical: "Medical emergency",
  personal_safety: "Personal safety",
  fire: "Fire",
  road_accident: "Road accident",
  natural_disaster: "Natural disaster",
  other: "Other",
};

export const DEFAULT_COUNTDOWN_SECONDS = 5;
export const MIN_COUNTDOWN_SECONDS = 3;
export const MAX_COUNTDOWN_SECONDS = 10;

export function createInitialEmergencyState(
  mode: EmergencyMode = "practice",
  countdownTotal: number = DEFAULT_COUNTDOWN_SECONDS
): EmergencyState {
  return {
    phase: "IDLE",
    mode,
    situation: "medical",
    countdownTotal: clampCountdown(countdownTotal),
    secondsRemaining: 0,
  };
}

export function clampCountdown(seconds: number): number {
  if (!Number.isFinite(seconds)) return DEFAULT_COUNTDOWN_SECONDS;
  const n = Math.round(seconds);
  return Math.min(MAX_COUNTDOWN_SECONDS, Math.max(MIN_COUNTDOWN_SECONDS, n));
}
