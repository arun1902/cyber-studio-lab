import { RegistrationForm } from "@/components/contact/registration-form";
import { SocialIcon } from "@/components/ui/social-icon";
import { socialLinks } from "@/data/social-links";
import { pageMeta } from "@/lib/metadata";
import { Clock3, MessageSquare, MonitorSmartphone, ShieldCheck } from "lucide-react";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";

const formSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-form-sans",
});

const formDisplay = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-form-display",
});

export const metadata = pageMeta(
  "Start Free Trial",
  "Register your interest for a CYBER STUDIO LAB 7-day free trial. Tell us about your background and preferred technology path.",
  "/contact",
);

const reasons = [
  {
    icon: MessageSquare,
    title: "Right-path recommendation",
    body: "Share your background so we can point you to the best 12-week program.",
  },
  {
    icon: MonitorSmartphone,
    title: "Flexible learning modes",
    body: "Choose online, offline, or a mix that fits your schedule.",
  },
  {
    icon: ShieldCheck,
    title: "No payment to enquire",
    body: "Start the free trial conversation without sharing payment details.",
  },
  {
    icon: Clock3,
    title: "Fast team follow-up",
    body: "Your submission notifies our team in Slack so we can reply quickly.",
  },
] as const;

export default function ContactPage() {
  return (
    <div className={`${formSans.variable} ${formDisplay.variable} relative overflow-hidden bg-[#f4f2f8]`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] bg-[radial-gradient(ellipse_at_top,rgba(103,61,230,0.16),transparent_58%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-40 h-72 w-72 rounded-full bg-[rgba(103,61,230,0.08)] blur-3xl"
      />

      <section className="relative px-5 pb-16 pt-28 md:px-8 md:pb-24 md:pt-32">
        <div className="mx-auto mb-8 max-w-[1100px] text-center md:mb-10 md:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-purple">Contact / Free trial</p>
          <h1
            className="mt-3 text-[clamp(1.85rem,3.6vw,2.85rem)] font-semibold tracking-[-0.04em] text-paper"
            style={{ fontFamily: "var(--font-form-display), var(--font-source), sans-serif" }}
          >
            Start your free trial enquiry.
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-[0.98rem] leading-7 text-mist md:mx-0">
            Two short steps. Tell us who you are and what you want to learn — we&apos;ll help you pick the right technology path.
          </p>
        </div>

        <div className="mx-auto grid max-w-[1100px] gap-6 lg:grid-cols-[1.4fr_0.7fr] lg:items-start lg:gap-7">
          <div style={{ fontFamily: "var(--font-form-sans), var(--font-source), sans-serif" }}>
            <RegistrationForm />
          </div>

          <aside className="overflow-hidden rounded-[1.75rem] border border-white/70 bg-white shadow-[0_20px_60px_rgba(16,12,40,0.07)]">
            <div className="border-b border-line bg-[linear-gradient(135deg,rgba(103,61,230,0.12),rgba(103,61,230,0.03)_55%,transparent)] px-6 py-6 md:px-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-purple">Why register?</p>
              <h2
                className="mt-2 text-[1.55rem] font-semibold leading-tight tracking-[-0.03em] text-paper"
                style={{ fontFamily: "var(--font-form-display), var(--font-source), sans-serif" }}
              >
                A free trial conversation, not a sales form.
              </h2>
            </div>

            <ul className="space-y-4 px-6 py-6 md:px-7">
              {reasons.map((reason) => (
                <li key={reason.title} className="flex gap-3">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[var(--pastel-lilac)] text-purple">
                    <reason.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-paper">{reason.title}</p>
                    <p className="mt-1 text-sm leading-6 text-mist">{reason.body}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-line px-6 py-6 md:px-7">
              <p className="text-sm font-semibold text-paper">Follow along</p>
              <p className="mt-1 text-sm text-mist">Build with us across socials.</p>
              <ul className="mt-4 grid gap-2">
                {socialLinks.map((link) => (
                  <li key={link.platform}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-line bg-[#faf9fc] px-3.5 py-3 transition-colors hover:border-purple/35 hover:bg-[var(--pastel-lilac)]"
                    >
                      <span className="inline-flex items-center gap-2.5 text-sm font-medium text-paper">
                        <SocialIcon platform={link.platform} className="h-4 w-4 text-mist transition-colors group-hover:text-purple" />
                        {link.label}
                      </span>
                      <span className="text-xs text-mist">{link.handle}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
