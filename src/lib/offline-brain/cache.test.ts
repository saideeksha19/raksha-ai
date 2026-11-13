import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  getCacheVersion,
  getPrecacheResourceList,
  getRequiredResourceList,
  isOwnedCacheName,
  prepareOfflineContent,
  readPrepMeta,
  savePrepMeta,
  shouldCacheRequest,
  verifyResourcesCached,
} from "./cache";
import { OFFLINE_CACHE_PREFIX, OFFLINE_CACHE_VERSION, OFFLINE_PREP_META_KEY, OFFLINE_ROUTE_PATH } from "./constants";

describe("offline-brain cache utilities", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("generates stable owned cache version and resource selection", () => {
    expect(getCacheVersion()).toBe(OFFLINE_CACHE_VERSION);
    expect(getCacheVersion().startsWith(OFFLINE_CACHE_PREFIX)).toBe(true);
    expect(isOwnedCacheName(OFFLINE_CACHE_VERSION)).toBe(true);
    expect(isOwnedCacheName("other-cache-v1")).toBe(false);
    const precache = getPrecacheResourceList();
    expect(precache).toContain(OFFLINE_ROUTE_PATH);
    expect(precache).toContain("/offline-brain/protocols.json");
    const required = getRequiredResourceList();
    expect(required).toContain(OFFLINE_ROUTE_PATH);
    expect(required).toContain("/offline-brain/protocols.json");
  });

  it("does not allow caching sensitive or Gemini/API requests", () => {
    const origin = "http://localhost";
    expect(shouldCacheRequest(new URL("/api/ai-intelligence", origin), "GET")).toBe(false);
    expect(shouldCacheRequest(new URL("/api/anything", origin), "GET")).toBe(false);
    expect(shouldCacheRequest(new URL("/offline-brain/protocols.json?userSecret=1", origin), "GET")).toBe(false);
    expect(shouldCacheRequest(new URL("/offline-brain", origin), "POST")).toBe(false);
    expect(shouldCacheRequest(new URL("/offline-brain/protocols.json", origin), "GET")).toBe(true);
  });

  it("verifies cached resources via Cache API", async () => {
    const match = vi.fn(async (req: string | Request) => {
      const url = typeof req === "string" ? req : req.url;
      return url.includes("protocols.json") ? ({ ok: true } as Response) : undefined;
    });
    const cacheObj = { match };
    vi.stubGlobal("caches", { open: vi.fn(async () => cacheObj) });
    const result = await verifyResourcesCached("v1", ["/offline-brain", "/offline-brain/protocols.json"]);
    expect(result.ok).toBe(false);
    expect(result.cached).toEqual(["/offline-brain/protocols.json"]);
    expect(result.missing).toEqual(["/offline-brain"]);
  });

  it("handles cache failure during preparation and does not claim success", async () => {
    const put = vi.fn();
    const match = vi.fn(async () => undefined);
    vi.stubGlobal("caches", { open: vi.fn(async () => ({ put, match })) });
    vi.stubGlobal("fetch", vi.fn(async () => { throw new Error("network down"); }));
    const result = await prepareOfflineContent({ resources: ["/offline-brain", "/offline-brain/protocols.json"], protocolCount: 14 });
    expect(result.success).toBe(false);
    expect(result.failed.length).toBeGreaterThan(0);
    expect(put).not.toHaveBeenCalled();
    const meta = readPrepMeta();
    expect(meta?.cacheVersion).toBe(OFFLINE_CACHE_VERSION);
    expect(meta?.lastSuccessfulPreparationAt).toBeNull();
  });

  it("persists and reads preparation metadata", () => {
    savePrepMeta({
      cacheVersion: OFFLINE_CACHE_VERSION,
      lastSuccessfulPreparationAt: "2026-01-01T00:00:00.000Z",
      cachedResources: ["/offline-brain/protocols.json"],
      allProtocolsCached: true,
      protocolCount: 14,
    });
    const meta = readPrepMeta();
    expect(meta?.allProtocolsCached).toBe(true);
    expect(localStorage.getItem(OFFLINE_PREP_META_KEY)).toContain(OFFLINE_CACHE_VERSION);
  });
});
