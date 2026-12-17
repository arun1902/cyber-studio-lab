export const THANK_YOU_STORAGE_KEY = "csl-registration-thanks";

export type ThankYouPayload = {
  firstName: string;
  email: string;
  phone: string;
  city: string;
  course: string;
  learningMode: string;
  registeredAt: string;
};

export function saveThankYouPayload(payload: ThankYouPayload) {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(THANK_YOU_STORAGE_KEY, JSON.stringify(payload));
}

export function readThankYouPayload(): ThankYouPayload | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(THANK_YOU_STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as Partial<ThankYouPayload>;
    if (!data.firstName || !data.email || !data.course) return null;
    return {
      firstName: data.firstName,
      email: data.email,
      phone: data.phone || "",
      city: data.city || "",
      course: data.course,
      learningMode: data.learningMode || "",
      registeredAt: data.registeredAt || "",
    };
  } catch {
    return null;
  }
}

export function clearThankYouPayload() {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(THANK_YOU_STORAGE_KEY);
}
