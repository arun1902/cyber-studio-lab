"use client";

import { clearThankYouPayload, readThankYouPayload, type ThankYouPayload } from "@/lib/thank-you";
import { Check } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export function ThankYouView() {
  const [payload, setPayload] = useState<ThankYouPayload | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setPayload(readThankYouPayload());
    setReady(true);
  }, []);

  if (!ready) {
    return (
      <div className="rounded-3xl border border-[#ebe8f4] bg-white p-8 shadow-[0_18px_50px_rgba(28,27,45,0.08)] md:p-10">
        <div className="h-12 w-12 animate-pulse rounded-full bg-[#efeaf8]" />
        <div className="mt-5 h-9 w-2/3 animate-pulse rounded-lg bg-[#efeaf8]" />
        <div className="mt-4 h-16 w-full animate-pulse rounded-lg bg-[#f7f5fb]" />
      </div>
    );
  }

  if (!payload) {
    return (
      <div className="rounded-3xl border border-[#ebe8f4] bg-white p-8 shadow-[0_18px_50px_rgba(28,27,45,0.08)] md:p-10">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#8B5CF6]/10 text-[#8B5CF6]">
          <Check className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1
          className="mt-5 text-3xl font-semibold tracking-[-0.02em] text-[#17161c]"
          style={{ fontFamily: "var(--font-form-display), var(--font-source), sans-serif" }}
        >
          Thanks for your interest.
        </h1>
        <p className="mt-3 max-w-lg text-[0.95rem] leading-7 text-[#5c5a66]">
          Ready to start your free trial enquiry? Tell us about your background and we&apos;ll help you find the right
          path.
        </p>
        <Link
          href="/contact"
          className="mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-[#8B5CF6] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#7c3aed]"
        >
          Start free trial
        </Link>
      </div>
    );
  }

  return (
    <div
      className="rounded-3xl border border-[#ebe8f4] bg-white p-8 shadow-[0_18px_50px_rgba(28,27,45,0.08)] md:p-10"
      role="status"
    >
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#8B5CF6]/10 text-[#8B5CF6]">
        <Check className="h-6 w-6" aria-hidden="true" />
      </div>
      <h1
        className="mt-5 text-3xl font-semibold tracking-[-0.02em] text-[#17161c]"
        style={{ fontFamily: "var(--font-form-display), var(--font-source), sans-serif" }}
      >
        You&apos;re on the list, {payload.firstName}.
      </h1>
      <p className="mt-3 max-w-lg text-[0.95rem] leading-7 text-[#5c5a66]">
        Thanks for your interest in <span className="font-medium text-[#2a2a33]">{payload.course}</span>. Your free-trial
        enquiry was sent to our team{payload.registeredAt ? ` on ${payload.registeredAt}` : ""}. We&apos;ll follow up on
        WhatsApp or email soon.
      </p>
      <dl className="mt-6 grid gap-3 rounded-2xl bg-[#f7f5fb] p-4 text-sm text-[#3a3944] sm:grid-cols-2">
        <div>
          <dt className="text-[#8a8796]">Email</dt>
          <dd className="mt-0.5 font-medium break-all">{payload.email}</dd>
        </div>
        <div>
          <dt className="text-[#8a8796]">WhatsApp</dt>
          <dd className="mt-0.5 font-medium">{payload.phone}</dd>
        </div>
        <div>
          <dt className="text-[#8a8796]">Mode</dt>
          <dd className="mt-0.5 font-medium">{payload.learningMode}</dd>
        </div>
        <div>
          <dt className="text-[#8a8796]">City</dt>
          <dd className="mt-0.5 font-medium capitalize">{payload.city}</dd>
        </div>
      </dl>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/contact"
          onClick={() => clearThankYouPayload()}
          className="inline-flex h-11 items-center justify-center rounded-xl border border-[#e4e2ec] px-5 text-sm font-semibold text-[#2a2a33] transition-colors hover:border-[#8B5CF6]/40"
        >
          Submit another enquiry
        </Link>
        <Link
          href="/courses"
          className="inline-flex h-11 items-center justify-center rounded-xl bg-[#8B5CF6] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#7c3aed]"
        >
          Explore courses
        </Link>
      </div>
    </div>
  );
}
