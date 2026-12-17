import { ThankYouView } from "@/components/contact/thank-you-view";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta(
  "Thank You",
  "Your free-trial enquiry was received. CYBER STUDIO LAB will follow up on WhatsApp or email soon.",
  "/thank-you",
);

export default function ThankYouPage() {
  return (
    <div className="bg-[#f4f2f8]">
      <section className="px-5 pb-16 pt-28 md:px-8 md:pb-24 md:pt-32">
        <div className="mx-auto max-w-[640px]">
          <ThankYouView />
        </div>
      </section>
    </div>
  );
}
