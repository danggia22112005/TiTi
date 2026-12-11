import { afterEach, describe, expect, it, vi } from "vitest";
import {
  buildAdminNotificationHtml,
  buildUserConfirmationHtml,
  detectEmailProvider,
  escapeHtml,
  sendBookingEmails,
  type BookingEmailPayload,
} from "@/lib/email";

const SAMPLE_PAYLOAD: BookingEmailPayload = {
  id: "clxtest123456",
  type: "DISCOVERY_CALL",
  fullName: "Nguyễn <Admin> Test",
  email: "client@example.com",
  phone: "+84901234567",
  companyOrBrand: "Test Brand",
  websiteOrSocialUrl: "https://example.com",
  serviceTitle: "High-Retention Video Editing",
  budgetRange: "5K_10K",
  preferredDate: "2026-12-25T09:00:00.000Z",
  timezone: "Asia/Ho_Chi_Minh",
  message: "Muốn tư vấn dựng video & phễu bán hàng.",
};

describe("Email Notification Service", () => {
  const originalEnv = { ...process.env };

  afterEach(() => {
    process.env = { ...originalEnv };
    vi.restoreAllMocks();
  });

  it("escapes HTML special characters safely", () => {
    expect(escapeHtml(`<script>alert("x")</script>`)).toBe(
      "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;"
    );
  });

  it("builds escaped HTML templates for user confirmation and admin alert", () => {
    const userHtml = buildUserConfirmationHtml(SAMPLE_PAYLOAD);
    expect(userHtml).toContain("Nguyễn &lt;Admin&gt; Test");
    expect(userHtml).toContain("clxtest123456");
    expect(userHtml).toContain("High-Retention Video Editing");

    const adminHtml = buildAdminNotificationHtml(SAMPLE_PAYLOAD);
    expect(adminHtml).toContain("NEW LEAD");
    expect(adminHtml).toContain("client@example.com");
  });

  it("returns provider=none and skips cleanly when no mail credentials exist", async () => {
    delete process.env.RESEND_API_KEY;
    delete process.env.SMTP_HOST;
    delete process.env.SMTP_USER;
    delete process.env.SMTP_PASS;

    expect(detectEmailProvider()).toBe("none");
    const res = await sendBookingEmails(SAMPLE_PAYLOAD);
    expect(res).toEqual({
      provider: "none",
      userEmailSent: false,
      adminEmailSent: false,
    });
  });

  it("sends user confirmation and admin alert via Resend when RESEND_API_KEY is configured", async () => {
    process.env.RESEND_API_KEY = "re_test_key";
    process.env.EMAIL_FROM = "TiTi Studio <hello@titistudio.com>";
    process.env.ADMIN_NOTIFY_EMAIL = "owner@titistudio.com";

    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      text: async () => '{"id":"email_123"}',
    });
    vi.stubGlobal("fetch", fetchMock);

    expect(detectEmailProvider()).toBe("resend");
    const res = await sendBookingEmails(SAMPLE_PAYLOAD);

    expect(res.provider).toBe("resend");
    expect(res.userEmailSent).toBe(true);
    expect(res.adminEmailSent).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
