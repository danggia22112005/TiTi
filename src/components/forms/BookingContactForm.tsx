"use client";

import { FormEvent, useState } from "react";
import { Calendar, CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { cn } from "@/lib/cn";
import type { BookingType, BudgetRange, ServiceSummaryDTO } from "@/types";

const BUDGET_OPTIONS: { value: BudgetRange; label: string }[] = [
  { value: "UNDER_3K", label: "Dưới $3,000 / tháng" },
  { value: "3K_5K", label: "$3,000 – $5,000 / tháng" },
  { value: "5K_10K", label: "$5,000 – $10,000 / tháng" },
  { value: "10K_PLUS", label: "Trên $10,000 / tháng" },
];

export function BookingContactForm({
  services,
  defaultServiceId = "",
  source = "WEBSITE_FORM",
}: {
  services: ServiceSummaryDTO[];
  defaultServiceId?: string;
  source?: string;
}) {
  const [type, setType] = useState<BookingType>("DISCOVERY_CALL");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [companyOrBrand, setCompanyOrBrand] = useState("");
  const [websiteOrSocialUrl, setWebsiteOrSocialUrl] = useState("");
  const [serviceInterestId, setServiceInterestId] = useState(defaultServiceId);
  const [budgetRange, setBudgetRange] = useState<string>("");
  const [preferredDateLocal, setPreferredDateLocal] = useState("");
  const [timezone, setTimezone] = useState("Asia/Ho_Chi_Minh");
  const [message, setMessage] = useState("");
  const [websiteHp, setWebsiteHp] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [submittedBooking, setSubmittedBooking] = useState<{
    id: string;
    type: BookingType;
    emailSent?: boolean;
  } | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);
    setFieldErrors({});

    try {
      const preferredDateIso =
        type === "DISCOVERY_CALL" && preferredDateLocal
          ? new Date(preferredDateLocal).toISOString()
          : null;

      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          fullName,
          email,
          phone: phone || null,
          companyOrBrand: companyOrBrand || null,
          websiteOrSocialUrl: websiteOrSocialUrl || null,
          serviceInterestId: serviceInterestId || null,
          budgetRange: budgetRange || null,
          preferredDate: preferredDateIso,
          timezone: type === "DISCOVERY_CALL" ? timezone : null,
          message,
          source,
          websiteHp,
        }),
      });

      const json = await res.json();

      if (!res.ok) {
        setErrorMessage(json?.error?.message || "Gửi yêu cầu thất bại.");
        if (json?.error?.details) {
          setFieldErrors(json.error.details);
        }
        return;
      }

      setSubmittedBooking({
        id: json.data.id,
        type: json.data.type,
        emailSent: Boolean(json.data.emailSent),
      });
      setFullName("");
      setEmail("");
      setPhone("");
      setCompanyOrBrand("");
      setWebsiteOrSocialUrl("");
      setPreferredDateLocal("");
      setMessage("");
    } catch {
      setErrorMessage("Không thể kết nối tới máy chủ. Vui lòng thử lại.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedBooking) {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.06] p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-display text-xl font-bold text-white">
          {submittedBooking.type === "DISCOVERY_CALL"
            ? "Đã nhận yêu cầu đặt lịch Discovery Call!"
            : "Đã gửi tin nhắn liên hệ thành công!"}
        </h3>
        <p className="mt-2 text-sm text-zinc-300">
          {submittedBooking.emailSent
            ? "Email xác nhận đã được gửi tới hộp thư của bạn (hãy kiểm tra thêm mục Spam nếu chưa thấy). Đội ngũ TiTi Studio sẽ phản hồi trong vòng 24 giờ làm việc."
            : "Yêu cầu của bạn đã được lưu vào hệ thống. Đội ngũ TiTi Studio sẽ xem xét và phản hồi qua email trong vòng 24 giờ làm việc."}
        </p>
        <p className="mt-4 inline-block rounded-lg border border-white/10 bg-black/40 px-3 py-1.5 font-mono text-xs text-emerald-400">
          Mã yêu cầu: {submittedBooking.id}
        </p>
        <div className="mt-6">
          <button
            type="button"
            onClick={() => setSubmittedBooking(null)}
            className="rounded-full border border-white/15 px-5 py-2 text-sm font-medium text-zinc-200 transition hover:bg-white/10"
          >
            Gửi yêu cầu khác
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 sm:p-8"
      noValidate
    >
      {/* Mode Switch Tabs */}
      <div className="mb-6 grid grid-cols-2 gap-2 rounded-xl border border-white/[0.08] bg-black/40 p-1">
        <button
          type="button"
          onClick={() => setType("DISCOVERY_CALL")}
          className={cn(
            "flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition",
            type === "DISCOVERY_CALL"
              ? "bg-emerald-500 text-zinc-950 shadow-sm"
              : "text-zinc-400 hover:text-zinc-100"
          )}
        >
          <Calendar className="h-4 w-4" />
          <span>Đặt Discovery Call</span>
        </button>
        <button
          type="button"
          onClick={() => setType("GENERAL_CONTACT")}
          className={cn(
            "flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition",
            type === "GENERAL_CONTACT"
              ? "bg-emerald-500 text-zinc-950 shadow-sm"
              : "text-zinc-400 hover:text-zinc-100"
          )}
        >
          <Mail className="h-4 w-4" />
          <span>Liên hệ chung</span>
        </button>
      </div>

      {/* Hidden Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="websiteHp">Website HP</label>
        <input
          id="websiteHp"
          name="websiteHp"
          tabIndex={-1}
          autoComplete="off"
          value={websiteHp}
          onChange={(e) => setWebsiteHp(e.target.value)}
        />
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
        >
          {errorMessage}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="booking-fullName"
            className="mb-1.5 block text-xs font-medium text-zinc-300"
          >
            Họ và tên <span className="text-emerald-400">*</span>
          </label>
          <input
            id="booking-fullName"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Nguyễn Minh Quân"
            className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-emerald-500 focus:outline-none"
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-xs text-red-400">{fieldErrors.fullName[0]}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="booking-email"
            className="mb-1.5 block text-xs font-medium text-zinc-300"
          >
            Email công việc <span className="text-emerald-400">*</span>
          </label>
          <input
            id="booking-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-emerald-500 focus:outline-none"
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs text-red-400">{fieldErrors.email[0]}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="booking-company"
            className="mb-1.5 block text-xs font-medium text-zinc-300"
          >
            Công ty / Thương hiệu
          </label>
          <input
            id="booking-company"
            value={companyOrBrand}
            onChange={(e) => setCompanyOrBrand(e.target.value)}
            placeholder="AlphaTrade Academy"
            className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-emerald-500 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="booking-phone"
            className="mb-1.5 block text-xs font-medium text-zinc-300"
          >
            Số điện thoại / WhatsApp
          </label>
          <input
            id="booking-phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+84 901 234 567"
            className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-emerald-500 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="booking-service"
            className="mb-1.5 block text-xs font-medium text-zinc-300"
          >
            Dịch vụ quan tâm
          </label>
          <select
            id="booking-service"
            value={serviceInterestId}
            onChange={(e) => setServiceInterestId(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
          >
            <option value="">-- Chọn dịch vụ (tùy chọn) --</option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="booking-budget"
            className="mb-1.5 block text-xs font-medium text-zinc-300"
          >
            Ngân sách dự kiến
          </label>
          <select
            id="booking-budget"
            value={budgetRange}
            onChange={(e) => setBudgetRange(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
          >
            <option value="">-- Chọn mức ngân sách --</option>
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {type === "DISCOVERY_CALL" && (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="booking-date"
              className="mb-1.5 block text-xs font-medium text-zinc-300"
            >
              Thời gian gọi mong muốn
            </label>
            <input
              id="booking-date"
              type="datetime-local"
              value={preferredDateLocal}
              onChange={(e) => setPreferredDateLocal(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
            />
            {fieldErrors.preferredDate && (
              <p className="mt-1 text-xs text-red-400">
                {fieldErrors.preferredDate[0]}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="booking-timezone"
              className="mb-1.5 block text-xs font-medium text-zinc-300"
            >
              Múi giờ
            </label>
            <select
              id="booking-timezone"
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
            >
              <option value="Asia/Ho_Chi_Minh">GMT+7 (Việt Nam)</option>
              <option value="Asia/Singapore">GMT+8 (Singapore)</option>
              <option value="America/New_York">EST (New York)</option>
              <option value="Europe/London">GMT (London)</option>
            </select>
          </div>
        </div>
      )}

      <div className="mt-4">
        <label
          htmlFor="booking-url"
          className="mb-1.5 block text-xs font-medium text-zinc-300"
        >
          Link Website / YouTube / Instagram hiện tại
        </label>
        <input
          id="booking-url"
          type="url"
          value={websiteOrSocialUrl}
          onChange={(e) => setWebsiteOrSocialUrl(e.target.value)}
          placeholder="https://youtube.com/@yourchannel"
          className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-emerald-500 focus:outline-none"
        />
        {fieldErrors.websiteOrSocialUrl && (
          <p className="mt-1 text-xs text-red-400">
            {fieldErrors.websiteOrSocialUrl[0]}
          </p>
        )}
      </div>

      <div className="mt-4">
        <label
          htmlFor="booking-message"
          className="mb-1.5 block text-xs font-medium text-zinc-300"
        >
          Mục tiêu tăng trưởng của bạn <span className="text-emerald-400">*</span>
        </label>
        <textarea
          id="booking-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Mô tả ngắn về kênh hiện tại, sản phẩm/offer và mục tiêu doanh thu trong 90 ngày tới..."
          className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-emerald-500 focus:outline-none"
        />
        {fieldErrors.message && (
          <p className="mt-1 text-xs text-red-400">{fieldErrors.message[0]}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-zinc-950 shadow-[0_0_30px_rgba(16,185,129,0.28)] transition hover:bg-emerald-400 disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Đang gửi yêu cầu...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>
              {type === "DISCOVERY_CALL"
                ? "Xác nhận đặt lịch Discovery Call"
                : "Gửi tin nhắn liên hệ"}
            </span>
          </>
        )}
      </button>
    </form>
  );
}
