export const OFFLINE_SW_PATH = "/raksha-offline-sw.js";
export const OFFLINE_SW_SCOPE = "/offline-brain";
export const OFFLINE_CACHE_VERSION = "raksha-offline-brain-v1";
export const OFFLINE_CACHE_PREFIX = "raksha-offline-brain-";
export const OFFLINE_PREP_META_KEY = "raksha:offlineBrain:prepMeta:v1";

export const OFFLINE_ROUTE_PATH = "/offline-brain";

export const OFFLINE_STATIC_ASSETS: string[] = [
  "/offline-brain",
];

export type OfflineConnectionState = "ONLINE" | "OFFLINE" | "LIMITED_CONNECTION";
export type OfflineContentState = "OFFLINE_CONTENT_READY" | "OFFLINE_CONTENT_NOT_YET_CACHED";

export interface OfflinePrepMeta {
  cacheVersion: string;
  lastSuccessfulPreparationAt: string | null;
  cachedResources: string[];
  allProtocolsCached: boolean;
  protocolCount: number;
}
