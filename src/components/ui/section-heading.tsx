import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn(align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p
          className={cn(
            "mb-3 flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-blue",
            align === "center" && "justify-center",
          )}
        >
          <span className="h-px w-5 bg-blue/70" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2 className="max-w-3xl font-display text-[clamp(1.8rem,3.5vw,2.65rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-paper">
        {title}
      </h2>
      {description && (
        <p className={cn("mt-3 max-w-xl text-[0.95rem] leading-7 text-mist", align === "center" && "mx-auto")}>
          {description}
        </p>
      )}
    </div>
  );
}
