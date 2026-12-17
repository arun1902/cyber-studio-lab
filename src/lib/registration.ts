import { isValidEmail, isValidPhone } from "@/lib/utils";

export type RegistrationPayload = {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  qualification: string;
  graduationYear: string;
  course: string;
  learningMode: string;
  experience: string;
  goal?: string;
  message?: string;
};

export type RegistrationResult =
  | { ok: true; registeredAt: string }
  | { ok: false; error: string; fieldErrors?: Partial<Record<keyof RegistrationPayload, string>> };

export function validateRegistration(input: unknown): {
  data?: RegistrationPayload;
  fieldErrors?: Partial<Record<keyof RegistrationPayload, string>>;
} {
  if (!input || typeof input !== "object") {
    return { fieldErrors: { fullName: "Invalid submission." } };
  }

  const body = input as Record<string, unknown>;
  const read = (key: string) => (typeof body[key] === "string" ? body[key].trim() : "");

  const data: RegistrationPayload = {
    fullName: read("fullName"),
    email: read("email"),
    phone: read("phone"),
    city: read("city"),
    qualification: read("qualification"),
    graduationYear: read("graduationYear"),
    course: read("course"),
    learningMode: read("learningMode"),
    experience: read("experience"),
    goal: read("goal") || undefined,
    message: read("message") || undefined,
  };

  const fieldErrors: Partial<Record<keyof RegistrationPayload, string>> = {};
  if (data.fullName.length < 2) fieldErrors.fullName = "Enter your full name.";
  if (!isValidEmail(data.email)) fieldErrors.email = "Enter a valid email address.";
  if (!isValidPhone(data.phone)) fieldErrors.phone = "Enter a valid WhatsApp / mobile number.";
  if (data.city.length < 2) fieldErrors.city = "Enter your current city.";
  if (!data.qualification) fieldErrors.qualification = "Select your highest qualification.";
  if (!data.graduationYear) fieldErrors.graduationYear = "Select your graduation year.";
  if (!data.course) fieldErrors.course = "Select a course.";
  if (!data.learningMode) fieldErrors.learningMode = "Select a learning mode.";
  if (!data.experience) fieldErrors.experience = "Select your experience level.";

  if (Object.keys(fieldErrors).length) return { fieldErrors };
  return { data };
}

export function buildSlackRegistrationBlocks(data: RegistrationPayload, registeredAt: string) {
  const fields = [
    { label: "Full name", value: data.fullName },
    { label: "Email", value: data.email },
    { label: "Phone", value: data.phone },
    { label: "City", value: data.city },
    { label: "Qualification", value: data.qualification },
    { label: "Graduation year", value: data.graduationYear },
    { label: "Selected course", value: data.course },
    { label: "Learning mode", value: data.learningMode },
    { label: "Experience level", value: data.experience },
    { label: "Registration date", value: registeredAt },
  ];

  if (data.goal) fields.push({ label: "Learning goal", value: data.goal });
  if (data.message) fields.push({ label: "Message", value: data.message });

  return {
    text: `New student lead: ${data.fullName} · ${data.course}`,
    blocks: [
      {
        type: "header",
        text: {
          type: "plain_text",
          text: "New student registration",
          emoji: true,
        },
      },
      {
        type: "section",
        text: {
          type: "mrkdwn",
          text: `*${data.fullName}* just submitted a *7-day free trial* enquiry for *${data.course}*.`,
        },
      },
      { type: "divider" },
      {
        type: "section",
        fields: fields.slice(0, 10).map((field) => ({
          type: "mrkdwn",
          text: `*${field.label}*\n${field.value}`,
        })),
      },
      ...(fields.length > 10
        ? [
            {
              type: "section",
              fields: fields.slice(10).map((field) => ({
                type: "mrkdwn",
                text: `*${field.label}*\n${field.value}`,
              })),
            },
          ]
        : []),
      {
        type: "context",
        elements: [
          {
            type: "mrkdwn",
            text: `CYBER STUDIO LAB · #student-leads · ${registeredAt}`,
          },
        ],
      },
    ],
  };
}

export async function sendRegistrationToSlack(data: RegistrationPayload, registeredAt: string) {
  const webhookUrl = process.env.SLACK_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    throw new Error("SLACK_WEBHOOK_URL is not configured.");
  }

  const payload = buildSlackRegistrationBlocks(data, registeredAt);
  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(`Slack webhook failed (${response.status})${detail ? `: ${detail}` : ""}`);
  }
}
