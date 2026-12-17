"use client";

import { Logo } from "@/components/ui/logo";
import { PrimaryButton } from "@/components/ui/primary-button";
import { SocialIcon } from "@/components/ui/social-icon";
import { socialLinks } from "@/data/social-links";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { navLinks } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const homeSectionIds = ["courses", "roadmap", "projects"] as const;

function linkParts(href: string) {
  const [path = "/", hash] = href.split("#");
  return { path: path || "/", hash: hash || "" };
}

function isNavActive(pathname: string, href: string, activeHash: string) {
  const { path, hash } = linkParts(href);

  if (path !== "/") {
    return pathname === path || pathname.startsWith(`${path}/`);
  }

  if (pathname !== "/") return false;

  if (!hash) return activeHash === "";
  return activeHash === hash;
}

export function Navbar() {
  const pathname = usePathname();
  const reduced = usePrefersReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const open = menuPath === pathname;
  const onHome = pathname === "/";
  const heroMode = onHome && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveHash("");
      return;
    }

    const updateActive = () => {
      const marker = 140;
      if (window.scrollY < 160) {
        setActiveHash("");
        return;
      }

      let current = "";
      for (const id of homeSectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= marker) {
          current = id;
        }
      }
      setActiveHash(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5 md:pt-4">
        <div
          className={cn(
            "pointer-events-auto mx-auto flex max-w-[1200px] items-center justify-between gap-3 rounded-2xl border px-3 py-2.5 transition-all duration-300 md:px-4",
            scrolled || open
              ? "border-line shadow-[var(--shadow)] backdrop-blur-xl"
              : "border-transparent bg-transparent",
            heroMode ? "text-white" : "text-paper",
          )}
          style={scrolled || open ? { background: "var(--nav-bg)" } : undefined}
        >
          <Logo compact invert={heroMode} />
          <nav className="hidden items-center xl:flex" aria-label="Primary">
            {navLinks.map((link) => {
              const active = isNavActive(pathname, link.href, activeHash);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative whitespace-nowrap rounded-lg px-2.5 py-2 text-[0.8rem] font-medium tracking-[-0.01em] transition-colors",
                    heroMode
                      ? active
                        ? "text-white"
                        : "text-white/70 hover:text-white"
                      : active
                        ? "text-paper"
                        : "text-paper/65 hover:text-paper",
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                  <span
                    className={cn(
                      "absolute inset-x-2 -bottom-0.5 h-px transition-opacity duration-300",
                      heroMode ? "bg-white" : "bg-purple",
                      active ? "opacity-100" : "opacity-0",
                    )}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-1 md:gap-2">
            <div className="hidden lg:block">
              <PrimaryButton
                href="/contact"
                magnetic={false}
                tone={heroMode ? "inverse" : "brand"}
                className="h-10 px-5 text-xs"
              >
                Start free trial
              </PrimaryButton>
            </div>
            <button
              type="button"
              className={cn(
                "grid h-10 w-10 place-items-center rounded-xl xl:hidden",
                heroMode && "text-white",
              )}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setMenuPath(open ? null : pathname)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 overflow-y-auto bg-ink xl:hidden"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <nav className="flex min-h-full flex-col justify-between gap-10 px-6 pb-10 pt-28" aria-label="Mobile">
              <ul>
                {navLinks.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={reduced ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.03 * index, duration: 0.3 }}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        "flex items-baseline justify-between border-b border-line py-3 font-sans text-3xl font-semibold tracking-[-0.04em]",
                        isNavActive(pathname, link.href, activeHash) && "text-purple",
                      )}
                      onClick={() => setMenuPath(null)}
                    >
                      {link.label}
                      <span className="font-mono text-xs tracking-[0.18em] text-mist">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="space-y-6">
                <PrimaryButton href="/contact" className="w-full" magnetic={false}>
                  Start free trial
                </PrimaryButton>
                <div className="flex items-center gap-4">
                  {socialLinks.map((link) => (
                    <a
                      key={link.platform}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={link.label}
                      className="text-mist hover:text-purple"
                    >
                      <SocialIcon platform={link.platform} />
                    </a>
                  ))}
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
