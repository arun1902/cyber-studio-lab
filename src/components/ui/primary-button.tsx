"use client";

import { Magnetic } from "@/components/ui/magnetic";
import { cn } from "@/lib/utils";
import Link from "next/link";

type Tone = "brand" | "inverse" | "solid";

type Common = {
  children: React.ReactNode;
  className?: string;
  magnetic?: boolean;
  tone?: Tone;
};

type AsButton = Common &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AsLink = Common & {
  href: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

export function PrimaryButton({
  children,
  className,
  magnetic = true,
  tone = "brand",
  ...props
}: AsButton | AsLink) {
  const classes = cn(
    "inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold tracking-[-0.01em] transition-[transform,box-shadow,opacity] duration-300 hover:opacity-95",
    tone === "brand" && "btn-glow text-on-accent",
    tone === "inverse" && "btn-inverse",
    tone === "solid" && "btn-solid",
    className,
  );
  const style = tone === "brand" ? ({ backgroundImage: "var(--gradient-cta)" } as const) : undefined;

  const content =
    "href" in props && props.href ? (
      <Link href={props.href} onClick={props.onClick} className={classes} style={style} data-cursor="Explore">
        {children}
      </Link>
    ) : (
      <button {...(props as AsButton)} className={classes} style={style} data-cursor="Explore">
        {children}
      </button>
    );

  if (!magnetic) return content;
  return <Magnetic className="inline-flex">{content}</Magnetic>;
}
