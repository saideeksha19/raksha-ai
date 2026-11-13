import AppShell from "@/components/AppShell";
import { AiIntelligenceClient } from "@/components/ai-intelligence/AiIntelligenceClient";

export const metadata = {
  title: "Gemini Emergency Intelligence | Raksha AI",
  description:
    "AI-powered, safety-gated emergency guidance grounded in verified first-aid protocols. Not a substitute for emergency services.",
};

export default function AiIntelligencePage() {
  return (
    <AppShell>
      <AiIntelligenceClient />
    </AppShell>
  );
}
