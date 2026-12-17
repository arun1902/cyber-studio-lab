"use client";

import { saveThankYouPayload } from "@/lib/thank-you";
import { cn, isValidEmail, isValidPhone } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, LoaderCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useId, useRef, useState } from "react";

const qualifications = [
  "10th",
  "12th",
  "Diploma",
  "BCA",
  "BSc",
  "BTech",
  "BE",
  "MCA",
  "MSc",
  "MBA",
  "Other",
] as const;

const graduationYears = [
  "2020",
  "2021",
  "2022",
  "2023",
  "2024",
  "2025",
  "2026",
  "2027",
  "Currently studying",
  "Other",
] as const;

const courses = [
  "AI Development & Generative AI",
  "DevOps & Cloud Engineering",
  "Python Development",
  "Full Stack Web Development",
  "Cybersecurity Fundamentals",
] as const;

const learningModes = ["Online Training", "Offline Training", "Both / Flexible"] as const;

const experienceLevels = [
  "Complete Beginner",
  "Basic Programming Knowledge",
  "Intermediate",
  "Already Working in IT",
] as const;

const learningGoals = [
  "Get a job in IT.",
  "Build practical development skills.",
  "Work on real-world projects.",
  "Prepare for technical interviews.",
  "Learn AI and emerging technologies.",
  "Career transition into IT.",
] as const;

type FormValues = {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  qualification: string;
  graduationYear: string;
  course: string;
  learningMode: string;
  experience: string;
  goal: string;
  message: string;
};

type FieldErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  fullName: "",
  email: "",
  phone: "",
  city: "",
  qualification: "",
  graduationYear: "",
  course: "",
  learningMode: "",
  experience: "",
  goal: "",
  message: "",
};

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-[0.82rem] font-semibold tracking-[0.01em] text-paper/85">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-red-500" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const inputClass =
  "w-full rounded-2xl border border-[#e7e5ef] bg-[#f7f6fb] px-4 py-3.5 text-[0.95rem] text-paper outline-none transition-[border-color,box-shadow,background-color] placeholder:text-mist/65 hover:border-[#d7d3e4] focus:border-purple/45 focus:bg-white focus:shadow-[0_0_0_4px_rgba(103,61,230,0.12)] disabled:opacity-60";

export function RegistrationForm() {
  const router = useRouter();
  const formId = useId();
  const [step, setStep] = useState<1 | 2>(1);
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const firstErrorRef = useRef<HTMLElement | null>(null);

  function update<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  function validateStep1(): FieldErrors {
    const next: FieldErrors = {};
    if (values.fullName.trim().length < 2) next.fullName = "Enter your full name.";
    if (!isValidEmail(values.email)) next.email = "Enter a valid email address.";
    if (!isValidPhone(values.phone)) next.phone = "Enter a valid WhatsApp / mobile number.";
    if (values.city.trim().length < 2) next.city = "Enter your current city.";
    if (!values.qualification) next.qualification = "Select your highest qualification.";
    if (!values.graduationYear) next.graduationYear = "Select your graduation year.";
    return next;
  }

  function validateStep2(): FieldErrors {
    const next: FieldErrors = {};
    if (!values.course) next.course = "Select a course.";
    if (!values.learningMode) next.learningMode = "Select a learning mode.";
    if (!values.experience) next.experience = "Select your experience level.";
    if (!values.goal) next.goal = "Select your main learning goal.";
    return next;
  }

  useEffect(() => {
    if (!firstErrorRef.current) return;
    firstErrorRef.current.focus();
    firstErrorRef.current = null;
  }, [errors, step]);

  function focusFirstError(nextErrors: FieldErrors) {
    const order: (keyof FormValues)[] =
      step === 1
        ? ["fullName", "email", "phone", "city", "qualification", "graduationYear"]
        : ["course", "learningMode", "experience", "goal"];
    const first = order.find((key) => nextErrors[key]);
    if (!first) return;
    const el = document.getElementById(`${formId}-${first}`);
    if (el) firstErrorRef.current = el;
  }

  function goNext() {
    const nextErrors = validateStep1();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      focusFirstError(nextErrors);
      return;
    }
    setStep(2);
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (step === 1) {
      goNext();
      return;
    }

    const nextErrors = validateStep2();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      focusFirstError(nextErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch("/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = (await response.json().catch(() => null)) as
        | {
            ok?: boolean;
            error?: string;
            registeredAt?: string;
            fieldErrors?: FieldErrors;
          }
        | null;

      if (!response.ok || !result?.ok) {
        if (result?.fieldErrors) setErrors(result.fieldErrors);
        setSubmitError(result?.error || "Submission failed. Please try again.");
        setSubmitting(false);
        return;
      }

      const firstName = values.fullName.trim().split(/\s+/)[0] || "there";
      saveThankYouPayload({
        firstName,
        email: values.email,
        phone: values.phone,
        city: values.city,
        course: values.course,
        learningMode: values.learningMode,
        registeredAt: result.registeredAt || "",
      });
      router.push("/thank-you");
      return;
    } catch {
      setSubmitError("Network error. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="registration-form overflow-hidden rounded-[1.75rem] border border-white/80 bg-white shadow-[0_24px_70px_rgba(16,12,40,0.08)]"
    >
      <div className="relative overflow-hidden border-b border-line px-6 py-7 md:px-8 md:py-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(103,61,230,0.14)_0%,rgba(103,61,230,0.04)_42%,transparent_72%)]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-16 h-44 w-44 rounded-full bg-[rgba(103,61,230,0.12)] blur-2xl" />

        <div className="relative">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-purple px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.08em] text-white">
              7-day free trial
            </span>
            <span className="rounded-full border border-line bg-white/80 px-3 py-1 text-xs font-medium text-mist">
              No payment details required
            </span>
          </div>

          <p className="mt-5 text-[0.72rem] font-bold uppercase tracking-[0.18em] text-purple">Cyber Studio Lab</p>
          <h2
            className="mt-2 max-w-xl text-[clamp(1.7rem,3.2vw,2.35rem)] font-semibold leading-[1.12] tracking-[-0.035em] text-paper"
            style={{ fontFamily: "var(--font-form-display), var(--font-source), sans-serif" }}
          >
            Let&apos;s build your future in tech.
          </h2>
          <p className="mt-3 max-w-xl text-[0.95rem] leading-7 text-mist">
            Tell us a little about yourself. We&apos;ll help you find the right technology learning path.
          </p>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {[
              { n: 1, label: "Personal & education" },
              { n: 2, label: "Your tech journey" },
            ].map((item) => {
              const active = step === item.n;
              const done = step > item.n;
              return (
                <div
                  key={item.n}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl border px-3.5 py-3 transition-colors",
                    active || done
                      ? "border-purple/25 bg-white shadow-[0_10px_30px_rgba(103,61,230,0.08)]"
                      : "border-transparent bg-white/45",
                  )}
                >
                  <span
                    className={cn(
                      "grid h-8 w-8 place-items-center rounded-full text-xs font-bold",
                      active || done ? "bg-purple text-white" : "bg-[#ebe8f4] text-mist",
                    )}
                  >
                    {item.n}
                  </span>
                  <div>
                    <p className={cn("text-[0.68rem] font-semibold uppercase tracking-[0.12em]", active || done ? "text-purple" : "text-mist")}>
                      Step {item.n}
                    </p>
                    <p className={cn("text-sm font-semibold", active || done ? "text-paper" : "text-mist")}>{item.label}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#ebe8f4]">
            <motion.div
              className="h-full rounded-full bg-[image:var(--gradient-cta)]"
              initial={false}
              animate={{ width: step === 1 ? "50%" : "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>
      </div>

      <div className="px-6 py-7 md:px-8 md:py-8">
        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.28 }}
              className="grid gap-5 sm:grid-cols-2"
            >
              <div className="sm:col-span-2">
                <Field id={`${formId}-fullName`} label="Full name" error={errors.fullName}>
                  <input
                    id={`${formId}-fullName`}
                    className={cn(inputClass, errors.fullName && "border-red-400")}
                    value={values.fullName}
                    onChange={(e) => update("fullName", e.target.value)}
                    autoComplete="name"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? `${formId}-fullName-error` : undefined}
                  />
                </Field>
              </div>
              <Field id={`${formId}-email`} label="Email address" error={errors.email}>
                <input
                  id={`${formId}-email`}
                  type="email"
                  className={cn(inputClass, errors.email && "border-red-400")}
                  value={values.email}
                  onChange={(e) => update("email", e.target.value)}
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                />
              </Field>
              <Field id={`${formId}-phone`} label="WhatsApp / mobile number" error={errors.phone}>
                <input
                  id={`${formId}-phone`}
                  type="tel"
                  className={cn(inputClass, errors.phone && "border-red-400")}
                  value={values.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="+91 XXXXX XXXXX"
                  aria-invalid={Boolean(errors.phone)}
                />
              </Field>
              <Field id={`${formId}-city`} label="Current city" error={errors.city}>
                <input
                  id={`${formId}-city`}
                  className={cn(inputClass, errors.city && "border-red-400")}
                  value={values.city}
                  onChange={(e) => update("city", e.target.value)}
                  autoComplete="address-level2"
                  aria-invalid={Boolean(errors.city)}
                />
              </Field>
              <Field id={`${formId}-qualification`} label="Highest qualification" error={errors.qualification}>
                <select
                  id={`${formId}-qualification`}
                  className={cn(inputClass, errors.qualification && "border-red-400")}
                  value={values.qualification}
                  onChange={(e) => update("qualification", e.target.value)}
                  aria-invalid={Boolean(errors.qualification)}
                >
                  <option value="">Select qualification</option>
                  {qualifications.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </Field>
              <div className="sm:col-span-2">
                <Field id={`${formId}-graduationYear`} label="Graduation year" error={errors.graduationYear}>
                  <select
                    id={`${formId}-graduationYear`}
                    className={cn(inputClass, errors.graduationYear && "border-red-400")}
                    value={values.graduationYear}
                    onChange={(e) => update("graduationYear", e.target.value)}
                    aria-invalid={Boolean(errors.graduationYear)}
                  >
                    <option value="">Select year</option>
                    {graduationYears.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.28 }}
              className="grid gap-6"
            >
              <fieldset id={`${formId}-course`} tabIndex={-1} className="outline-none">
                <legend className="mb-3 text-[0.82rem] font-semibold tracking-[0.01em] text-paper/85">
                  Interested course
                </legend>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {courses.map((item) => {
                    const selected = values.course === item;
                    return (
                      <label
                        key={item}
                        className={cn(
                          "cursor-pointer rounded-2xl border px-4 py-3.5 text-sm font-medium transition-all",
                          selected
                            ? "border-purple/45 bg-[var(--pastel-lilac)] text-paper shadow-[0_10px_28px_rgba(103,61,230,0.1)]"
                            : "border-[#e7e5ef] bg-[#f7f6fb] text-mist hover:border-purple/30 hover:text-paper",
                          errors.course && !values.course && "border-red-400/50",
                        )}
                      >
                        <input
                          type="radio"
                          name="course"
                          className="sr-only"
                          checked={selected}
                          onChange={() => update("course", item)}
                        />
                        {item}
                      </label>
                    );
                  })}
                </div>
                {errors.course ? (
                  <p className="mt-1.5 text-sm text-red-500" role="alert">
                    {errors.course}
                  </p>
                ) : null}
              </fieldset>

              <fieldset id={`${formId}-learningMode`} tabIndex={-1} className="outline-none">
                <legend className="mb-3 text-[0.82rem] font-semibold tracking-[0.01em] text-paper/85">
                  Preferred learning mode
                </legend>
                <div className="grid gap-2.5 sm:grid-cols-3">
                  {learningModes.map((item) => (
                    <label
                      key={item}
                      className={cn(
                        "cursor-pointer rounded-2xl border px-3.5 py-3.5 text-center text-sm font-medium transition-all",
                        values.learningMode === item
                          ? "border-purple/45 bg-[var(--pastel-lilac)] text-paper shadow-[0_10px_28px_rgba(103,61,230,0.1)]"
                          : "border-[#e7e5ef] bg-[#f7f6fb] text-mist hover:border-purple/30 hover:text-paper",
                        errors.learningMode && !values.learningMode && "border-red-400/50",
                      )}
                    >
                      <input
                        type="radio"
                        name="learningMode"
                        className="sr-only"
                        checked={values.learningMode === item}
                        onChange={() => update("learningMode", item)}
                      />
                      {item}
                    </label>
                  ))}
                </div>
                {errors.learningMode ? (
                  <p className="mt-1.5 text-sm text-red-500" role="alert">
                    {errors.learningMode}
                  </p>
                ) : null}
              </fieldset>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field id={`${formId}-experience`} label="Current technical experience" error={errors.experience}>
                  <select
                    id={`${formId}-experience`}
                    className={cn(inputClass, errors.experience && "border-red-400")}
                    value={values.experience}
                    onChange={(e) => update("experience", e.target.value)}
                    aria-invalid={Boolean(errors.experience)}
                  >
                    <option value="">Select experience</option>
                    {experienceLevels.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field id={`${formId}-goal`} label="Main learning goal" error={errors.goal}>
                  <select
                    id={`${formId}-goal`}
                    className={cn(inputClass, errors.goal && "border-red-400")}
                    value={values.goal}
                    onChange={(e) => update("goal", e.target.value)}
                    aria-invalid={Boolean(errors.goal)}
                  >
                    <option value="">Select a goal</option>
                    {learningGoals.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <Field id={`${formId}-message`} label="Additional message (optional)">
                <textarea
                  id={`${formId}-message`}
                  className={cn(inputClass, "min-h-28 resize-y")}
                  value={values.message}
                  onChange={(e) => update("message", e.target.value)}
                  placeholder="Anything else we should know about your goals..."
                />
              </Field>
            </motion.div>
          )}
        </AnimatePresence>

        {submitError ? (
          <p className="mt-6 rounded-2xl border border-red-400/30 bg-red-50 px-4 py-3 text-sm text-red-600" role="alert">
            {submitError}
          </p>
        ) : null}

        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          {step === 2 ? (
            <button
              type="button"
              onClick={() => setStep(1)}
              disabled={submitting}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line bg-white px-5 text-sm font-semibold text-paper transition-colors hover:border-purple/40 hover:bg-[#f7f6fb] disabled:opacity-60"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Previous
            </button>
          ) : (
            <p className="text-sm text-mist">Takes about a minute · Step 1 of 2</p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn-glow inline-flex h-12 items-center justify-center gap-2 rounded-full px-8 text-sm font-semibold text-on-accent shadow-[0_14px_34px_rgba(103,61,230,0.28)] transition-[opacity,transform] hover:opacity-95 disabled:opacity-70"
            style={{ backgroundImage: "var(--gradient-cta)" }}
          >
            {submitting ? (
              <>
                <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
                Submitting…
              </>
            ) : step === 1 ? (
              <>
                Continue
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            ) : (
              <>
                Start free trial enquiry
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
