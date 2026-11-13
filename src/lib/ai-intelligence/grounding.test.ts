import { describe, expect, it } from "vitest";
import { groundProtocols } from "./grounding";

describe("ai-intelligence protocol grounding", () => {
  it("matches situations to relevant existing verified protocol IDs", () => {
    const choking = groundProtocols("An adult is choking and cannot breathe", "Breathing & airway");
    expect(choking.verifiedProtocolsAvailable).toBe(true);
    expect(choking.refs.some((r) => r.id === "choking")).toBe(true);
    expect(choking.refs.every((r) => r.medicalSourceUrl.startsWith("http"))).toBe(true);

    const burn = groundProtocols("Boiling water spilled causing a burn on arm", "Burns & temperature");
    expect(burn.refs.some((r) => r.id === "burns-and-scalds")).toBe(true);
  });

  it("returns no verified protocol match when situation cannot be confidently matched", () => {
    const none = groundProtocols("my pet goldfish looks sad today", "Other / not sure");
    expect(none.verifiedProtocolsAvailable).toBe(false);
    expect(none.protocols).toEqual([]);
    expect(none.refs).toEqual([]);
  });
});
