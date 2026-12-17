import { cn } from "@/lib/utils";

export function FilterChip({
  active,
  children,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }) {
  return (
    <button
      type="button"
      className={cn(
        "rounded-lg border px-3 py-1.5 text-sm transition-colors",
        active
          ? "border-blue/45 bg-blue/10 text-paper"
          : "border-line bg-white/[0.03] text-mist hover:border-white/15 hover:text-paper",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
