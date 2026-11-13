import { OFFLINE_SW_PATH, OFFLINE_SW_SCOPE } from "./constants";

export type SwRegistrationResult =
  | { ok: true; registration: ServiceWorkerRegistration }
  | { ok: false; error: string };

export async function registerOfflineServiceWorker(): Promise<SwRegistrationResult> {
  if (typeof window === "undefined" || !("serviceWorker" in navigator)) {
    return { ok: false, error: "Service workers are not supported in this browser." };
  }
  try {
    const registration = await navigator.serviceWorker.register(OFFLINE_SW_PATH, { scope: OFFLINE_SW_SCOPE });
    return { ok: true, registration };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Service worker registration failed." };
  }
}

export async function getOfflineServiceWorkerRegistration(): Promise<ServiceWorkerRegistration | null> {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return null;
  try {
    const reg = await navigator.serviceWorker.getRegistration(OFFLINE_SW_SCOPE);
    return reg ?? null;
  } catch {
    return null;
  }
}
