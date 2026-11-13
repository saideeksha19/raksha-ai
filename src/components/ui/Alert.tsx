import { cn } from "@/lib/utils";

type Variant = "info" | "warning" | "danger" | "success";

const styles: Record<Variant, string> = {
  info: "border-sky-400/25 bg-sky-500/10 text-sky-100",
  warning: "border-amber-400/25 bg-amber-500/10 text-amber-100",
  danger: "border-emergency/40 bg-emergency/10 text-red-100",
  success: "border-emerald-400/25 bg-emerald-500/10 text-emerald-100",
};

export function Alert({
  title,
  children,
  variant = "info",
  className,
  role = "status",
}: {
  title?: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  role?: "status" | "alert";
}) {
  return (
    <div
      role={role}
      className={cn("rounded-lg border px-4 py-3 text-sm", styles[variant], className)}
    >
      {title ? <div className="font-semibold mb-1">{title}</div> : null}
      <div className="text-sm/6 opacity-95">{children}</div>
    </div>
  );
}
