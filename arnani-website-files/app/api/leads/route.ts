import { NextResponse } from "next/server";

type LeadPayload = {
  fullName?: string;
  phone?: string;
  email?: string;
  interestType?: string;
  message?: string;
};

const interestTypes = new Set(["Residential", "Commercial", "Investment"]);
const leadRecipient = "info@arnani.in";

function clean(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function validate(payload: LeadPayload) {
  const fullName = clean(payload.fullName);
  const phone = clean(payload.phone);
  const email = clean(payload.email);
  const interestType = clean(payload.interestType);
  const message = clean(payload.message);
  const digits = phone.replace(/\D/g, "");

  const errors: Record<string, string> = {};

  if (fullName.length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  if (digits.length < 8 || digits.length > 15) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!interestTypes.has(interestType)) {
    errors.interestType = "Please choose an interest type.";
  }

  return {
    data: {
      fullName,
      phone,
      email,
      interestType,
      message
    },
    errors
  };
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatLeadText(lead: ReturnType<typeof buildLead>) {
  return [
    "New ARNANI website enquiry",
    "",
    `Full Name: ${lead.fullName}`,
    `Phone Number: ${lead.phone}`,
    `Email: ${lead.email}`,
    `Interest Type: ${lead.interestType}`,
    `Message: ${lead.message || "Not provided"}`,
    "",
    `Source: ${lead.source}`,
    `Submitted At: ${lead.submittedAt}`
  ].join("\n");
}

function formatLeadHtml(lead: ReturnType<typeof buildLead>) {
  const rows = [
    ["Full Name", lead.fullName],
    ["Phone Number", lead.phone],
    ["Email", lead.email],
    ["Interest Type", lead.interestType],
    ["Message", lead.message || "Not provided"],
    ["Source", lead.source],
    ["Submitted At", lead.submittedAt]
  ];

  return `
    <div style="font-family:Arial,sans-serif;color:#17130c;line-height:1.6">
      <h2 style="margin:0 0 16px;color:#b98524">New ARNANI website enquiry</h2>
      <table cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%;max-width:680px">
        ${rows
          .map(
            ([label, value]) => `
              <tr>
                <td style="border:1px solid #efe3cf;padding:10px 12px;font-weight:700;background:#fffdf8;width:180px">${escapeHtml(label)}</td>
                <td style="border:1px solid #efe3cf;padding:10px 12px">${escapeHtml(value)}</td>
              </tr>
            `
          )
          .join("")}
      </table>
    </div>
  `;
}

function buildLead(data: ReturnType<typeof validate>["data"]) {
  return {
    ...data,
    source: "ARNANI website",
    submittedAt: new Date().toISOString()
  };
}

async function sendLeadEmail(lead: ReturnType<typeof buildLead>) {
  if (!process.env.RESEND_API_KEY) {
    return { configured: false, ok: false, message: "Email delivery is not configured." };
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from: process.env.EMAIL_FROM || "ARNANI Website <noreply@arnani.in>",
      to: [leadRecipient],
      reply_to: lead.email,
      subject: `New ARNANI interest: ${lead.fullName}`,
      text: formatLeadText(lead),
      html: formatLeadHtml(lead)
    })
  });

  if (!response.ok) {
    const message = await response.text().catch(() => "Email delivery failed.");
    return { configured: true, ok: false, message };
  }

  return { configured: true, ok: true, message: "Email sent." };
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as LeadPayload;
    const { data, errors } = validate(payload);

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ ok: false, errors }, { status: 400 });
    }

    const lead = buildLead(data);
    const emailResult = await sendLeadEmail(lead);

    if (!emailResult.ok) {
      return NextResponse.json(
        {
          ok: false,
          message: emailResult.configured
            ? "Email notification could not be sent."
            : "Email delivery is not configured."
        },
        { status: 502 }
      );
    }

    if (process.env.LEADS_WEBHOOK_URL) {
      const response = await fetch(process.env.LEADS_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead)
      });

      if (!response.ok) {
        return NextResponse.json(
          { ok: false, message: "Lead submission service is unavailable." },
          { status: 502 }
        );
      }
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid lead submission." },
      { status: 400 }
    );
  }
}
