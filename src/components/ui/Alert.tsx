import { cn } from "@/lib/utils";

type Variant = "info" | "warning" | "danger" | "success";

const styles: Record<Variant, string> = {
  info: "border-sage-200 bg-sage-50 text-sage-900",
  warning: "border-coral-200 bg-coral-50 text-coral-700",
  danger: "border-red-200 bg-red-50 text-red-800",
  success: "border-sage-200 bg-sage-50 text-sage-800",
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
      className={cn("rounded-xl border px-4 py-3 text-sm", styles[variant], className)}
    >
      {title ? <div className="mb-1 font-semibold">{title}</div> : null}
      <div className="text-sm/6">{children}</div>
    </div>
  );
}
