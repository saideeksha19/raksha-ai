import AppShell from "@/components/AppShell";
import { OfflineBrainClient } from "@/components/offline-brain/OfflineBrainClient";

export const metadata = {
  title: "Offline Emergency Brain | Raksha AI",
  description:
    "Offline-first emergency information with locally bundled verified first-aid protocols. Works without Gemini, internet, API requests, authentication, or a database once prepared.",
};

export default function OfflineBrainPage() {
  return (
    <AppShell>
      <OfflineBrainClient />
    </AppShell>
  );
}
