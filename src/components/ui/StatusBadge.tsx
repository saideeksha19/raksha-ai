import { cn } from "@/lib/utils";

type Tone = "neutral" | "success" | "warning" | "danger" | "info";

const tones: Record<Tone, string> = {
  neutral: "bg-slate-500/15 text-slate-200 border-slate-400/20",
  success: "bg-emerald-500/15 text-emerald-200 border-emerald-400/20",
  warning: "bg-amber-500/15 text-amber-200 border-amber-400/20",
  danger: "bg-emergency/20 text-red-100 border-emergency/40",
  info: "bg-sky-500/15 text-sky-200 border-sky-400/20",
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
