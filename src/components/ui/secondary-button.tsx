"use client";

import { Magnetic } from "@/components/ui/magnetic";
import { cn } from "@/lib/utils";
import Link from "next/link";

type Common = {
  children: React.ReactNode;
  className?: string;
  magnetic?: boolean;
};

type AsButton = Common &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AsLink = Common & {
  href: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

export function SecondaryButton({ children, className, magnetic = true, ...props }: AsButton | AsLink) {
  const classes = cn(
    "inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-line bg-white/5 px-5 text-sm font-semibold tracking-[-0.01em] text-paper backdrop-blur-sm transition-colors duration-300 hover:border-blue/50 hover:bg-white/10",
    className,
  );

  const content =
    "href" in props && props.href ? (
      <Link href={props.href} onClick={props.onClick} className={classes} data-cursor="Explore">
        {children}
      </Link>
    ) : (
      <button {...(props as AsButton)} className={classes} data-cursor="Explore">
        {children}
      </button>
    );

  if (!magnetic) return content;
  return <Magnetic className="inline-flex">{content}</Magnetic>;
}
