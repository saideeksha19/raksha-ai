import { describe, expect, it } from "vitest";
import { transition, createInitialEmergencyState, canActivate, canCancel } from "./emergencyStateMachine";
import type { EmergencyState } from "./types";

const t0 = "2026-01-01T10:00:00.000Z";
const t5 = "2026-01-01T10:00:05.000Z";
const tEnd = "2026-01-01T10:00:10.000Z";

function activate(state: EmergencyState, now = t0) {
  return transition(state, { type: "ACTIVATE", nowIso: now });
}

function tickN(state: EmergencyState, n: number): EmergencyState {
  let s = state;
  for (let i = 0; i < n; i++) {
    const r = transition(s, { type: "TICK" });
    expect(r.ok).toBe(true);
    s = r.state;
  }
  return s;
}

describe("emergency state machine", () => {
  it("starts in IDLE with practice mode by default", () => {
    const s = createInitialEmergencyState();
    expect(s.phase).toBe("IDLE");
    expect(s.mode).toBe("practice");
    expect(s.countdownTotal).toBe(5);
    expect(s.secondsRemaining).toBe(0);
  });

  it("activates from IDLE to COUNTDOWN with configured seconds", () => {
    const s = createInitialEmergencyState("practice", 5);
    const r = activate(s);
    expect(r.ok).toBe(true);
    expect(r.state.phase).toBe("COUNTDOWN");
    expect(r.state.secondsRemaining).toBe(5);
    expect(r.state.activatedAt).toBe(t0);
  });

  it("prevents duplicate activation while COUNTDOWN is active", () => {
    const s = activate(createInitialEmergencyState()).state;
    const r = activate(s, t5);
    expect(r.ok).toBe(false);
    expect(r.reason).toMatch(/already active/i);
    expect(r.state.phase).toBe("COUNTDOWN");
    expect(r.state.secondsRemaining).toBe(5);
  });

  it("prevents duplicate activation when READY_TO_CONTACT", () => {
    const s = tickN(activate(createInitialEmergencyState()).state, 5);
    expect(s.phase).toBe("READY_TO_CONTACT");
    const r = activate(s, tEnd);
    expect(r.ok).toBe(false);
    expect(r.state.phase).toBe("READY_TO_CONTACT");
  });

  it("ticks down deterministically and completes countdown to READY_TO_CONTACT", () => {
    let s = activate(createInitialEmergencyState("practice", 5)).state;
    s = transition(s, { type: "TICK" }).state;
    expect(s.phase).toBe("COUNTDOWN");
    expect(s.secondsRemaining).toBe(4);
    s = tickN(s, 3);
    expect(s.secondsRemaining).toBe(1);
    const done = transition(s, { type: "TICK" });
    expect(done.ok).toBe(true);
    expect(done.state.phase).toBe("READY_TO_CONTACT");
    expect(done.state.secondsRemaining).toBe(0);
    expect(done.state.readyAt).toBeDefined();
  });

  it("completes countdown for custom total seconds", () => {
    const init = transition(createInitialEmergencyState(), { type: "SET_COUNTDOWN_TOTAL", seconds: 3 }).state;
    const s = tickN(activate(init).state, 3);
    expect(s.phase).toBe("READY_TO_CONTACT");
  });

  it("cancels during COUNTDOWN and records endedAt", () => {
    const s = activate(createInitialEmergencyState()).state;
    const r = transition(s, { type: "CANCEL", nowIso: tEnd });
    expect(r.ok).toBe(true);
    expect(r.state.phase).toBe("CANCELLED");
    expect(r.state.secondsRemaining).toBe(0);
    expect(r.state.endedAt).toBe(tEnd);
  });

  it("rejects cancel when not in COUNTDOWN", () => {
    const idle = createInitialEmergencyState();
    expect(transition(idle, { type: "CANCEL", nowIso: tEnd }).ok).toBe(false);
    const ready = tickN(activate(idle).state, 5);
    expect(transition(ready, { type: "CANCEL", nowIso: tEnd }).ok).toBe(false);
  });

  it("rejects tick outside COUNTDOWN (invalid transition)", () => {
    const idle = createInitialEmergencyState();
    const r = transition(idle, { type: "TICK" });
    expect(r.ok).toBe(false);
    expect(r.state.phase).toBe("IDLE");
  });

  it("rejects resolve from IDLE and from COUNTDOWN", () => {
    expect(transition(createInitialEmergencyState(), { type: "RESOLVE", nowIso: tEnd }).ok).toBe(false);
    const counting = activate(createInitialEmergencyState()).state;
    const r = transition(counting, { type: "RESOLVE", nowIso: tEnd });
    expect(r.ok).toBe(false);
    expect(r.reason).toMatch(/cancel/i);
  });

  it("allows resolve from READY_TO_CONTACT and CANCELLED", () => {
    const ready = tickN(activate(createInitialEmergencyState()).state, 5);
    const resolved = transition(ready, { type: "RESOLVE", nowIso: tEnd });
    expect(resolved.ok).toBe(true);
    expect(resolved.state.phase).toBe("RESOLVED");

    const cancelled = transition(activate(createInitialEmergencyState()).state, { type: "CANCEL", nowIso: tEnd }).state;
    const resolved2 = transition(cancelled, { type: "RESOLVE", nowIso: tEnd });
    expect(resolved2.ok).toBe(true);
    expect(resolved2.state.phase).toBe("RESOLVED");
  });

  it("can activate again after CANCELLED or RESOLVED", () => {
    const cancelled = transition(activate(createInitialEmergencyState()).state, { type: "CANCEL", nowIso: tEnd }).state;
    expect(activate(cancelled).ok).toBe(true);
    const resolved = transition(tickN(activate(createInitialEmergencyState()).state, 5), { type: "RESOLVE", nowIso: tEnd }).state;
    expect(activate(resolved).ok).toBe(true);
  });

  it("reset returns to IDLE preserving mode and countdown total", () => {
    let s = transition(createInitialEmergencyState("practice", 5), { type: "SET_MODE", mode: "real" }).state;
    s = transition(s, { type: "SET_COUNTDOWN_TOTAL", seconds: 7 }).state;
    s = activate(s).state;
    const r = transition(s, { type: "RESET" });
    expect(r.ok).toBe(true);
    expect(r.state.phase).toBe("IDLE");
    expect(r.state.mode).toBe("real");
    expect(r.state.countdownTotal).toBe(7);
  });

  it("blocks mode change during active flow and allows otherwise", () => {
    const counting = activate(createInitialEmergencyState()).state;
    expect(transition(counting, { type: "SET_MODE", mode: "real" }).ok).toBe(false);
    const ready = tickN(activate(createInitialEmergencyState()).state, 5);
    expect(transition(ready, { type: "SET_MODE", mode: "real" }).ok).toBe(false);
    const idle = createInitialEmergencyState();
    expect(transition(idle, { type: "SET_MODE", mode: "real" }).ok).toBe(true);
  });

  it("blocks countdown total change during COUNTDOWN", () => {
    const counting = activate(createInitialEmergencyState()).state;
    expect(transition(counting, { type: "SET_COUNTDOWN_TOTAL", seconds: 8 }).ok).toBe(false);
  });

  it("situation selection works in any phase (deterministic)", () => {
    const phases: EmergencyState[] = [
      createInitialEmergencyState(),
      activate(createInitialEmergencyState()).state,
      tickN(activate(createInitialEmergencyState()).state, 5),
      transition(activate(createInitialEmergencyState()).state, { type: "CANCEL", nowIso: tEnd }).state,
    ];
    for (const p of phases) {
      const r = transition(p, { type: "SET_SITUATION", situation: "fire" });
      expect(r.ok).toBe(true);
      expect(r.state.situation).toBe("fire");
    }
  });

  it("clamps countdown total to allowed range", () => {
    const a = transition(createInitialEmergencyState(), { type: "SET_COUNTDOWN_TOTAL", seconds: 1 }).state;
    expect(a.countdownTotal).toBe(3);
    const b = transition(createInitialEmergencyState(), { type: "SET_COUNTDOWN_TOTAL", seconds: 99 }).state;
    expect(b.countdownTotal).toBe(10);
  });

  it("helpers reflect activation/cancel availability", () => {
    const idle = createInitialEmergencyState();
    expect(canActivate(idle)).toBe(true);
    expect(canCancel(idle)).toBe(false);
    const counting = activate(idle).state;
    expect(canActivate(counting)).toBe(false);
    expect(canCancel(counting)).toBe(true);
  });
});
