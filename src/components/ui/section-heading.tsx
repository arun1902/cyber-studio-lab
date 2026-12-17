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
          className={cn("mb-3 text-sm font-medium text-purple", align === "center" && "mx-auto")}
        >
          {eyebrow}
        </p>
      )}
      <h2 className="mx-auto max-w-3xl font-sans text-[clamp(1.95rem,4vw,3rem)] font-bold leading-[1.1] tracking-[-0.035em] text-paper">
        {title}
      </h2>
      {description && (
        <p className={cn("mt-4 max-w-xl text-[1.05rem] leading-7 text-mist", align === "center" && "mx-auto")}>
          {description}
        </p>
      )}
    </div>
  );
}
