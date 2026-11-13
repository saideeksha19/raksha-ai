import type { OfflineConnectionState } from "./constants";

export async function probeConnectivity(timeoutMs = 2500): Promise<OfflineConnectionState> {
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    return "OFFLINE";
  }
  if (typeof fetch === "undefined") {
    return typeof navigator !== "undefined" && navigator.onLine ? "ONLINE" : "OFFLINE";
  }
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), timeoutMs);
  try {
    // Best-effort same-origin probe; success suggests connectivity but is not a guarantee of full internet access.
    const res = await fetch("/offline-brain/protocols.json", { method: "HEAD", cache: "no-store", signal: controller.signal });
    if (res.ok || res.status === 304) return "ONLINE";
    return "LIMITED_CONNECTION";
  } catch {
    // navigator.onLine can be true while requests fail (captive portal/limited/firewalled)
    if (typeof navigator !== "undefined" && navigator.onLine) return "LIMITED_CONNECTION";
    return "OFFLINE";
  } finally {
    clearTimeout(t);
  }
}
