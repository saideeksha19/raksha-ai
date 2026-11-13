import { describe, expect, it } from "vitest";
import { createInitialEmergencyState, transition } from "./emergencyStateMachine";
import { getExternalActionPolicy, isPracticeMode } from "./safety";

const t0 = "2026-01-01T10:00:00.000Z";

function readyState(mode: "practice" | "real") {
  let s = createInitialEmergencyState(mode, 3);
  s = transition(s, { type: "ACTIVATE", nowIso: t0 }).state;
  s = transition(s, { type: "TICK" }).state;
  s = transition(s, { type: "TICK" }).state;
  s = transition(s, { type: "TICK" }).state;
  return s;
}

describe("practice-mode isolation and emergency action safety restrictions", () => {
  it("defaults to practice mode", () => {
    expect(createInitialEmergencyState().mode).toBe("practice");
    expect(isPracticeMode("practice")).toBe(true);
  });

  it("blocks external actions in practice mode even if confirmed and ready", () => {
    const s = readyState("practice");
    const p = getExternalActionPolicy(s, { userConfirmed: true });
    expect(p.allowed).toBe(false);
    expect(p.reason).toMatch(/practice/i);
  });

  it("blocks external actions in real mode without explicit confirmation", () => {
    const s = readyState("real");
    const p = getExternalActionPolicy(s, { userConfirmed: false });
    expect(p.allowed).toBe(false);
    expect(p.reason).toMatch(/confirmation/i);
  });

  it("blocks external actions before countdown completes", () => {
    const s = transition(createInitialEmergencyState("real", 5), { type: "ACTIVATE", nowIso: t0 }).state;
    const p = getExternalActionPolicy(s, { userConfirmed: true });
    expect(p.allowed).toBe(false);
    expect(p.reason).toMatch(/countdown/i);
  });

  it("allows user-confirmed external action only in real mode when READY_TO_CONTACT", () => {
    const s = readyState("real");
    const p = getExternalActionPolicy(s, { userConfirmed: true });
    expect(p.allowed).toBe(true);
  });

  it("does not allow external actions in IDLE/CANCELLED/RESOLVED even if real+confirmed", () => {
    const base = createInitialEmergencyState("real", 3);
    expect(getExternalActionPolicy(base, { userConfirmed: true }).allowed).toBe(false);
    const cancelled = transition(transition(base, { type: "ACTIVATE", nowIso: t0 }).state, {
      type: "CANCEL",
      nowIso: t0,
    }).state;
    expect(getExternalActionPolicy(cancelled, { userConfirmed: true }).allowed).toBe(false);
  });
});
