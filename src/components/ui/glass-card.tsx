import { cn } from "@/lib/utils";

export function GlassCard({
  children,
  className,
  hover = false,
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div
      className={cn(
        "premium-card relative overflow-hidden p-6",
        !hover && "hover:transform-none hover:shadow-[0_12px_40px_rgba(16,12,40,0.06)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
