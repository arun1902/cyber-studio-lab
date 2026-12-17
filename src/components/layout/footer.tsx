import { Logo } from "@/components/ui/logo";
import { SocialIcon } from "@/components/ui/social-icon";
import { socialLinks } from "@/data/social-links";
import { footerCourseLinks, navLinks, site } from "@/lib/site";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink-secondary">
      <div className="mx-auto grid max-w-[1200px] gap-6 px-5 py-10 md:px-8 lg:grid-cols-[1.4fr_0.9fr_1fr_0.8fr]">
        <div>
          <Logo />
          <p className="mt-6 max-w-sm text-sm leading-7 text-mist">
            A next-generation technology education lab for students and beginners — 12-week programs, live instruction, and practical projects.
          </p>
          <p className="mt-6 max-w-sm font-display text-xl leading-snug tracking-[-0.03em] text-paper">{site.tagline}</p>
          <p className="mt-4 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-mist">
            <span className="text-paper">cyberstudio</span>
            <span className="text-blue">lab</span>
            <span className="text-mist">.com</span>
          </p>
        </div>
        <div>
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-blue">Explore</p>
          <ul className="mt-4 space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="link-underline text-sm text-paper/80 hover:text-blue">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-blue">Courses</p>
          <ul className="mt-4 space-y-2">
            {footerCourseLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="link-underline text-sm text-paper/80 hover:text-blue">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-blue">Follow</p>
          <ul className="mt-4 space-y-2">
            {socialLinks.map((link) => (
              <li key={link.platform}>
                <a href={link.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-paper/80 hover:text-blue">
                  <SocialIcon platform={link.platform} className="h-4 w-4" />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-5 py-5 text-xs text-mist md:flex-row md:items-center md:justify-between md:px-8">
          <p>
            © {site.year} {site.name}. Approx. program pricing {site.pricing} / {site.duration}.
          </p>
          <div className="flex gap-5">
            <Link href="/privacy-policy" className="hover:text-paper">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-paper">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
