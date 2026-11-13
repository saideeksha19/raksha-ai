import type { FirstAidProtocol, ProtocolCategory } from "./types";

export function normalizeQuery(q: string): string {
  return q.trim().toLowerCase();
}

export function matchesProtocol(protocol: FirstAidProtocol, query: string): boolean {
  const q = normalizeQuery(query);
  if (!q) return true;
  const haystacks = [
    protocol.title,
    protocol.summary,
    protocol.category,
    protocol.severity.label,
    ...protocol.tags,
    ...protocol.immediatePriorities,
    ...protocol.warningSigns,
  ]
    .join(" ")
    .toLowerCase();
  return haystacks.includes(q);
}

export function filterProtocols(
  protocols: readonly FirstAidProtocol[],
  opts: { query?: string; category?: ProtocolCategory | "all" }
): FirstAidProtocol[] {
  const { query = "", category = "all" } = opts;
  return protocols.filter((p) => {
    if (category !== "all" && p.category !== category) return false;
    return matchesProtocol(p, query);
  });
}

export function getProtocolById(
  protocols: readonly FirstAidProtocol[],
  id: string
): FirstAidProtocol | undefined {
  return protocols.find((p) => p.id === id);
}

export function getCommonEmergencies(
  protocols: readonly FirstAidProtocol[]
): FirstAidProtocol[] {
  const priority = [
    "cardiac-arrest-recognition-and-response",
    "severe-bleeding",
    "choking",
    "unconsciousness",
    "burns-and-scalds",
    "seizures",
  ];
  const byId = new Map(protocols.map((p) => [p.id, p]));
  return priority.map((id) => byId.get(id)).filter((p): p is FirstAidProtocol => Boolean(p));
}

export const RECENT_PROTOCOLS_KEY = "raksha:firstAid:recent";
export const RECENT_PROTOCOLS_LIMIT = 6;

export function readRecentProtocolIds(storage: Pick<Storage, "getItem"> | null | undefined): string[] {
  if (!storage) return [];
  try {
    const raw = storage.getItem(RECENT_PROTOCOLS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((x): x is string => typeof x === "string");
  } catch {
    return [];
  }
}

export function recordRecentProtocolId(
  storage: Pick<Storage, "getItem" | "setItem"> | null | undefined,
  id: string
): string[] {
  if (!storage) return [];
  const current = readRecentProtocolIds(storage).filter((x) => x !== id);
  const next = [id, ...current].slice(0, RECENT_PROTOCOLS_LIMIT);
  try {
    storage.setItem(RECENT_PROTOCOLS_KEY, JSON.stringify(next));
  } catch {
    // ignore quota/private mode errors
  }
  return next;
}
