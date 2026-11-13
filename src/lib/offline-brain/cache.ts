import {
  OFFLINE_CACHE_PREFIX,
  OFFLINE_CACHE_VERSION,
  OFFLINE_PREP_META_KEY,
  OFFLINE_ROUTE_PATH,
  OFFLINE_STATIC_ASSETS,
  type OfflinePrepMeta,
} from "./constants";

export function getCacheVersion(): string {
  return OFFLINE_CACHE_VERSION;
}

export function isOwnedCacheName(name: string): boolean {
  return name.startsWith(OFFLINE_CACHE_PREFIX);
}

export function getPrecacheResourceList(): string[] {
  // Route shell + explicit offline protocol data asset; Next chunks are cached on-demand by SW when prepared online.
  const base = new Set<string>([OFFLINE_ROUTE_PATH, "/offline-brain/protocols.json", ...OFFLINE_STATIC_ASSETS]);
  return Array.from(base);
}

export function getRequiredResourceList(): string[] {
  // Minimum resources that must be present to consider offline content ready.
  return [OFFLINE_ROUTE_PATH, "/offline-brain/protocols.json"];
}

export function shouldCacheRequest(url: URL, method: string): boolean {
  if (method !== "GET") return false;
  if (url.origin !== "http://localhost" && url.origin !== "https://localhost") {
    // generic same-origin check is done by caller with actual origin; this helper expects caller to pass same-origin URLs
  }
  if (url.pathname.startsWith("/api/ai-intelligence")) return false;
  if (url.pathname.startsWith("/api/")) return false;
  if (url.search && url.search.length > 0 && url.pathname !== OFFLINE_ROUTE_PATH) return false;
  return true;
}

export async function verifyResourcesCached(cacheName: string, resources: string[]): Promise<{ ok: boolean; cached: string[]; missing: string[] }> {
  if (typeof caches === "undefined") {
    return { ok: false, cached: [], missing: [...resources] };
  }
  const cache = await caches.open(cacheName);
  const cached: string[] = [];
  const missing: string[] = [];
  for (const res of resources) {
    const match = await cache.match(res);
    if (match) cached.push(res);
    else missing.push(res);
  }
  return { ok: missing.length === 0, cached, missing };
}

export async function prepareOfflineContent(options?: { resources?: string[]; protocolCount?: number }): Promise<{ success: boolean; cached: string[]; failed: string[]; cacheVersion: string }> {
  const cacheVersion = getCacheVersion();
  const resources = options?.resources ?? getPrecacheResourceList();
  const cached: string[] = [];
  const failed: string[] = [];

  if (typeof caches === "undefined") {
    return { success: false, cached, failed: resources, cacheVersion };
  }

  try {
    const cache = await caches.open(cacheVersion);
    for (const url of resources) {
      try {
        const req = new Request(url, { cache: "reload" });
        const res = await fetch(req);
        if (!res || !res.ok) {
          failed.push(url);
          continue;
        }
        await cache.put(req, res.clone());
        cached.push(url);
      } catch {
        failed.push(url);
      }
    }
  } catch {
    return { success: false, cached, failed: resources.filter((r) => !cached.includes(r)), cacheVersion };
  }

  const required = await verifyResourcesCached(cacheVersion, getRequiredResourceList());
  const success = failed.length === 0 && required.ok;
  const meta: OfflinePrepMeta = {
    cacheVersion,
    lastSuccessfulPreparationAt: success ? new Date().toISOString() : readPrepMeta()?.lastSuccessfulPreparationAt ?? null,
    cachedResources: cached,
    allProtocolsCached: required.ok,
    protocolCount: options?.protocolCount ?? 14,
  };
  savePrepMeta(meta);

  return { success, cached, failed, cacheVersion };
}

export function readPrepMeta(): OfflinePrepMeta | null {
  if (typeof localStorage === "undefined") return null;
  try {
    const raw = localStorage.getItem(OFFLINE_PREP_META_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as OfflinePrepMeta;
  } catch {
    return null;
  }
}

export function savePrepMeta(meta: OfflinePrepMeta): void {
  if (typeof localStorage === "undefined") return;
  try {
    localStorage.setItem(OFFLINE_PREP_META_KEY, JSON.stringify(meta));
  } catch {
    // ignore storage errors
  }
}

export async function getOfflineReadiness(): Promise<{ ready: boolean; cacheVersion: string; cached: string[]; missing: string[]; allProtocolsCached: boolean }> {
  const cacheVersion = getCacheVersion();
  const required = await verifyResourcesCached(cacheVersion, getRequiredResourceList());
  return {
    ready: required.ok,
    cacheVersion,
    cached: required.cached,
    missing: required.missing,
    allProtocolsCached: required.cached.includes("/offline-brain/protocols.json"),
  };
}
