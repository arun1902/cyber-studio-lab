import { RegistrationForm } from "@/components/contact/registration-form";
import { SocialIcon } from "@/components/ui/social-icon";
import { socialLinks } from "@/data/social-links";
import { pageMeta } from "@/lib/metadata";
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

export default function ContactPage() {
  return (
    <div className={`${formSans.variable} ${formDisplay.variable}`}>
      <section className="px-5 pb-14 pt-28 md:px-8 md:pb-20 md:pt-32">
        <div className="mx-auto grid max-w-[1100px] gap-8 lg:grid-cols-[1.35fr_0.75fr] lg:gap-10">
          <div style={{ fontFamily: "var(--font-form-sans), var(--font-source), sans-serif" }}>
            <RegistrationForm />
          </div>

          <aside className="rounded-3xl border border-line bg-ink-secondary/70 p-6 backdrop-blur-sm md:p-7">
            <p className="text-sm font-medium text-blue">Why register?</p>
            <h2
              className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-paper"
              style={{ fontFamily: "var(--font-form-display), var(--font-fraunces), sans-serif" }}
            >
              Start with a free trial conversation.
            </h2>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-mist">
              <li>• Share your background so we can recommend the right 12-week path.</li>
              <li>• Choose online, offline, or flexible learning.</li>
              <li>• No payment details are required for the free trial enquiry.</li>
              <li>• Submissions notify our team instantly in Slack so we can follow up quickly.</li>
            </ul>

            <div className="mt-8 border-t border-line pt-6">
              <p className="text-sm font-medium text-paper">Follow along</p>
              <ul className="mt-4 space-y-3">
                {socialLinks.map((link) => (
                  <li key={link.platform}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-mist transition-colors hover:text-blue"
                    >
                      <SocialIcon platform={link.platform} className="h-4 w-4" />
                      {link.label}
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
