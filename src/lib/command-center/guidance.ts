import type { EmergencySituation } from "./types";

export interface GuidanceItem {
  title: string;
  steps: string[];
  seekHelpNow: string;
  warning?: string;
}

export const SITUATION_GUIDANCE: Record<EmergencySituation, GuidanceItem> = {
  medical: {
    title: "Medical emergency — immediate next steps",
    steps: [
      "Check for immediate danger to you and others before approaching.",
      "If the person is unresponsive or not breathing normally, seek emergency help immediately (e.g. 112 in India).",
      "If trained and it is safe, provide appropriate first aid (such as recovery position for an unconscious breathing person).",
      "Stay with the person, monitor breathing/responsiveness, and follow dispatcher instructions if you contact emergency services.",
      "Do not give food or drink to someone who is drowsy, confused, or may need urgent care unless a professional instructs you.",
    ],
    seekHelpNow:
      "Seek professional emergency medical assistance immediately for severe symptoms, chest pain, difficulty breathing, severe bleeding, unconsciousness, seizures, or sudden confusion.",
    warning:
      "This is general guidance, not a diagnosis or medical advice. Do not attempt procedures you are not trained to perform.",
  },
  personal_safety: {
    title: "Personal safety threat — immediate next steps",
    steps: [
      "Prioritize getting to a safe location if you can do so without increasing risk.",
      "If you are in immediate danger, contact local emergency services (e.g. 112 in India) as soon as it is safe.",
      "Move toward public, well-lit areas or trusted people if possible.",
      "Share your location with a trusted contact only if it is safe and you choose to do so.",
      "Preserve evidence and seek support from authorities or trusted services when safe.",
    ],
    seekHelpNow:
      "If there is immediate danger or violence, seek emergency help right away. Your safety comes first.",
  },
  fire: {
    title: "Fire — immediate next steps",
    steps: [
      "Get yourself and others out of danger; do not delay evacuation to collect belongings.",
      "If there is smoke, stay low and use the safest exit route available.",
      "Once safe, contact emergency services (e.g. 112/101 in India).",
      "Do not use elevators during a fire if building guidance advises against it.",
      "Do not re-enter a burning or smoke-filled area.",
    ],
    seekHelpNow:
      "Call emergency services immediately from a safe location. Treat burns and smoke inhalation as urgent medical concerns.",
    warning: "Do not attempt to fight a large or spreading fire unless trained and it is safe to do so.",
  },
  road_accident: {
    title: "Road accident — immediate next steps",
    steps: [
      "Ensure the scene is safe (traffic, fire, fuel leaks) before approaching if possible.",
      "Contact emergency services (e.g. 112/108 in India) and provide clear location details.",
      "Check for injuries and provide basic reassurance; avoid moving seriously injured people unless there is immediate danger (e.g. fire).",
      "If safe, warn oncoming traffic and stay visible.",
      "Exchange information and cooperate with responders when they arrive.",
    ],
    seekHelpNow:
      "Seek immediate professional help for injuries, unconsciousness, heavy bleeding, or suspected head/neck/spine injury.",
    warning: "Avoid moving casualties with suspected spinal injuries unless absolutely necessary for safety.",
  },
  natural_disaster: {
    title: "Natural disaster — immediate next steps",
    steps: [
      "Move to a safer location appropriate to the hazard (e.g. higher ground for floods, open area away from structures after earthquakes if advised locally).",
      "Follow official alerts and instructions from local authorities/emergency services.",
      "Check yourself and others for injuries and seek medical help for serious conditions.",
      "Avoid downed power lines, floodwater, unstable structures, and gas leaks.",
      "Use phone and battery resources thoughtfully; contact emergency services if you need urgent help.",
    ],
    seekHelpNow:
      "Contact emergency services if anyone is trapped, injured, or in immediate danger, and follow local authority guidance.",
  },
  other: {
    title: "Other emergency — immediate next steps",
    steps: [
      "Assess immediate danger and move to a safer place if possible.",
      "If anyone is in immediate danger or needs urgent help, contact local emergency services (e.g. 112 in India).",
      "Provide clear information: what happened, where you are, and who needs help.",
      "Follow instructions from trained responders or authorities.",
      "Reach out to a trusted contact for support if safe to do so.",
    ],
    seekHelpNow:
      "When in doubt about severity, seek professional emergency assistance promptly.",
  },
};

export function getGuidanceForSituation(situation: EmergencySituation): GuidanceItem {
  return SITUATION_GUIDANCE[situation];
}
