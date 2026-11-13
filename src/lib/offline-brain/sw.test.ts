import { afterEach, describe, expect, it, vi } from "vitest";
import { registerOfflineServiceWorker } from "./sw";

describe("offline-brain service worker registration", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("handles service worker registration failure gracefully", async () => {
    const register = vi.fn(async () => { throw new Error("SW blocked"); });
    vi.stubGlobal("window", {});
    vi.stubGlobal("navigator", { serviceWorker: { register } });
    const result = await registerOfflineServiceWorker();
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toContain("SW blocked");
  });

  it("reports unsupported browsers", async () => {
    vi.stubGlobal("window", {});
    vi.stubGlobal("navigator", {});
    const result = await registerOfflineServiceWorker();
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error.toLowerCase()).toContain("not supported");
  });
});
