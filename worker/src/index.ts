export interface Env {
  RESEND_API_KEY: string;
  // Comma-separated list of allowed origins, e.g. "https://username.github.io"
  ALLOWED_ORIGIN: string;
  // Destination inbox for inquiry emails.
  CONTACT_TO: string;
  // Verified sender address/domain in Resend, e.g. "Ali AI <inquiries@yourdomain.com>"
  CONTACT_FROM: string;
}

type InquiryPayload = {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  reason?: string;
  message: string;
  budget?: string;
  contactMethod?: string;
};

const MAX_LEN = {
  name: 120,
  email: 200,
  phone: 40,
  company: 160,
  reason: 80,
  message: 4000,
  budget: 40,
  contactMethod: 20,
};

function corsHeaders(origin: string, allowedOrigin: string) {
  const allowed = allowedOrigin
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);
  const allowOrigin = allowed.includes(origin) ? origin : allowed[0] ?? "";
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    Vary: "Origin",
  };
}

function isNonEmptyString(value: unknown, max: number): value is string {
  return typeof value === "string" && value.trim().length > 0 && value.length <= max;
}

function escapeHtml(input: string) {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function validate(body: unknown): { ok: true; data: InquiryPayload } | { ok: false; error: string } {
  if (typeof body !== "object" || body === null) return { ok: false, error: "Invalid payload." };
  const b = body as Record<string, unknown>;

  if (!isNonEmptyString(b.name, MAX_LEN.name)) return { ok: false, error: "Name is required." };
  if (!isNonEmptyString(b.email, MAX_LEN.email) || !/^\S+@\S+\.\S+$/.test(b.email as string)) {
    return { ok: false, error: "A valid email is required." };
  }
  if (!isNonEmptyString(b.message, MAX_LEN.message)) return { ok: false, error: "Message is required." };

  const optionalOk = (key: keyof typeof MAX_LEN) =>
    b[key] === undefined || b[key] === "" || isNonEmptyString(b[key], MAX_LEN[key]);

  if (!optionalOk("phone")) return { ok: false, error: "Phone number is too long." };
  if (!optionalOk("company")) return { ok: false, error: "Company name is too long." };
  if (!optionalOk("reason")) return { ok: false, error: "Invalid reason." };
  if (!optionalOk("budget")) return { ok: false, error: "Invalid budget." };
  if (!optionalOk("contactMethod")) return { ok: false, error: "Invalid contact method." };

  return {
    ok: true,
    data: {
      name: (b.name as string).trim(),
      email: (b.email as string).trim(),
      phone: (b.phone as string | undefined)?.trim(),
      company: (b.company as string | undefined)?.trim(),
      reason: (b.reason as string | undefined)?.trim(),
      message: (b.message as string).trim(),
      budget: (b.budget as string | undefined)?.trim(),
      contactMethod: (b.contactMethod as string | undefined)?.trim(),
    },
  };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get("Origin") ?? "";
    const headers = corsHeaders(origin, env.ALLOWED_ORIGIN);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }

    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), {
        status: 405,
        headers: { ...headers, "Content-Type": "application/json" },
      });
    }

    let json: unknown;
    try {
      json = await request.json();
    } catch {
      return new Response(JSON.stringify({ error: "Invalid JSON." }), {
        status: 400,
        headers: { ...headers, "Content-Type": "application/json" },
      });
    }

    const result = validate(json);
    if (!result.ok) {
      return new Response(JSON.stringify({ error: result.error }), {
        status: 400,
        headers: { ...headers, "Content-Type": "application/json" },
      });
    }

    const d = result.data;
    const html = `
      <h2>New AI Consulting Inquiry</h2>
      <p><strong>Name:</strong> ${escapeHtml(d.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(d.email)}</p>
      ${d.phone ? `<p><strong>Phone:</strong> ${escapeHtml(d.phone)}</p>` : ""}
      ${d.company ? `<p><strong>Company:</strong> ${escapeHtml(d.company)}</p>` : ""}
      ${d.reason ? `<p><strong>Help needed with:</strong> ${escapeHtml(d.reason)}</p>` : ""}
      ${d.budget ? `<p><strong>Budget:</strong> ${escapeHtml(d.budget)}</p>` : ""}
      ${d.contactMethod ? `<p><strong>Preferred contact method:</strong> ${escapeHtml(d.contactMethod)}</p>` : ""}
      <p><strong>Message:</strong></p>
      <p>${escapeHtml(d.message).replace(/\n/g, "<br/>")}</p>
    `;

    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: env.CONTACT_FROM,
          to: [env.CONTACT_TO],
          reply_to: d.email,
          subject: `New Inquiry from ${d.name} — Ali AI`,
          html,
        }),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text();
        console.error("Resend error:", errText);
        return new Response(JSON.stringify({ error: "Failed to send email." }), {
          status: 502,
          headers: { ...headers, "Content-Type": "application/json" },
        });
      }

      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { ...headers, "Content-Type": "application/json" },
      });
    } catch (err) {
      console.error("Worker error:", err);
      return new Response(JSON.stringify({ error: "Unexpected server error." }), {
        status: 500,
        headers: { ...headers, "Content-Type": "application/json" },
      });
    }
  },
};
