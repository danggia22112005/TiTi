import nodemailer from "nodemailer";
import type { BookingType } from "@/types";

export interface BookingEmailPayload {
  id: string;
  type: BookingType;
  fullName: string;
  email: string;
  phone: string | null;
  companyOrBrand: string | null;
  websiteOrSocialUrl: string | null;
  serviceTitle: string | null;
  budgetRange: string | null;
  preferredDate: string | null;
  timezone: string | null;
  message: string;
}

export type EmailProvider = "resend" | "smtp" | "none";

export interface SendBookingEmailsResult {
  provider: EmailProvider;
  userEmailSent: boolean;
  adminEmailSent: boolean;
  error?: string;
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function detectEmailProvider(): EmailProvider {
  if (process.env.RESEND_API_KEY && process.env.RESEND_API_KEY.trim().length > 0) {
    return "resend";
  }
  if (
    process.env.SMTP_HOST &&
    process.env.SMTP_USER &&
    process.env.SMTP_PASS &&
    process.env.SMTP_HOST.trim().length > 0 &&
    process.env.SMTP_USER.trim().length > 0 &&
    process.env.SMTP_PASS.trim().length > 0
  ) {
    return "smtp";
  }
  return "none";
}

function getFromAddress(): string {
  if (process.env.EMAIL_FROM && process.env.EMAIL_FROM.trim().length > 0) {
    return process.env.EMAIL_FROM.trim();
  }
  if (process.env.SMTP_USER && process.env.SMTP_USER.trim().length > 0) {
    return `TiTi Studio <${process.env.SMTP_USER.trim()}>`;
  }
  return "TiTi Studio <onboarding@resend.dev>";
}

function getAdminNotifyEmail(): string | null {
  const email =
    process.env.ADMIN_NOTIFY_EMAIL?.trim() ||
    process.env.SMTP_USER?.trim() ||
    process.env.ADMIN_SEED_EMAIL?.trim() ||
    null;
  return email && email.includes("@") ? email : null;
}

function formatDateReadable(iso: string | null): string {
  if (!iso) return "Sẽ thống nhất qua email";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "Sẽ thống nhất qua email";
  return new Intl.DateTimeFormat("vi-VN", {
    dateStyle: "full",
    timeStyle: "short",
  }).format(d);
}

export function buildUserConfirmationHtml(b: BookingEmailPayload): string {
  const isCall = b.type === "DISCOVERY_CALL";
  const title = isCall
    ? "Xác nhận đặt lịch Discovery Call — TiTi Studio"
    : "Xác nhận đã nhận tin nhắn liên hệ — TiTi Studio";

  return `
<!DOCTYPE html>
<html lang="vi">
<body style="margin:0;padding:0;background-color:#09090b;font-family:Arial,Helvetica,sans-serif;color:#fafafa;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#09090b;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#111114;border:1px solid #27272a;border-radius:16px;overflow:hidden;">
          <tr>
            <td style="padding:28px 32px;border-bottom:1px solid #27272a;">
              <div style="font-size:18px;font-weight:700;color:#ffffff;">
                TiTi<span style="color:#facc15;">Studio</span>
              </div>
              <p style="margin:6px 0 0;font-size:12px;color:#a1a1aa;letter-spacing:1px;text-transform:uppercase;">
                Content &amp; Growth Studio
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <h1 style="margin:0 0 12px;font-size:22px;line-height:1.3;color:#ffffff;">${title}</h1>
              <p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#d4d4d8;">
                Chào <strong>${escapeHtml(b.fullName)}</strong>,<br/>
                Cảm ơn bạn đã liên hệ với <strong>TiTi Studio</strong>. Chúng tôi đã nhận được yêu cầu của bạn và đội ngũ chiến lược sẽ phản hồi trong vòng <strong>24 giờ làm việc</strong>.
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#09090b;border:1px solid #27272a;border-radius:12px;padding:16px;font-size:13px;">
                <tr>
                  <td style="padding:6px 0;color:#a1a1aa;width:150px;">Mã yêu cầu:</td>
                  <td style="padding:6px 0;color:#facc15;font-family:monospace;font-weight:700;">${escapeHtml(b.id)}</td>
                </tr>
                <tr>
                  <td style="padding:6px 0;color:#a1a1aa;">Hình thức:</td>
                  <td style="padding:6px 0;color:#ffffff;">${isCall ? "Đặt lịch Discovery Call (1-1)" : "Liên hệ chung"}</td>
                </tr>
                ${
                  b.serviceTitle
                    ? `<tr>
                  <td style="padding:6px 0;color:#a1a1aa;">Dịch vụ quan tâm:</td>
                  <td style="padding:6px 0;color:#ffffff;">${escapeHtml(b.serviceTitle)}</td>
                </tr>`
                    : ""
                }
                ${
                  isCall
                    ? `<tr>
                  <td style="padding:6px 0;color:#a1a1aa;">Thời gian dự kiến:</td>
                  <td style="padding:6px 0;color:#ffffff;">${escapeHtml(formatDateReadable(b.preferredDate))}${b.timezone ? ` (${escapeHtml(b.timezone)})` : ""}</td>
                </tr>`
                    : ""
                }
                ${
                  b.budgetRange
                    ? `<tr>
                  <td style="padding:6px 0;color:#a1a1aa;">Ngân sách dự kiến:</td>
                  <td style="padding:6px 0;color:#ffffff;">${escapeHtml(b.budgetRange)}</td>
                </tr>`
                    : ""
                }
              </table>

              <div style="margin-top:20px;padding:16px;background-color:#18181b;border-radius:12px;border-left:3px solid #facc15;">
                <div style="font-size:12px;color:#a1a1aa;margin-bottom:6px;">Nội dung bạn đã gửi:</div>
                <div style="font-size:13px;line-height:1.6;color:#e4e4e7;white-space:pre-line;">${escapeHtml(b.message)}</div>
              </div>

              <p style="margin:24px 0 0;font-size:13px;line-height:1.6;color:#a1a1aa;">
                Nếu cần bổ sung thông tin, bạn có thể trả lời trực tiếp email này.<br/>
                Trân trọng,<br/>
                <strong style="color:#ffffff;">Đội ngũ TiTi Studio</strong>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}

export function buildAdminNotificationHtml(b: BookingEmailPayload): string {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const adminBookingsUrl = `${siteUrl.replace(/\/$/, "")}/admin/bookings`;

  return `
<!DOCTYPE html>
<html lang="vi">
<body style="margin:0;padding:0;background-color:#09090b;font-family:Arial,Helvetica,sans-serif;color:#fafafa;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#09090b;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#111114;border:1px solid #27272a;border-radius:16px;padding:28px 32px;">
          <tr>
            <td>
              <span style="display:inline-block;padding:4px 10px;border-radius:999px;background-color:#422006;color:#facc15;font-size:11px;font-weight:700;letter-spacing:1px;">
                NEW LEAD • ${escapeHtml(b.type)}
              </span>
              <h2 style="margin:14px 0 16px;font-size:20px;color:#ffffff;">
                Khách hàng mới: ${escapeHtml(b.fullName)}
              </h2>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:13px;line-height:1.6;">
                <tr><td style="color:#a1a1aa;width:150px;padding:4px 0;">Email:</td><td style="color:#ffffff;">${escapeHtml(b.email)}</td></tr>
                <tr><td style="color:#a1a1aa;padding:4px 0;">Điện thoại:</td><td style="color:#ffffff;">${escapeHtml(b.phone || "—")}</td></tr>
                <tr><td style="color:#a1a1aa;padding:4px 0;">Công ty/Brand:</td><td style="color:#ffffff;">${escapeHtml(b.companyOrBrand || "—")}</td></tr>
                <tr><td style="color:#a1a1aa;padding:4px 0;">Website/Social:</td><td style="color:#facc15;">${escapeHtml(b.websiteOrSocialUrl || "—")}</td></tr>
                <tr><td style="color:#a1a1aa;padding:4px 0;">Dịch vụ:</td><td style="color:#ffffff;">${escapeHtml(b.serviceTitle || "—")}</td></tr>
                <tr><td style="color:#a1a1aa;padding:4px 0;">Ngân sách:</td><td style="color:#ffffff;">${escapeHtml(b.budgetRange || "—")}</td></tr>
                <tr><td style="color:#a1a1aa;padding:4px 0;">Ngày hẹn:</td><td style="color:#ffffff;">${escapeHtml(formatDateReadable(b.preferredDate))}</td></tr>
              </table>

              <div style="margin-top:18px;padding:14px;background-color:#09090b;border:1px solid #27272a;border-radius:10px;font-size:13px;color:#e4e4e7;white-space:pre-line;">
                ${escapeHtml(b.message)}
              </div>

              <div style="margin-top:24px;">
                <a href="${escapeHtml(adminBookingsUrl)}" style="display:inline-block;padding:12px 22px;border-radius:999px;background-color:#facc15;color:#09090b;font-size:13px;font-weight:700;text-decoration:none;">
                  Mở Admin Leads Dashboard →
                </a>
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}

async function sendViaResend(params: {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return false;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: getFromAddress(),
      to: [params.to],
      subject: params.subject,
      html: params.html,
      ...(params.replyTo ? { reply_to: params.replyTo } : {}),
    }),
  });

  if (!res.ok) {
    const errBody = await res.text();
    throw new Error(`Resend API error (${res.status}): ${errBody}`);
  }
  return true;
}

async function sendViaSmtp(params: {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}): Promise<boolean> {
  const host = process.env.SMTP_HOST?.trim();
  const port = Number.parseInt(process.env.SMTP_PORT || "465", 10);
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === "true"
      : port === 465;
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();

  if (!host || !user || !pass) return false;

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: getFromAddress(),
    to: params.to,
    subject: params.subject,
    html: params.html,
    ...(params.replyTo ? { replyTo: params.replyTo } : {}),
  });

  return true;
}

async function dispatchEmail(
  provider: EmailProvider,
  params: { to: string; subject: string; html: string; replyTo?: string }
): Promise<boolean> {
  if (provider === "resend") {
    return sendViaResend(params);
  }
  if (provider === "smtp") {
    return sendViaSmtp(params);
  }
  return false;
}

export async function sendBookingEmails(
  booking: BookingEmailPayload
): Promise<SendBookingEmailsResult> {
  const provider = detectEmailProvider();

  if (provider === "none") {
    if (process.env.NODE_ENV !== "test") {
      console.info(
        `[EMAIL_SKIPPED] Chưa cấu hình RESEND_API_KEY hoặc SMTP_* trong .env. Booking #${booking.id} (${booking.email}) đã được lưu vào DB.`
      );
    }
    return { provider: "none", userEmailSent: false, adminEmailSent: false };
  }

  const adminEmail = getAdminNotifyEmail();
  const userSubject =
    booking.type === "DISCOVERY_CALL"
      ? `[TiTi Studio] Xác nhận đặt lịch Discovery Call (#${booking.id.slice(-6).toUpperCase()})`
      : `[TiTi Studio] Đã nhận yêu cầu liên hệ của bạn (#${booking.id.slice(-6).toUpperCase()})`;

  const adminSubject = `[New Lead] ${booking.fullName} (${booking.type === "DISCOVERY_CALL" ? "Discovery Call" : "Contact"})`;

  const tasks: [Promise<boolean>, Promise<boolean>] = [
    dispatchEmail(provider, {
      to: booking.email,
      subject: userSubject,
      html: buildUserConfirmationHtml(booking),
      ...(adminEmail ? { replyTo: adminEmail } : {}),
    }),
    adminEmail && adminEmail.toLowerCase() !== booking.email.toLowerCase()
      ? dispatchEmail(provider, {
          to: adminEmail,
          subject: adminSubject,
          html: buildAdminNotificationHtml(booking),
          replyTo: booking.email,
        })
      : Promise.resolve(false),
  ];

  const [userRes, adminRes] = await Promise.allSettled(tasks);

  const userEmailSent = userRes.status === "fulfilled" && userRes.value;
  const adminEmailSent = adminRes.status === "fulfilled" && adminRes.value;

  const errors: string[] = [];
  if (userRes.status === "rejected") {
    console.error("[EMAIL_USER_ERROR]", userRes.reason);
    errors.push(String(userRes.reason));
  }
  if (adminRes.status === "rejected") {
    console.error("[EMAIL_ADMIN_ERROR]", adminRes.reason);
    errors.push(String(adminRes.reason));
  }

  return {
    provider,
    userEmailSent,
    adminEmailSent,
    ...(errors.length > 0 ? { error: errors.join(" | ") } : {}),
  };
}
