import { cn } from "@/lib/utils";

type Tone = "neutral" | "success" | "warning" | "danger" | "info";

const tones: Record<Tone, string> = {
  neutral: "bg-cream-100 text-ink-muted border-line-strong",
  success: "bg-sage-100 text-sage-800 border-sage-200",
  warning: "bg-coral-50 text-coral-700 border-coral-200",
  danger: "bg-red-50 text-red-700 border-red-200",
  info: "bg-sage-50 text-sage-700 border-sage-200",
};

export function StatusBadge({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
