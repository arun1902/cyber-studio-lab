import { cn } from "@/lib/utils";

export function FilterChip({
  active,
  children,
  className,
  tone: _tone,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean; tone?: string }) {
  return (
    <button
      type="button"
      className={cn(
        "rounded-full px-4 py-2 text-sm font-medium transition-all duration-300",
        active
          ? "bg-paper text-ink shadow-sm"
          : "bg-transparent text-mist hover:bg-black/5 hover:text-paper",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
