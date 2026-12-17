import { cn } from "@/lib/utils";

const tones = {
  purple: "border-purple/30 bg-purple/10 text-purple",
  blue: "border-blue/30 bg-blue/10 text-blue",
  lime: "border-lime/30 bg-lime/10 text-lime",
  mist: "border-line bg-ink-secondary text-mist",
} as const;

export function Badge({
  children,
  tone = "mist",
  className,
}: {
  children: React.ReactNode;
  tone?: keyof typeof tones;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-lg border px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.16em]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
