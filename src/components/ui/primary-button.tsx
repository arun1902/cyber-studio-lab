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

export function PrimaryButton({ children, className, magnetic = true, ...props }: AsButton | AsLink) {
  const classes = cn(
    "btn-glow inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold tracking-[-0.01em] text-on-accent transition-[transform,box-shadow,opacity] duration-300 hover:opacity-95",
    className,
  );
  const style = { backgroundImage: "var(--gradient-cta)" } as const;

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
