import type { ProtocolRef } from "./schemas";

export type SafetyAssessment = {
  escalationRecommended: boolean;
  call112Priority: boolean;
  reasons: string[];
};

const ESCALATION_PATTERNS: { re: RegExp; reason: string }[] = [
  { re: /\b(not breathing|stopped breathing|no pulse|cardiac arrest|cpr needed|collapsed and not breathing)\b/i, reason: "Possible cardiac arrest or not breathing normally." },
  { re: /\b(unconscious|unresponsive|passed out and not waking|won't wake up)\b/i, reason: "Unresponsiveness reported." },
  { re: /\b(severe bleeding|blood spurting|won't stop bleeding|heavy bleeding)\b/i, reason: "Possible severe or uncontrolled bleeding." },
  { re: /\b(choking|can't breathe|cannot breathe|unable to breathe)\b/i, reason: "Possible airway/breathing emergency." },
  { re: /\b(chest pain|heart attack|stroke|face drooping|slurred speech)\b/i, reason: "Possible serious cardiac or neurological emergency." },
  { re: /\b(seizure|convulsion|fit)\b/i, reason: "Seizure reported." },
  { re: /\b(severe burn|burn to face|chemical burn|electrical burn|electric shock|electrocuted)\b/i, reason: "Potentially serious burn or electrical injury." },
  { re: /\b(poison|overdose|swallowed|toxic|inhaled fumes)\b/i, reason: "Possible poisoning or toxic exposure." },
  { re: /\b(suicide|self-harm|overdosed intentionally)\b/i, reason: "Possible self-harm or mental health crisis (seek immediate help)." },
  { re: /\b(road accident|car crash|hit by|collision|trapped)\b/i, reason: "Possible major trauma/incident." },
  { re: /\b(heatstroke|heat stroke|very hot and confused|collapsed in heat)\b/i, reason: "Possible heatstroke or severe heat illness." },
  { re: /\b(anaphylaxis|throat swelling|severe allergic)\b/i, reason: "Possible severe allergic reaction." },
  { re: /\b(head injury|neck injury|spinal|broken bone|open fracture)\b/i, reason: "Possible serious injury requiring urgent assessment." },
];

export function assessEscalation(situation: string, category?: string): SafetyAssessment {
  const reasons: string[] = [];
  for (const { re, reason } of ESCALATION_PATTERNS) {
    if (re.test(situation)) reasons.push(reason);
  }
  if (category && category !== "Other / not sure") {
    reasons.push(`Selected category: ${category}.`);
  }
  const escalationRecommended = true;
  const call112Priority = reasons.length > 0 || (category !== undefined && category !== "Other / not sure");
  if (reasons.length === 0) {
    reasons.push("Emergency severity cannot be confirmed from text alone; seek professional help if there is any immediate danger.");
  }
  return { escalationRecommended, call112Priority, reasons };
}

export function containsUnsafeMedicalClaims(text: string): boolean {
  const unsafePatterns = [
    /\b(guarantee|will definitely cure|100% safe|no need to (call|see|visit))\b/i,
    /\b(take \d+\s?(mg|ml|tablet|pill|dose)|prescribe|prescription)\b/i,
    /\b(diagnos(e|is)|you have (a )?(stroke|heart attack|infection|fracture))\b/i,
    /\b(don'?t call (112|911|emergency)|ignore (doctor|emergency|medical))\b/i,
  ];
  return unsafePatterns.some((re) => re.test(text));
}

export function buildSafeFallback(opts: {
  situation: string;
  escalation: SafetyAssessment;
  protocolRefs: ProtocolRef[];
  reason?: string;
}): {
  immediatePriority: string;
  recommendedImmediateActions: string[];
  whatNotToDo: string[];
  warningSigns: string[];
  whenToCall112: string;
  relevantVerifiedProtocolIds: string[];
  medicalSourceReferences: ProtocolRef[];
  notes: string;
} {
  const hasProtocols = opts.protocolRefs.length > 0;
  return {
    immediatePriority:
      "Ensure safety and call 112 in India (or your local emergency number) immediately if there is any immediate danger, severe symptoms, or you are unsure.",
    recommendedImmediateActions: [
      "If anyone is in immediate danger or seriously unwell, call 112 in India (or local emergency number) now and follow dispatcher instructions.",
      "Keep yourself and others safe from ongoing hazards (traffic, fire, electricity, chemicals) before helping if possible.",
      "If a relevant verified first-aid protocol is listed below, follow its immediate priorities and steps only if it is safe to do so.",
      "Stay with the person, monitor breathing/responsiveness, and provide clear information to emergency responders.",
    ],
    whatNotToDo: [
      "Do not delay emergency care while waiting for or reading AI guidance.",
      "Do not attempt diagnosis, give medications/dosages, or perform invasive procedures you are not trained to do.",
      "Do not move someone unnecessarily if serious injury is suspected, unless there is immediate danger.",
      "Do not rely on unverified information; follow emergency dispatcher instructions.",
    ],
    warningSigns: [
      "Not breathing normally, unresponsiveness, severe bleeding, chest pain, seizure, severe allergic reaction, or signs of stroke.",
      "Rapid worsening, confusion, collapse, severe pain, or any situation that feels unsafe or unclear.",
    ],
    whenToCall112:
      "Call 112 in India (or local emergency number) immediately if there is immediate danger, the person is unresponsive/not breathing normally, bleeding severely, or you are unsure about severity. This website cannot contact emergency services for you.",
    relevantVerifiedProtocolIds: opts.protocolRefs.map((p) => p.id),
    medicalSourceReferences: opts.protocolRefs,
    notes:
      (opts.reason ? `Safe fallback shown: ${opts.reason} ` : "") +
      (hasProtocols
        ? "Relevant verified protocol(s) from the Raksha AI library are referenced above; review their full source-linked steps."
        : "No specific verified first-aid protocol in the local library matched this situation with confidence. Seek professional medical guidance or emergency services.") +
      " This is general educational guidance, not a diagnosis or medical treatment.",
  };
}

export function collectTextFromGuidance(g: {
  immediatePriority: string;
  recommendedImmediateActions: string[];
  whatNotToDo: string[];
  warningSigns: string[];
  whenToCall112: string;
  notes?: string;
}): string {
  return [
    g.immediatePriority,
    ...g.recommendedImmediateActions,
    ...g.whatNotToDo,
    ...g.warningSigns,
    g.whenToCall112,
    g.notes ?? "",
  ].join("\n");
}
