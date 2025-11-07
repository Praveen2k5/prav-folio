export type ContactPayload = {
  name: string;
  email: string;
  message: string;
};

export type SubmitResult =
  | { ok: true; method: "webhook"; message?: string }
  | { ok: true; method: "mailto"; mailtoUrl: string }
  | { ok: false; error: string };

/**
 * Submits contact data to a webhook if VITE_CONTACT_ENDPOINT is set.
 * Falls back to generating a mailto link when no endpoint is configured.
 */
export async function submitContact(payload: ContactPayload): Promise<SubmitResult> {
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

  // Prefer webhook submission when configured
  if (endpoint) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          // Common fields Formspree accepts; any keys are passed through
          name: payload.name,
          email: payload.email,
          message: payload.message,
          subject: `Portfolio contact from ${payload.name}`,
          source: "portfolio",
          timestamp: new Date().toISOString(),
        }),
      });
      const result = await parseFormspreeResponse(res);
      if (result.ok) {
        return { ok: true, method: "webhook", message: result.message || "Submitted" };
      }
      return { ok: false, error: result.error || `Request failed (${res.status})` };
    } catch (e: unknown) {
      return { ok: false, error: (e as Error)?.message || "Network error" };
    }
  }

  // Fallback: build a mailto URL consumers can navigate to
  const to = (import.meta.env.VITE_CONTACT_EMAIL as string | undefined) || "praveenguna2005@gmail.com";
  const subject = encodeURIComponent(`Portfolio contact from ${payload.name}`);
  const body = encodeURIComponent(
    `Name: ${payload.name}\nEmail: ${payload.email}\n\nMessage:\n${payload.message}`,
  );
  const mailtoUrl = `mailto:${to}?subject=${subject}&body=${body}`;
  return { ok: true, method: "mailto", mailtoUrl };
}

async function safeText(res: Response) {
  try {
    return await res.text();
  } catch {
    return "";
  }
}

async function parseFormspreeResponse(res: Response): Promise<{ ok: boolean; message?: string; error?: string }> {
  const contentType = res.headers.get("content-type") || "";
  let data: any = null;
  try {
    if (contentType.includes("application/json")) {
      data = await res.json();
    } else {
      const text = await res.text();
      // Try to parse as JSON, otherwise carry raw text
      try { data = JSON.parse(text); } catch { data = { message: text }; }
    }
  } catch {
    // ignore parse errors
  }

  if (res.ok) {
    // Formspree typically returns 200 with { ok: true }
    const msg = data?.message || (data?.ok ? "Submitted" : undefined) || res.statusText;
    return { ok: true, message: msg };
  }

  // Handle common Formspree error shapes (e.g., 422 validation)
  if (res.status === 422 && Array.isArray(data?.errors)) {
    const details = data.errors
      .map((e: any) => e?.message || e?.code || "Invalid input")
      .join(", ");
    return { ok: false, error: `Validation error: ${details}` };
  }

  if (res.status === 403) {
    return { ok: false, error: "Submission blocked (403). Check your Formspree form ID and domain settings." };
  }

  if (res.status === 429) {
    return { ok: false, error: "Too many requests. Please try again in a moment." };
  }

  const fallback = typeof data?.message === "string" ? data.message : await safeText(res);
  return { ok: false, error: fallback || res.statusText || "Unknown error" };
}
