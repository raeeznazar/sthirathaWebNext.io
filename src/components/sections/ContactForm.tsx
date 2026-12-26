"use client";

import type { ReactElement } from "react";
import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { Icon } from "@/components/ui/Icon";
import { SERVICES } from "@/data/services";
import { CONTACT, whatsappLink } from "@/lib/constants";
import { logger } from "@/lib/logger";
import { languageMeta } from "@/i18n/config";

type FormState = {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  /** Honeypot: real users never see or fill this. */
  website: string;
};

type FieldKey = "name" | "phone" | "email" | "message";
type FieldErrors = Partial<Record<FieldKey, string>>;

/** Low enough for overseas numbers entered without a country code. */
const MIN_PHONE_DIGITS = 7;
const EMAILJS_SERVICE_ID = "service_lo4nf2w";
const EMAILJS_TEMPLATE_ID = "template_l1040l8";
const EMAILJS_PUBLIC_KEY = "Pya1Xl3RFUMeKD17w";

const initialState: FormState = {
  name: "",
  phone: "",
  email: "",
  service: "",
  message: "",
  website: "",
};

const inputClass =
  "w-full rounded-sm border border-gray-300 bg-white px-3.5 py-3 text-base text-dark placeholder:text-gray-400 transition-colors duration-200 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/25 aria-[invalid=true]:border-red-500";

export function ContactForm(): ReactElement {
  const { t, i18n } = useTranslation();
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  function validate(v: FormState, needEmail: boolean): FieldErrors {
    const e: FieldErrors = {};
    if (!v.name.trim()) e.name = t("form.errName");
    const digits = v.phone.replace(/\D/g, "");
    if (!v.phone.trim()) e.phone = t("form.errPhone");
    else if (digits.length < MIN_PHONE_DIGITS) e.phone = t("form.errPhoneInvalid");
    if ((needEmail || v.email.trim()) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) {
      e.email = needEmail ? t("form.errEmailNeeded") : t("form.errEmail");
    }
    if (!v.message.trim()) e.message = t("form.errMessage");
    return e;
  }

  /** Always English: the shop team reads it. Notes the visitor's language so staff can reply in it. */
  function buildSummary(v: FormState): string {
    const lang = languageMeta(i18n.language);
    return [
      `Hi Sthiratha, I'm ${v.name.trim()}.`,
      v.service ? `Service: ${v.service}` : "",
      `Details: ${v.message.trim()}`,
      `My phone: ${v.phone.trim()}`,
      lang.code !== "en" ? `Preferred language: ${lang.english}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  }

  function set(field: keyof FormState) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setValues((prev) => ({ ...prev, [field]: e.target.value }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    };
  }

  function sendWhatsApp(e: FormEvent) {
    e.preventDefault();
    const fieldErrors = validate(values, false);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) return;
    window.open(whatsappLink(buildSummary(values)), "_blank", "noopener,noreferrer");
  }

  async function sendEmail() {
    if (values.website) return; // honeypot tripped: silently drop bots
    const fieldErrors = validate(values, true);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) return;

    setStatus("sending");
    try {
      // Loaded on demand so the email SDK never weighs down the first page load.
      const { default: emailjs } = await import("@emailjs/browser");
      const lang = languageMeta(i18n.language);
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          title: values.service ? `Enquiry: ${values.service}` : "Website enquiry",
          name: values.name,
          time: new Date().toLocaleString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
            day: "2-digit",
            month: "short",
          }),
          message: `${values.message}\n\nPhone: ${values.phone}${lang.code !== "en" ? `\nPreferred language: ${lang.english}` : ""}`,
          email: values.email,
        },
        { publicKey: EMAILJS_PUBLIC_KEY },
      );
      setStatus("sent");
      setValues(initialState);
    } catch (err) {
      console.error("EmailJS send failed:", err);
      setStatus("error");
    }
  }

  const fieldError = (key: FieldKey) =>
    errors[key] ? (
      <p id={`${key}-error`} className="mt-1 text-sm text-red-600">
        {errors[key]}
      </p>
    ) : null;
  const describe = (key: FieldKey) => (errors[key] ? `${key}-error` : undefined);

  return (
    <form onSubmit={sendWhatsApp} noValidate className="space-y-4" aria-describedby="form-status">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-dark">
            {t("form.name")} <span className="text-brand-red">*</span>
          </label>
          <input
            id="name"
            name="name"
            required
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={set("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describe("name")}
            className={inputClass}
          />
          {fieldError("name")}
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-dark">
            {t("form.phone")} <span className="text-brand-red">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            required
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            value={values.phone}
            onChange={set("phone")}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describe("phone")}
            className={`${inputClass} rtl:text-end`}
          />
          {fieldError("phone")}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-dark">
            {t("form.service")}
          </label>
          {/* Custom chevron: the browser's default arrow is tiny and hugs the edge. */}
          <div className="relative">
            <select
              id="service"
              name="service"
              value={values.service}
              onChange={set("service")}
              className={`${inputClass} cursor-pointer appearance-none truncate pe-11 ${values.service ? "" : "text-gray-500"}`}
            >
              <option value="">{t("form.servicePlaceholder")}</option>
              {SERVICES.map((s) => (
                <option key={s.id} value={s.title}>
                  {t(`services.items.${s.id}.title`)}
                </option>
              ))}
            </select>
            <span
              className="pointer-events-none absolute inset-y-0 end-0 flex w-11 items-center justify-center text-dark/70"
              aria-hidden="true"
            >
              <Icon name="chevron-down" className="h-6 w-6" />
            </span>
          </div>
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-dark">
            {t("form.email")}{" "}
            <span className="font-normal text-gray-500">{t("form.emailHint")}</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            dir="ltr"
            value={values.email}
            onChange={set("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describe("email")}
            className={`${inputClass} rtl:text-end`}
          />
          {fieldError("email")}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-dark">
          {t("form.message")} <span className="text-brand-red">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          value={values.message}
          onChange={set("message")}
          placeholder={t("form.messagePlaceholder")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describe("message")}
          className={inputClass}
        />
        {fieldError("message")}
      </div>

      {/* Honeypot field (hidden from people and assistive tech) */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="website">{t("form.honeypot")}</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={set("website")}
        />
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row">
        <button type="submit" className="btn-whatsapp flex-1 text-base">
          <Icon name="whatsapp" className="h-5 w-5" />
          {t("form.sendWhatsapp")}
        </button>
        <button
          type="button"
          onClick={sendEmail}
          disabled={status === "sending"}
          className="btn-outline flex-1"
        >
          <Icon name="email" className="h-4 w-4" />
          {status === "sending" ? t("form.sending") : t("form.sendEmail")}
        </button>
      </div>

      <div id="form-status" aria-live="polite" className="min-h-[1.25rem] text-sm">
        {status === "sent" && (
          <p className="flex items-center gap-1.5 font-medium text-emerald-700">
            <Icon name="check" className="h-4 w-4" />
            {t("form.sent")}
          </p>
        )}
        {status === "error" && (
          <p className="text-red-600">
            {t("form.error")}{" "}
            <a className="font-semibold underline" href={CONTACT.phoneHref}>
              <bdi dir="ltr">{CONTACT.phone}</bdi>
            </a>
          </p>
        )}
      </div>
    </form>
  );
}
