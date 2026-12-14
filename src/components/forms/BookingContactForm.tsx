"use client";

import { FormEvent, useMemo, useState } from "react";
import { Calendar, CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTranslatedTexts } from "@/hooks/useTranslatedTexts";
import { cn } from "@/lib/cn";
import type { BookingType, BudgetRange, ServiceSummaryDTO } from "@/types";

const BUDGET_VALUES: BudgetRange[] = [
  "UNDER_3K",
  "3K_5K",
  "5K_10K",
  "10K_PLUS",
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
  const { t } = useLanguage();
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

  const dynamicTexts = useMemo(
    () => [
      ...services.map((s) => s.title),
      errorMessage,
      ...Object.values(fieldErrors).flat(),
    ],
    [services, errorMessage, fieldErrors]
  );
  const { tr } = useTranslatedTexts(dynamicTexts);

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
        setErrorMessage(json?.error?.message || t.bookingForm.errors.failed);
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
      setErrorMessage(t.bookingForm.errors.network);
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedBooking) {
    return (
      <div className="rounded-2xl border border-amber-400/30 bg-amber-400/[0.06] p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-400/20 text-amber-400">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-display text-xl font-bold text-white">
          {submittedBooking.type === "DISCOVERY_CALL"
            ? t.bookingForm.success.discoveryTitle
            : t.bookingForm.success.contactTitle}
        </h3>
        <p className="mt-2 text-sm text-zinc-300">
          {submittedBooking.emailSent
            ? t.bookingForm.success.emailSentDesc
            : t.bookingForm.success.savedDesc}
        </p>
        <p className="mt-4 inline-block rounded-lg border border-white/10 bg-black/50 px-3 py-1.5 font-mono text-xs text-amber-300">
          {t.bookingForm.success.referenceLabel} {submittedBooking.id}
        </p>
        <div className="mt-6">
          <button
            type="button"
            onClick={() => setSubmittedBooking(null)}
            className="rounded-full border border-white/15 px-5 py-2 text-sm font-medium text-zinc-200 transition hover:bg-white/10"
          >
            {t.bookingForm.success.sendAnother}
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
      <div className="mb-6 grid grid-cols-2 gap-2 rounded-xl border border-white/[0.08] bg-black/50 p-1">
        <button
          type="button"
          onClick={() => setType("DISCOVERY_CALL")}
          className={cn(
            "flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition",
            type === "DISCOVERY_CALL"
              ? "bg-amber-400 text-zinc-950 shadow-sm"
              : "text-zinc-400 hover:text-white"
          )}
        >
          <Calendar className="h-4 w-4" />
          <span>{t.bookingForm.tabs.discoveryCall}</span>
        </button>
        <button
          type="button"
          onClick={() => setType("GENERAL_CONTACT")}
          className={cn(
            "flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition",
            type === "GENERAL_CONTACT"
              ? "bg-amber-400 text-zinc-950 shadow-sm"
              : "text-zinc-400 hover:text-white"
          )}
        >
          <Mail className="h-4 w-4" />
          <span>{t.bookingForm.tabs.generalContact}</span>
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
          className="mb-5 rounded-xl border border-red-500/35 bg-red-500/10 px-4 py-3 text-sm text-red-300"
        >
          {tr(errorMessage)}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="booking-fullName"
            className="mb-1.5 block text-xs font-medium text-zinc-300"
          >
            {t.bookingForm.fields.fullName}{" "}
            <span className="text-amber-400">*</span>
          </label>
          <input
            id="booking-fullName"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder={t.bookingForm.fields.fullNamePlaceholder}
            className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-amber-400 focus:outline-none"
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-xs text-red-400">
              {tr(fieldErrors.fullName[0])}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="booking-email"
            className="mb-1.5 block text-xs font-medium text-zinc-300"
          >
            {t.bookingForm.fields.email}{" "}
            <span className="text-amber-400">*</span>
          </label>
          <input
            id="booking-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.bookingForm.fields.emailPlaceholder}
            className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-amber-400 focus:outline-none"
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs text-red-400">
              {tr(fieldErrors.email[0])}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="booking-company"
            className="mb-1.5 block text-xs font-medium text-zinc-300"
          >
            {t.bookingForm.fields.company}
          </label>
          <input
            id="booking-company"
            value={companyOrBrand}
            onChange={(e) => setCompanyOrBrand(e.target.value)}
            placeholder={t.bookingForm.fields.companyPlaceholder}
            className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-amber-400 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="booking-phone"
            className="mb-1.5 block text-xs font-medium text-zinc-300"
          >
            {t.bookingForm.fields.phone}
          </label>
          <input
            id="booking-phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t.bookingForm.fields.phonePlaceholder}
            className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-amber-400 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="booking-service"
            className="mb-1.5 block text-xs font-medium text-zinc-300"
          >
            {t.bookingForm.fields.service}
          </label>
          <select
            id="booking-service"
            value={serviceInterestId}
            onChange={(e) => setServiceInterestId(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
          >
            <option value="">{t.bookingForm.fields.servicePlaceholder}</option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {tr(s.title)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="booking-budget"
            className="mb-1.5 block text-xs font-medium text-zinc-300"
          >
            {t.bookingForm.fields.budget}
          </label>
          <select
            id="booking-budget"
            value={budgetRange}
            onChange={(e) => setBudgetRange(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
          >
            <option value="">{t.bookingForm.fields.budgetPlaceholder}</option>
            {BUDGET_VALUES.map((val) => (
              <option key={val} value={val}>
                {t.bookingForm.budgetOptions[val]}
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
              {t.bookingForm.fields.preferredDate}
            </label>
            <input
              id="booking-date"
              type="datetime-local"
              value={preferredDateLocal}
              onChange={(e) => setPreferredDateLocal(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
            />
            {fieldErrors.preferredDate && (
              <p className="mt-1 text-xs text-red-400">
                {tr(fieldErrors.preferredDate[0])}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="booking-timezone"
              className="mb-1.5 block text-xs font-medium text-zinc-300"
            >
              {t.bookingForm.fields.timezone}
            </label>
            <select
              id="booking-timezone"
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
            >
              <option value="Asia/Ho_Chi_Minh">GMT+7 (Vietnam)</option>
              <option value="Asia/Singapore">GMT+8 (Singapore)</option>
              <option value="Asia/Tokyo">GMT+9 (Tokyo / Seoul)</option>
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
          {t.bookingForm.fields.websiteUrl}
        </label>
        <input
          id="booking-url"
          type="url"
          value={websiteOrSocialUrl}
          onChange={(e) => setWebsiteOrSocialUrl(e.target.value)}
          placeholder={t.bookingForm.fields.websiteUrlPlaceholder}
          className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-amber-400 focus:outline-none"
        />
        {fieldErrors.websiteOrSocialUrl && (
          <p className="mt-1 text-xs text-red-400">
            {tr(fieldErrors.websiteOrSocialUrl[0])}
          </p>
        )}
      </div>

      <div className="mt-4">
        <label
          htmlFor="booking-message"
          className="mb-1.5 block text-xs font-medium text-zinc-300"
        >
          {t.bookingForm.fields.message}{" "}
          <span className="text-amber-400">*</span>
        </label>
        <textarea
          id="booking-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t.bookingForm.fields.messagePlaceholder}
          className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-amber-400 focus:outline-none"
        />
        {fieldErrors.message && (
          <p className="mt-1 text-xs text-red-400">
            {tr(fieldErrors.message[0])}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-zinc-950 shadow-[0_0_28px_rgba(250,204,21,0.24)] transition hover:bg-amber-300 disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>{t.bookingForm.submit.submitting}</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>
              {type === "DISCOVERY_CALL"
                ? t.bookingForm.submit.discoveryCall
                : t.bookingForm.submit.generalContact}
            </span>
          </>
        )}
      </button>
    </form>
  );
}
