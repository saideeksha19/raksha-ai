import AppShell from "@/components/AppShell";
import EmergencyCommandCenter from "@/components/command-center/EmergencyCommandCenter";

export const metadata = {
  title: "Emergency Command Center | Raksha AI",
  description:
    "Human-controlled emergency workflow with practice mode, countdown cancellation, situation guidance, and user-initiated contact actions.",
};

export default function CommandCenterPage() {
  return (
    <AppShell>
      <EmergencyCommandCenter />
    </AppShell>
  );
}
