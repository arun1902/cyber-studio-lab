import { cn } from "@/lib/utils";

export function LoadingSpinner({ className, label = "Loading" }: { className?: string; label?: string }) {
  return (
    <div className={cn("inline-flex items-center gap-3 text-mist", className)} role="status" aria-live="polite">
      <span
        className="h-5 w-5 rounded-full border-2 border-line border-t-blue motion-safe:animate-[spin_0.8s_linear_infinite]"
        aria-hidden="true"
      />
      <span className="font-mono text-xs uppercase tracking-[0.16em]">{label}</span>
    </div>
  );
}
