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
      <div className="premium-card bg-white p-8 md:p-10">
        <div className="h-12 w-12 animate-pulse rounded-full bg-ink-secondary" />
        <div className="mt-5 h-9 w-2/3 animate-pulse rounded-lg bg-ink-secondary" />
        <div className="mt-4 h-16 w-full animate-pulse rounded-lg bg-ink-secondary/70" />
      </div>
    );
  }

  if (!payload) {
    return (
      <div className="premium-card bg-white p-8 md:p-10">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--pastel-lilac)] text-purple">
          <Check className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="mt-5 font-display text-3xl font-semibold tracking-[-0.02em] text-paper">Thanks for your interest.</h1>
        <p className="mt-3 max-w-lg text-[0.95rem] leading-7 text-mist">
          Ready to start your free trial enquiry? Tell us about your background and we&apos;ll help you find the right
          path.
        </p>
        <Link
          href="/contact"
          className="btn-glow mt-6 inline-flex h-12 items-center justify-center rounded-full px-7 text-sm font-semibold text-on-accent"
          style={{ backgroundImage: "var(--gradient-cta)" }}
        >
          Start free trial
        </Link>
      </div>
    );
  }

  return (
    <div className="premium-card bg-white p-8 md:p-10" role="status">
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--pastel-mint)] text-lime">
        <Check className="h-6 w-6" aria-hidden="true" />
      </div>
      <h1 className="mt-5 font-display text-3xl font-semibold tracking-[-0.02em] text-paper">
        You&apos;re on the list, {payload.firstName}.
      </h1>
      <p className="mt-3 max-w-lg text-[0.95rem] leading-7 text-mist">
        Thanks for your interest in <span className="font-medium text-paper">{payload.course}</span>. Your free-trial
        enquiry was sent to our team{payload.registeredAt ? ` on ${payload.registeredAt}` : ""}. We&apos;ll follow up on
        WhatsApp or email soon.
      </p>
      <dl className="mt-6 grid gap-3 rounded-[1.25rem] bg-ink-secondary p-4 text-sm text-paper sm:grid-cols-2">
        <div>
          <dt className="text-mist">Email</dt>
          <dd className="mt-0.5 font-medium break-all">{payload.email}</dd>
        </div>
        <div>
          <dt className="text-mist">WhatsApp</dt>
          <dd className="mt-0.5 font-medium">{payload.phone}</dd>
        </div>
        <div>
          <dt className="text-mist">Mode</dt>
          <dd className="mt-0.5 font-medium">{payload.learningMode}</dd>
        </div>
        <div>
          <dt className="text-mist">City</dt>
          <dd className="mt-0.5 font-medium capitalize">{payload.city}</dd>
        </div>
      </dl>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/contact"
          onClick={() => clearThankYouPayload()}
          className="inline-flex h-12 items-center justify-center rounded-full border border-line px-6 text-sm font-semibold text-paper transition-colors hover:border-purple/40"
        >
          Submit another enquiry
        </Link>
        <Link
          href="/courses"
          className="btn-glow inline-flex h-12 items-center justify-center rounded-full px-7 text-sm font-semibold text-on-accent"
          style={{ backgroundImage: "var(--gradient-cta)" }}
        >
          Explore courses
        </Link>
      </div>
    </div>
  );
}
