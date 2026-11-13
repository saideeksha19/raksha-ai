export type ScenarioStep = { title: string; detail: string; safety: string };
export type Scenario = { id: string; name: string; summary: string; steps: ScenarioStep[] };

export const SCENARIOS: Scenario[] = [
  {
    id: "medical-collapse",
    name: "Medical emergency (collapse)",
    summary: "Simulation: assess scene safety, check response/breathing, and escalate to 112 when indicated.",
    steps: [
      { title: "Check danger", detail: "Ensure the area is safe for you and the person.", safety: "Do not enter unsafe areas." },
      { title: "Assess responsiveness and breathing", detail: "Gently check if the person responds and is breathing normally.", safety: "If not breathing normally/unresponsive, treat as emergency." },
      { title: "Escalate", detail: "Call 112 (or local emergency number) immediately and follow dispatcher guidance.", safety: "Simulation only: no real call is placed by this app." },
      { title: "Provide safe aid", detail: "If trained and safe, provide appropriate first aid (e.g. recovery position if breathing).", safety: "Do not provide care you are not trained to give." },
    ],
  },
  {
    id: "road-accident",
    name: "Road accident response",
    summary: "Simulation: prioritize scene safety, call emergency services, and avoid causing further harm.",
    steps: [
      { title: "Scene safety", detail: "Check traffic, fire, fuel leaks, and hazards before approaching.", safety: "Keep yourself safe; do not move casualties unnecessarily." },
      { title: "Call for help", detail: "Contact emergency services (112) and share location if known.", safety: "Simulation only: no auto-dispatch or real call." },
      { title: "Triage basics", detail: "Check response, breathing, and severe bleeding from a safe position.", safety: "Use firm pressure on severe bleeding if safe and possible." },
      { title: "Wait and monitor", detail: "Stay nearby if safe, reassure casualties, and follow dispatcher instructions.", safety: "Do not give food/drink to seriously injured people." },
    ],
  },
  {
    id: "fire-smoke",
    name: "Fire and smoke",
    summary: "Simulation: evacuate safely, avoid smoke inhalation, and contact emergency services.",
    steps: [
      { title: "Raise alarm and evacuate", detail: "Leave the area immediately using safe routes; stay low if there is smoke.", safety: "Do not use elevators in a fire." },
      { title: "Call emergency services", detail: "Once safe, call 112/fire services and report location/hazards.", safety: "Simulation only: no real call is placed by this app." },
      { title: "Do not re-enter", detail: "Stay clear until professionals declare it safe.", safety: "Never re-enter for belongings." },
      { title: "Assist safely", detail: "If someone has minor burns once safe, cool with running water and seek care as needed.", safety: "For severe burns or breathing difficulty, treat as emergency." },
    ],
  },
];
