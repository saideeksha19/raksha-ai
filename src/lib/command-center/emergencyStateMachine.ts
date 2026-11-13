import {
  type EmergencyEvent,
  type EmergencyMode,
  type EmergencySituation,
  type EmergencyState,
  type TransitionResult,
  clampCountdown,
  createInitialEmergencyState,
} from "./types";

export { createInitialEmergencyState };

function invalid(state: EmergencyState, reason: string): TransitionResult {
  return { state, ok: false, reason };
}

function ok(state: EmergencyState): TransitionResult {
  return { state, ok: true };
}

export function transition(state: EmergencyState, event: EmergencyEvent): TransitionResult {
  switch (event.type) {
    case "SET_SITUATION": {
      // Situation can be selected in any non-terminal? allow in all phases; deterministic.
      return ok({ ...state, situation: event.situation });
    }
    case "SET_MODE": {
      // Mode changes are only safe when not mid-countdown/ready to avoid confusion.
      if (state.phase === "COUNTDOWN" || state.phase === "READY_TO_CONTACT") {
        return invalid(state, "Cannot change mode during an active emergency flow");
      }
      return ok({ ...state, mode: event.mode });
    }
    case "SET_COUNTDOWN_TOTAL": {
      if (state.phase === "COUNTDOWN") {
        return invalid(state, "Cannot change countdown while active");
      }
      const total = clampCountdown(event.seconds);
      return ok({ ...state, countdownTotal: total });
    }
    case "ACTIVATE": {
      // Prevent duplicate activation and rapid re-entry.
      if (state.phase === "COUNTDOWN") {
        return invalid(state, "Countdown already active");
      }
      if (state.phase === "READY_TO_CONTACT") {
        return invalid(state, "Emergency flow already ready; resolve or reset first");
      }
      // Allowed from IDLE, CANCELLED, RESOLVED (fresh activation).
      return ok({
        ...state,
        phase: "COUNTDOWN",
        secondsRemaining: state.countdownTotal,
        activatedAt: event.nowIso,
        readyAt: undefined,
        endedAt: undefined,
      });
    }
    case "TICK": {
      if (state.phase !== "COUNTDOWN") {
        return invalid(state, "Tick only valid during COUNTDOWN");
      }
      const next = state.secondsRemaining - 1;
      if (next > 0) {
        return ok({ ...state, secondsRemaining: next });
      }
      // Reaching 0 completes countdown deterministically.
      return ok({
        ...state,
        phase: "READY_TO_CONTACT",
        secondsRemaining: 0,
        readyAt: state.activatedAt ? new Date(new Date(state.activatedAt).getTime() + state.countdownTotal * 1000).toISOString() : undefined,
      });
    }
    case "CANCEL": {
      if (state.phase !== "COUNTDOWN") {
        return invalid(state, "Can only cancel during COUNTDOWN");
      }
      return ok({
        ...state,
        phase: "CANCELLED",
        secondsRemaining: 0,
        endedAt: event.nowIso,
      });
    }
    case "RESOLVE": {
      if (state.phase === "IDLE") {
        return invalid(state, "Nothing to resolve");
      }
      if (state.phase === "COUNTDOWN") {
        // Must cancel, not resolve, during countdown.
        return invalid(state, "Cancel the countdown before resolving");
      }
      return ok({
        ...state,
        phase: "RESOLVED",
        secondsRemaining: 0,
        endedAt: event.nowIso,
      });
    }
    case "RESET": {
      return ok(createInitialEmergencyState(state.mode, state.countdownTotal));
    }
    default: {
      // Exhaustiveness guard
      void (event satisfies never);
      return invalid(state, "Unknown event");
    }
  }
}

export function canActivate(state: EmergencyState): boolean {
  return state.phase === "IDLE" || state.phase === "CANCELLED" || state.phase === "RESOLVED";
}

export function canCancel(state: EmergencyState): boolean {
  return state.phase === "COUNTDOWN";
}

export function isActiveFlow(state: EmergencyState): boolean {
  return state.phase === "COUNTDOWN" || state.phase === "READY_TO_CONTACT";
}

export function assertValidSituation(s: string): s is EmergencySituation {
  return ["medical", "personal_safety", "fire", "road_accident", "natural_disaster", "other"].includes(s);
}

export function assertValidMode(m: string): m is EmergencyMode {
  return m === "practice" || m === "real";
}
