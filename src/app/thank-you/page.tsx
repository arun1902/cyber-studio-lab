import { ThankYouView } from "@/components/contact/thank-you-view";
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
  "Thank You",
  "Your free-trial enquiry was received. CYBER STUDIO LAB will follow up on WhatsApp or email soon.",
  "/thank-you",
);

export default function ThankYouPage() {
  return (
    <div className={`${formSans.variable} ${formDisplay.variable} bg-[#f7f7f8]`}>
      <section className="px-5 pb-16 pt-28 md:px-8 md:pb-24 md:pt-32">
        <div
          className="mx-auto max-w-[640px]"
          style={{ fontFamily: "var(--font-form-sans), var(--font-source), sans-serif" }}
        >
          <ThankYouView />
        </div>
      </section>
    </div>
  );
}
