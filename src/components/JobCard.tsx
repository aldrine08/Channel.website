

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import {
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  X,
  Mail,
  FileText,
} from "lucide-react";

import type { Job } from "@/data/jobs";

type JobCardProps = {
  job: Job;
};

const APPLICATION_EMAIL = "info@channelhrconsultants.co.ke";

export default function JobCard({ job }: JobCardProps) {
  const [isApplicationOpen, setIsApplicationOpen] = useState(false);

  // Format the vacancy closing date.
  const deadline = new Date(
    `${job.closingDate}T12:00:00Z`
  ).toLocaleDateString("en-KE", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  // Prepare the email subject and message.
  const emailSubject = `Application for ${job.title}`;

  const emailBody = [
    "Dear Channel HR Consultants Team,",
    "",
    `I would like to apply for the position of ${job.title}.`,
    "",
    "Please find my updated CV attached for your consideration.",
    "",
    "Kind regards,",
    "[Your Full Name]",
  ].join("\n");

  // Gmail compose URL.
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    APPLICATION_EMAIL
  )}&su=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(emailBody)}`;

  // Alternative for the visitor's default email application.
  const mailtoUrl = `mailto:${APPLICATION_EMAIL}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(emailBody)}`;

  // Close the modal when the visitor presses Escape.
  useEffect(() => {
    if (!isApplicationOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsApplicationOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [isApplicationOpen]);

  return (
    <>
      <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

        {/* CLICKABLE JOB POSTER */}
        <button
          type="button"
          onClick={() => setIsApplicationOpen(true)}
          aria-label={`View application instructions for ${job.title}`}
          className="group relative block w-full cursor-pointer bg-slate-50 text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-[#C6A56B]"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <Image
              src={job.posterImage}
              alt={`Job vacancy poster for ${job.title}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
              className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>

          <span className="sr-only">
            Click to view application instructions.
          </span>
        </button>

        {/* JOB INFORMATION */}
        <div className="p-6 sm:p-7">

          <div className="flex flex-wrap items-start justify-between gap-3">

            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#9B793E]">
                {job.department}
              </p>

              <h3 className="mt-3 text-xl font-bold text-[#10243A]">
                {job.title}
              </h3>
            </div>

            <span className="rounded-full bg-[#EAF3EE] px-3 py-1 text-xs font-semibold text-[#236847]">
              Open Position
            </span>

          </div>

          <p className="mt-4 text-sm leading-7 text-slate-600">
            {job.summary}
          </p>

          <div className="mt-6 flex flex-col gap-3 text-sm text-slate-600">

            <span className="inline-flex items-center gap-2">
              <MapPin size={17} />
              {job.location}
            </span>

            <span className="inline-flex items-center gap-2">
              <BriefcaseBusiness size={17} />
              {job.employmentType}
            </span>

            <span className="inline-flex items-center gap-2">
              <CalendarDays size={17} />
              Closes {deadline}
            </span>

          </div>

          {/* APPLICATION BUTTON */}
          <button
            type="button"
            onClick={() => setIsApplicationOpen(true)}
            className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-md bg-[#10243A] px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-[#1B3B5A] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#C6A56B]"
          >
            View Application Instructions
            <ArrowUpRight size={18} />
          </button>

        </div>
      </article>

      {/* APPLICATION INSTRUCTIONS MODAL */}
      {isApplicationOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={() => setIsApplicationOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="application-modal-title"
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >

            {/* CLOSE BUTTON */}
            <button
              type="button"
              onClick={() => setIsApplicationOpen(false)}
              aria-label="Close application instructions"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200"
            >
              <X size={20} />
            </button>

            {/* MODAL HEADER */}
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#10243A] text-[#D9B77F]">
              <BriefcaseBusiness size={27} />
            </div>

            <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#9B793E]">
              Job Application
            </p>

            <h2
              id="application-modal-title"
              className="mt-2 pr-8 text-2xl font-bold text-[#10243A]"
            >
              Application Instructions
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              Thank you for your interest in this opportunity
              at Channel Human Resources Consultants Limited.
              Please follow the instructions below to submit
              your application.
            </p>

            {/* SELECTED POSITION */}
            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">

              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Selected Position
              </p>

              <p className="mt-2 font-bold text-[#10243A]">
                {job.title}
              </p>

            </div>

            {/* APPLICATION REQUIREMENTS */}
            <div className="mt-6">

              <h3 className="font-bold text-[#10243A]">
                Before proceeding:
              </h3>

              <div className="mt-4 flex items-start gap-3">
                <div className="mt-1 text-[#9B793E]">
                  <FileText size={20} />
                </div>

                <p className="text-sm leading-7 text-slate-600">
                  Kindly attach your <strong>updated CV</strong>
                  to your application email before sending it.
                </p>
              </div>

              <div className="mt-4 flex items-start gap-3">
                <div className="mt-1 text-[#9B793E]">
                  <Mail size={20} />
                </div>

                <div className="text-sm leading-7 text-slate-600">
                  <p>
                    Your application should be sent to:
                  </p>

                  <p className="font-semibold text-[#10243A]">
                    {APPLICATION_EMAIL}
                  </p>
                </div>
              </div>

            </div>

            {/* EMAIL ACTIONS */}
            <div className="mt-8 flex flex-col gap-3">

              <a
                href={gmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-md bg-[#10243A] px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-[#1B3B5A]"
              >
                Proceed to Gmail
                <ArrowUpRight size={18} />
              </a>

              <a
                href={mailtoUrl}
                className="inline-flex items-center justify-center gap-3 rounded-md border border-slate-300 bg-white px-6 py-4 text-sm font-bold text-[#10243A] transition-colors hover:bg-slate-50"
              >
                Use Default Email Application
                <Mail size={18} />
              </a>

            </div>

            {/* IMPORTANT REMINDER */}
            <p className="mt-5 text-center text-xs leading-6 text-slate-500">
              Please remember to attach your updated CV
              before sending your application. Your CV will
              not be attached automatically.
            </p>

          </div>
        </div>
      )}
    </>
  );
}
