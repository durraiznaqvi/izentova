/**
 * Contact form submission adapter.
 *
 * No backend is configured yet. This function is intentionally isolated so a
 * real integration (email API, CRM webhook, serverless function, etc.) can be
 * dropped in later without touching the form component itself.
 */
export type ContactPayload = {
  name: string;
  email: string;
  company: string;
  phone?: string;
  interest: string;
  message: string;
};

export async function submitContactForm(
  payload: ContactPayload
): Promise<{ ok: true } | { ok: false; error: string }> {
  // Simulated network round-trip. Replace with a real fetch() to a
  // configured endpoint once one exists.
  await new Promise((resolve) => setTimeout(resolve, 900));

  if (!payload.email.includes("@")) {
    return { ok: false, error: "Submission failed. Please check your details and try again." };
  }

  return { ok: true };
}
