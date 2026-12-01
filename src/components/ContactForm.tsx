
"use client";

import { useState, type FormEvent } from "react";
import { Send, Mail, CheckCircle2 } from "lucide-react";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  website: string;
};

const initialValues: FormValues = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
  website: "",
};

const APPLICATION_EMAIL = "info@channelhrconsultants.co.ke";

const serviceOptions = [
  "Recruitment & Selection",
  "HR Consulting",
  "HR Outsourcing",
  "Career Coaching & Mentorship",
  "Payroll & Accounting Support",
  "HR Audits & Policies",
  "General Enquiry",
];

export default function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [emailPrepared, setEmailPrepared] = useState(false);

  function updateField(
    field: keyof FormValues,
    value: string
  ) {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));

    setEmailPrepared(false);
  }

  // Prepare the email subject.
  const emailSubject = `Website Enquiry - ${values.service}`;

  // Prepare the email body using the visitor's form information.
  const emailBody = [
    "Dear Channel Human Resources Consultants Team,",
    "",
    "I would like to make an enquiry regarding your services.",
    "",
    "CONTACT INFORMATION",
    "--------------------",
    `Full Name: ${values.name}`,
    `Email Address: ${values.email}`,
    `Phone Number: ${values.phone || "Not provided"}`,
    `Service of Interest: ${values.service}`,
    "",
    "MESSAGE",
    "--------------------",
    values.message,
    "",
    "Kind regards,",
    values.name,
  ].join("\n");

  // Default email application.
  const mailtoUrl =
    `mailto:${APPLICATION_EMAIL}` +
    `?subject=${encodeURIComponent(emailSubject)}` +
    `&body=${encodeURIComponent(emailBody)}`;

  // Gmail browser fallback.
  const gmailUrl =
    `https://mail.google.com/mail/?view=cm&fs=1` +
    `&to=${encodeURIComponent(APPLICATION_EMAIL)}` +
    `&su=${encodeURIComponent(emailSubject)}` +
    `&body=${encodeURIComponent(emailBody)}`;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Basic honeypot check.
    if (values.website.trim()) return;

    // Show the fallback option if the visitor's mail application
    // does not open automatically.
    setEmailPrepared(true);

    // Open the visitor's configured email application.
    window.location.href = mailtoUrl;
  }

  const inputClass =
    "mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3.5 text-sm text-[#10243A] outline-none transition-colors focus:border-[#A67C3B] focus:ring-2 focus:ring-[#C6A56B]/20";

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
      aria-label="Contact enquiry form"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="text-sm font-semibold text-[#10243A]"
          >
            Full Name *
          </label>

          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            required
            maxLength={120}
            value={values.name}
            onChange={(e) => updateField("name", e.target.value)}
            className={inputClass}
            placeholder="Your full name"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="text-sm font-semibold text-[#10243A]"
          >
            Email Address *
          </label>

          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            value={values.email}
            onChange={(e) => updateField("email", e.target.value)}
            className={inputClass}
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-phone"
            className="text-sm font-semibold text-[#10243A]"
          >
            Phone Number
          </label>

          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            maxLength={40}
            value={values.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            className={inputClass}
            placeholder="+254 ..."
          />
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="text-sm font-semibold text-[#10243A]"
          >
            Service of Interest *
          </label>

          <select
            id="contact-service"
            required
            value={values.service}
            onChange={(e) => updateField("service", e.target.value)}
            className={inputClass}
          >
            <option value="">Select a service</option>

            {serviceOptions.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="text-sm font-semibold text-[#10243A]"
        >
          Your Message *
        </label>

        <textarea
          id="contact-message"
          rows={6}
          required
          minLength={10}
          maxLength={3000}
          value={values.message}
          onChange={(e) => updateField("message", e.target.value)}
          className={inputClass}
          placeholder="Tell us how Channel can assist you..."
        />
      </div>

      {/* Honeypot field */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>

        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => updateField("website", e.target.value)}
        />
      </div>

      <p className="text-xs leading-6 text-slate-500">
        Your details will be used to respond to this enquiry.
        Please do not include passwords or sensitive personal documents.
      </p>

      {/* EMAIL PREPARATION NOTICE */}
      {emailPrepared && (
        <div
          role="status"
          className="rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 size={20} className="shrink-0" />

            <div>
              <p className="font-semibold">
                Your enquiry email has been prepared.
              </p>

              <p className="mt-1 leading-6">
                Review your details in your email application
                and click Send to submit your enquiry to
                Channel HR Consultants.
              </p>

              <a
                href={gmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 font-bold text-[#10243A] underline underline-offset-4 hover:text-[#9B793E]"
              >
                <Mail size={17} />
                Open Gmail instead
              </a>
            </div>
          </div>
        </div>
      )}

      {/* SEND ENQUIRY BUTTON */}
      <button
        type="submit"
        className="inline-flex items-center gap-3 rounded-lg bg-[#10243A] px-8 py-4 text-sm font-bold text-white transition-colors hover:bg-[#25445F] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#C6A56B]"
      >
        Send Enquiry
        <Send size={18} />
      </button>
    </form>
  );
}
