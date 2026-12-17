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
  "Full Stack Development (React + Next.js)",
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
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-[#2a2a33]">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-[#c43b5a]" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const inputClass =
  "w-full rounded-xl border border-[#e4e2ec] bg-white px-3.5 py-3 text-[0.95rem] text-[#1c1b22] outline-none transition-[border-color,box-shadow] placeholder:text-[#9a97a5] focus:border-[#8B5CF6] focus:shadow-[0_0_0_3px_rgba(139,92,246,0.15)] disabled:opacity-60";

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
      className="registration-form overflow-hidden rounded-3xl border border-[#ebe8f4] bg-white shadow-[0_18px_50px_rgba(28,27,45,0.08)]"
    >
      <div className="border-b border-[#efeaf8] bg-[linear-gradient(180deg,#fbfaff_0%,#ffffff_100%)] px-6 py-6 md:px-8 md:py-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#8B5CF6]/10 px-3 py-1 text-xs font-semibold text-[#7c3aed]">7-DAY FREE TRIAL</span>
          <span className="text-sm text-[#6f6c7a]">No payment details required.</span>
        </div>
        <p className="mt-4 text-sm font-semibold tracking-[0.04em] text-[#8B5CF6]">CYBER STUDIO LAB</p>
        <h1
          className="mt-2 text-[clamp(1.8rem,3.5vw,2.6rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-[#17161c]"
          style={{ fontFamily: "var(--font-form-display), var(--font-source), sans-serif" }}
        >
          Let&apos;s build your future in tech.
        </h1>
        <p className="mt-2 max-w-xl text-[0.95rem] leading-7 text-[#5c5a66]">
          Tell us a little about yourself. We&apos;ll help you find the right technology learning path.
        </p>

        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between text-sm text-[#6f6c7a]">
            <span>
              Step {step} of 2 — {step === 1 ? "Personal & education" : "Your tech journey"}
            </span>
            <span>{step === 1 ? "50%" : "100%"}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-[#efeaf8]">
            <motion.div
              className="h-full rounded-full bg-[#8B5CF6]"
              initial={false}
              animate={{ width: step === 1 ? "50%" : "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>
      </div>

      <div className="px-6 py-6 md:px-8 md:py-8">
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
                    className={cn(inputClass, errors.fullName && "border-[#c43b5a]")}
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
                  className={cn(inputClass, errors.email && "border-[#c43b5a]")}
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
                  className={cn(inputClass, errors.phone && "border-[#c43b5a]")}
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
                  className={cn(inputClass, errors.city && "border-[#c43b5a]")}
                  value={values.city}
                  onChange={(e) => update("city", e.target.value)}
                  autoComplete="address-level2"
                  aria-invalid={Boolean(errors.city)}
                />
              </Field>
              <Field id={`${formId}-qualification`} label="Highest qualification" error={errors.qualification}>
                <select
                  id={`${formId}-qualification`}
                  className={cn(inputClass, errors.qualification && "border-[#c43b5a]")}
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
                    className={cn(inputClass, errors.graduationYear && "border-[#c43b5a]")}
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
              className="grid gap-5"
            >
              <Field id={`${formId}-course`} label="Interested course" error={errors.course}>
                <select
                  id={`${formId}-course`}
                  className={cn(inputClass, errors.course && "border-[#c43b5a]")}
                  value={values.course}
                  onChange={(e) => update("course", e.target.value)}
                  aria-invalid={Boolean(errors.course)}
                >
                  <option value="">Select a course</option>
                  {courses.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </Field>

              <fieldset id={`${formId}-learningMode`} tabIndex={-1} className="outline-none">
                <legend className="mb-2 text-sm font-medium text-[#2a2a33]">Preferred learning mode</legend>
                <div className="grid gap-2 sm:grid-cols-3">
                  {learningModes.map((item) => (
                    <label
                      key={item}
                      className={cn(
                        "cursor-pointer rounded-xl border px-3 py-3 text-sm transition-colors",
                        values.learningMode === item
                          ? "border-[#8B5CF6] bg-[#8B5CF6]/10 text-[#5b21b6]"
                          : "border-[#e4e2ec] bg-white text-[#3a3944] hover:border-[#c4b5fd]",
                        errors.learningMode && !values.learningMode && "border-[#c43b5a]/50",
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
                  <p className="mt-1.5 text-sm text-[#c43b5a]" role="alert">
                    {errors.learningMode}
                  </p>
                ) : null}
              </fieldset>

              <Field id={`${formId}-experience`} label="Current technical experience" error={errors.experience}>
                <select
                  id={`${formId}-experience`}
                  className={cn(inputClass, errors.experience && "border-[#c43b5a]")}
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

              <Field id={`${formId}-goal`} label="What is your main learning goal?" error={errors.goal}>
                <select
                  id={`${formId}-goal`}
                  className={cn(inputClass, errors.goal && "border-[#c43b5a]")}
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

              <Field id={`${formId}-message`} label="Additional message (optional)">
                <textarea
                  id={`${formId}-message`}
                  className={cn(inputClass, "min-h-28 resize-y")}
                  value={values.message}
                  onChange={(e) => update("message", e.target.value)}
                  placeholder="Tell us about your learning goals..."
                />
              </Field>
            </motion.div>
          )}
        </AnimatePresence>

        {submitError ? (
          <p className="mt-6 rounded-xl border border-[#f3c4ce] bg-[#fff5f7] px-4 py-3 text-sm text-[#c43b5a]" role="alert">
            {submitError}
          </p>
        ) : null}

        <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          {step === 2 ? (
            <button
              type="button"
              onClick={() => setStep(1)}
              disabled={submitting}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#e4e2ec] px-5 text-sm font-semibold text-[#2a2a33] transition-colors hover:border-[#8B5CF6]/40 disabled:opacity-60"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Previous
            </button>
          ) : (
            <p className="text-sm text-[#8a8796]">Takes about a minute.</p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#8B5CF6] px-6 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(139,92,246,0.28)] transition-[opacity,transform] hover:opacity-95 disabled:opacity-70"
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
