import nodemailer from "nodemailer";
import dotenv from "dotenv";

let envLoaded = false;
function loadServerEnv() {
  if (!envLoaded) {
    dotenv.config();
    envLoaded = true;
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export interface ContactEmailPayload {
  formSource: string;
  name: string;
  email: string;
  phone: string;
  fields: Array<{ label: string; value: string }>;
  submittedFromIp: string;
}

export async function sendContactEmail(payload: ContactEmailPayload): Promise<void> {
  loadServerEnv();

  const host = process.env.ZOHO_SMTP_HOST || "smtp.zoho.com";
  const port = Number(process.env.ZOHO_SMTP_PORT || "465");
  const secure = (process.env.ZOHO_SMTP_SECURE || "true").toLowerCase() === "true";
  const user = process.env.ZOHO_SMTP_USER;
  const pass = process.env.ZOHO_SMTP_PASS;
  const toEmail = process.env.CONTACT_TO_EMAIL || "eva@stellrit.com";

  if (!user || !pass) {
    throw new Error("SMTP email credentials are not configured on the server.");
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user,
      pass,
    },
  });

  const cleanName = payload.name.replace(/[\r\n]/g, " ").trim();
  const cleanEmail = payload.email.replace(/[\r\n]/g, "").trim();
  const subject = `[Steam On Wheels] ${payload.formSource} from ${cleanName}`;

  const allRows = [
    { label: "Form Source", value: payload.formSource },
    { label: "Full Name", value: payload.name },
    { label: "Email Address", value: payload.email },
    { label: "Phone Number", value: payload.phone },
    ...payload.fields.filter((f) => f.value && f.value.trim().length > 0),
    { label: "Submitted At", value: new Date().toISOString() },
    { label: "Visitor IP", value: payload.submittedFromIp },
  ];

  const htmlRows = allRows
    .map(
      ({ label, value }) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;font-weight:700;color:#0f172a;width:190px;vertical-align:top;background:#f8fafc;">
            ${escapeHtml(label)}
          </td>
          <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;color:#334155;white-space:pre-wrap;">
            ${escapeHtml(value)}
          </td>
        </tr>`,
    )
    .join("");

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;background:#ffffff;">
      <div style="background:#0f172a;color:#ffffff;padding:20px 24px;">
        <h2 style="margin:0;font-size:18px;font-weight:800;color:#38bdf8;">Steam On Wheels, LLC — New Website Inquiry</h2>
        <p style="margin:6px 0 0;font-size:13px;color:#cbd5e1;">${escapeHtml(payload.formSource)}</p>
      </div>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <tbody>
          ${htmlRows}
        </tbody>
      </table>
      <div style="padding:14px 20px;background:#f8fafc;font-size:12px;color:#64748b;">
        Delivered securely via Zoho Mail SMTP with server-side bot protection enabled.
      </div>
    </div>
  `;

  const text = allRows.map(({ label, value }) => `${label}: ${value}`).join("\n");

  await transporter.sendMail({
    from: `"Steam On Wheels Website" <${user}>`,
    to: toEmail,
    replyTo: cleanEmail,
    subject,
    text,
    html,
  });
}
