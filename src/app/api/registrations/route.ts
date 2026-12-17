import { sendRegistrationToSlack, validateRegistration } from "@/lib/registration";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const { data, fieldErrors } = validateRegistration(body);
  if (!data) {
    return NextResponse.json(
      { ok: false, error: "Please fix the highlighted fields.", fieldErrors },
      { status: 400 },
    );
  }

  const registeredAt = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(new Date());

  try {
    await sendRegistrationToSlack(data, registeredAt);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to notify Slack.";
    console.error("[registrations]", message);
    return NextResponse.json(
      {
        ok: false,
        error:
          message.includes("SLACK_WEBHOOK_URL")
            ? "Registration notifications are not configured yet. Please try again later."
            : "We could not deliver your registration notification. Please try again.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true, registeredAt });
}
