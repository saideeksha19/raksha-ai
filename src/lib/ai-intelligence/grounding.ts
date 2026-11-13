import { FIRST_AID_PROTOCOLS } from "@/lib/first-aid";
import type { FirstAidProtocol } from "@/lib/first-aid";
import type { ProtocolRef } from "./schemas";

export type GroundingResult = {
  protocols: FirstAidProtocol[];
  refs: ProtocolRef[];
  verifiedProtocolsAvailable: boolean;
};

const CATEGORY_MAP: Record<string, string[]> = {
  "Bleeding & wounds": ["Bleeding & wounds"],
  "Burns & temperature": ["Burns & temperature"],
  "Breathing & airway": ["Breathing & airway"],
  "Neurological & consciousness": ["Neurological & consciousness"],
  "Injuries & musculoskeletal": ["Injuries & musculoskeletal"],
  "Poisoning & environment": ["Poisoning & environment"],
  "Trauma & incidents": ["Trauma & incidents"],
  "Cardiac & circulation": ["Cardiac & circulation"],
};

function toRef(p: FirstAidProtocol): ProtocolRef {
  return {
    id: p.id,
    title: p.title,
    medicalSourceName: p.medicalSource.name,
    medicalSourceUrl: p.medicalSource.url,
    lastReviewed: p.lastReviewed,
  };
}

function scoreProtocol(p: FirstAidProtocol, text: string): number {
  const hay = [
    p.title,
    p.category,
    p.summary,
    ...p.tags,
    ...p.immediatePriorities,
    ...p.warningSigns,
  ]
    .join(" ")
    .toLowerCase();
  const words = Array.from(new Set(text.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length >= 3)));
  let score = 0;
  for (const w of words) {
    if (hay.includes(w)) score += 1;
    if (p.title.toLowerCase().includes(w)) score += 2;
    if (p.tags.some((t) => t.toLowerCase().includes(w))) score += 2;
  }
  const boosts: [RegExp, string][] = [
    [/\b(bleed|bleeding|blood|wound|hemorrhage)\b/i, "severe-bleeding"],
    [/\b(cut|graze|scrape|minor wound)\b/i, "minor-cuts-and-wounds"],
    [/\b(burn|scald|scalded|hot water|boiling)\b/i, "burns-and-scalds"],
    [/\b(chok|choking|airway|can't breathe|cannot breathe|unable to breathe|swallowed object)\b/i, "choking"],
    [/\b(unconscious|unresponsive|faint.*not|passed out|not waking)\b/i, "unconsciousness"],
    [/\b(seizure|fit|convulsion|epilep)\b/i, "seizures"],
    [/\b(fracture|broken bone|bone|deform)\b/i, "suspected-fractures"],
    [/\b(sprain|strain|twist|ankle|swollen joint)\b/i, "sprains"],
    [/\b(faint|fainting|syncope|dizzy|lightheaded)\b/i, "fainting"],
    [/\b(heat|heatstroke|heat exhaustion|overheat|hot weather)\b/i, "heat-related-illness"],
    [/\b(electric|electrical|shock|electrocut|live wire|power line)\b/i, "electric-shock"],
    [/\b(poison|poisoning|overdose|toxic|swallowed|chemical|inhal)\b/i, "poisoning"],
    [/\b(road|accident|crash|collision|car|bike|traffic)\b/i, "road-accident-first-response"],
    [/\b(cardiac arrest|cpr|aed|not breathing|no pulse)\b/i, "cardiac-arrest-recognition-and-response"],
  ];
  for (const [re, id] of boosts) {
    if (re.test(text) && p.id === id) score += 10;
  }
  return score;
}

export function groundProtocols(situation: string, category?: string): GroundingResult {
  const cats = category ? CATEGORY_MAP[category] : undefined;
  const candidates = cats ? FIRST_AID_PROTOCOLS.filter((p) => cats.includes(p.category)) : [...FIRST_AID_PROTOCOLS];
  const scored = candidates
    .map((p) => ({ p, score: scoreProtocol(p, situation) }))
    .filter((x) => x.score >= 6)
    .sort((a, b) => b.score - a.score);

  const selected = scored.slice(0, 3).map((x) => x.p);
  const byId = new Map(selected.map((p) => [p.id, p]));
  const protocols = Array.from(byId.values());
  return {
    protocols,
    refs: protocols.map(toRef),
    verifiedProtocolsAvailable: protocols.length > 0,
  };
}

export function formatProtocolsForPrompt(protocols: FirstAidProtocol[]): string {
  if (protocols.length === 0) return "NO_VERIFIED_PROTOCOLS_MATCHED";
  return protocols
    .map((p) => {
      return [
        `PROTOCOL_ID: ${p.id}`,
        `TITLE: ${p.title}`,
        `CATEGORY: ${p.category}`,
        `SEVERITY: ${p.severity.label} (limitations: ${p.severity.limitations})`,
        `SOURCE: ${p.medicalSource.name} | ${p.medicalSource.url} | last reviewed ${p.lastReviewed}`,
        `IMMEDIATE_PRIORITIES: ${p.immediatePriorities.join(" | ")}`,
        `STEPS: ${p.steps.join(" | ")}`,
        `ACTIONS_TO_AVOID: ${p.actionsToAvoid.join(" | ")}`,
        `WARNING_SIGNS: ${p.warningSigns.join(" | ")}`,
        `WHEN_TO_SEEK_HELP: ${p.whenToSeekProfessionalHelp.join(" | ")}`,
        `WHEN_TO_CALL_112: ${p.whenToCallEmergencyServices.join(" | ")}`,
      ].join("\n");
    })
    .join("\n\n---\n\n");
}
