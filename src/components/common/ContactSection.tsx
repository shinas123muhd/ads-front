"use client";

import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { ArrowRight, Calendar, CheckCircle2, Mail, ShieldCheck, Sparkles } from "lucide-react";
import { bookingSchema } from "@/schemas/bookingSchema";
import type { BookCallFormValues } from "@/types/booking";

const INITIAL_VALUES: BookCallFormValues = {
  name: "",
  email: "",
  company: "",
  monthlyAdSpend: "",
  notes: "",
};

const SPEND_OPTIONS = [
  "₹50k – ₹2L / mo",
  "₹2L – ₹5L / mo",
  "₹5L – ₹15L / mo",
  "₹15L+ / mo",
];

const HIGHLIGHTS = [
  {
    icon: Sparkles,
    text: "Direct founder review — never handed off to a junior account manager.",
  },
  {
    icon: Calendar,
    text: "Clear 90-day creative & media-buying roadmap within 24 hours.",
  },
  {
    icon: ShieldCheck,
    text: "Full-funnel audit across Meta Ads, Google Search, and landing pages.",
  },
];

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section
      id="contact"
      className="relative w-full border-t border-black/10 bg-[#ECECE9] px-5 py-20 text-[#111111] sm:px-10 sm:py-28 md:px-14 md:py-32"
    >
      <div className="mx-auto grid w-full max-w-[1440px] gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
        {/* Left Column: Editorial Headline & Founder Positioning */}
        <div className="flex flex-col items-start lg:col-span-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/60 px-3.5 py-1 font-['AktivGrotesk-Regular','Aktiv_Grotesk',var(--font-sans),sans-serif] text-[11px] font-medium uppercase tracking-[0.16em] text-[#111111]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F7C600]" />
            Start a Conversation
          </span>

          <h2 className="mt-5 font-['Awesome_Serif',var(--font-serif),Georgia,serif] text-[clamp(2.35rem,4.6vw,4.1rem)] font-medium leading-[0.96] tracking-[-0.03em] text-[#111111]">
            <span className="block">Turn ad spend</span>
            <span className="block">
              into <span className="italic">real profit.</span>
            </span>
          </h2>

          <p className="mt-5 max-w-md font-['AktivGrotesk-Regular','Aktiv_Grotesk',var(--font-sans),sans-serif] text-sm leading-relaxed text-[#111111]/70 sm:text-[15px]">
            Tell us where your acquisition stands today. We&apos;ll audit your
            tracking, creative angles, and unit economics before we ever get on
            a call.
          </p>

          <ul className="mt-8 space-y-4 font-['AktivGrotesk-Regular','Aktiv_Grotesk',var(--font-sans),sans-serif]">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.text} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#181303] text-[#F7C600]">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-xs leading-relaxed text-[#111111]/80 sm:text-[13px]">
                    {item.text}
                  </span>
                </li>
              );
            })}
          </ul>

          <div className="mt-10 flex items-center gap-2.5 border-t border-black/10 pt-6 font-['AktivGrotesk-Regular','Aktiv_Grotesk',var(--font-sans),sans-serif] text-xs text-[#111111]/65">
            <Mail className="h-4 w-4 text-[#111111]" />
            <span>Prefer email? Reach us directly at</span>
            <a
              href="mailto:hello@wikala.in"
              className="font-semibold text-[#111111] underline decoration-[#F7C600] decoration-2 underline-offset-4"
            >
              hello@wikala.in
            </a>
          </div>
        </div>

        {/* Right Column: Formik + Yup Strategy Call Card */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl bg-white/80 p-6 shadow-[0_24px_55px_-20px_rgba(0,0,0,0.12)] ring-1 ring-black/10 backdrop-blur-sm sm:p-10">
            {submitted ? (
              <div className="flex flex-col items-center py-12 text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#F7C600]/25 text-[#111111]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="font-['Awesome_Serif',var(--font-serif),Georgia,serif] text-3xl font-medium tracking-tight text-[#111111] sm:text-4xl">
                  Request received.
                </h3>
                <p className="mt-2 max-w-sm font-['AktivGrotesk-Regular','Aktiv_Grotesk',var(--font-sans),sans-serif] text-sm leading-relaxed text-[#111111]/70">
                  Our founder will review your brand details and reply within 24
                  hours with times for your strategy call.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-7 cursor-pointer rounded-full bg-[#181303] px-6 py-2.5 font-['AktivGrotesk-Regular','Aktiv_Grotesk',var(--font-sans),sans-serif] text-xs font-bold text-[#F5F2EA] transition-colors hover:bg-[#2a2206]"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <Formik
                initialValues={INITIAL_VALUES}
                validationSchema={bookingSchema}
                onSubmit={(_, { setSubmitting, resetForm }) => {
                  setSubmitting(false);
                  resetForm();
                  setSubmitted(true);
                }}
              >
                {({ isSubmitting, errors, touched }) => (
                  <Form className="space-y-5 font-['AktivGrotesk-Regular','Aktiv_Grotesk',var(--font-sans),sans-serif]">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block text-xs font-semibold text-[#111111]/80"
                        >
                          Full Name
                        </label>
                        <Field
                          id="contact-name"
                          name="name"
                          type="text"
                          placeholder="Aarav Sharma"
                          className={`w-full rounded-xl border bg-[#F7F7F5] px-4 py-3 text-sm text-[#111111] outline-none transition-colors focus:border-[#111111] focus:bg-white ${
                            errors.name && touched.name
                              ? "border-red-500"
                              : "border-black/15"
                          }`}
                        />
                        <ErrorMessage
                          name="name"
                          component="p"
                          className="mt-1 text-xs font-medium text-red-600"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block text-xs font-semibold text-[#111111]/80"
                        >
                          Work Email
                        </label>
                        <Field
                          id="contact-email"
                          name="email"
                          type="email"
                          placeholder="aarav@brand.in"
                          className={`w-full rounded-xl border bg-[#F7F7F5] px-4 py-3 text-sm text-[#111111] outline-none transition-colors focus:border-[#111111] focus:bg-white ${
                            errors.email && touched.email
                              ? "border-red-500"
                              : "border-black/15"
                          }`}
                        />
                        <ErrorMessage
                          name="email"
                          component="p"
                          className="mt-1 text-xs font-medium text-red-600"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-company"
                          className="mb-1.5 block text-xs font-semibold text-[#111111]/80"
                        >
                          Brand / Company
                        </label>
                        <Field
                          id="contact-company"
                          name="company"
                          type="text"
                          placeholder="Kala Studio"
                          className={`w-full rounded-xl border bg-[#F7F7F5] px-4 py-3 text-sm text-[#111111] outline-none transition-colors focus:border-[#111111] focus:bg-white ${
                            errors.company && touched.company
                              ? "border-red-500"
                              : "border-black/15"
                          }`}
                        />
                        <ErrorMessage
                          name="company"
                          component="p"
                          className="mt-1 text-xs font-medium text-red-600"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-spend"
                          className="mb-1.5 block text-xs font-semibold text-[#111111]/80"
                        >
                          Monthly Ad Spend
                        </label>
                        <Field
                          as="select"
                          id="contact-spend"
                          name="monthlyAdSpend"
                          className={`w-full rounded-xl border bg-[#F7F7F5] px-4 py-3 text-sm text-[#111111] outline-none transition-colors focus:border-[#111111] focus:bg-white ${
                            errors.monthlyAdSpend && touched.monthlyAdSpend
                              ? "border-red-500"
                              : "border-black/15"
                          }`}
                        >
                          <option value="">Select range</option>
                          {SPEND_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </Field>
                        <ErrorMessage
                          name="monthlyAdSpend"
                          component="p"
                          className="mt-1 text-xs font-medium text-red-600"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-notes"
                        className="mb-1.5 block text-xs font-semibold text-[#111111]/80"
                      >
                        Goals or Channels (optional)
                      </label>
                      <Field
                        as="textarea"
                        id="contact-notes"
                        name="notes"
                        rows={4}
                        placeholder="Scaling Meta + Google Search, improving blended ROAS..."
                        className="w-full resize-none rounded-xl border border-black/15 bg-[#F7F7F5] px-4 py-3 text-sm text-[#111111] outline-none transition-colors focus:border-[#111111] focus:bg-white"
                      />
                      <ErrorMessage
                        name="notes"
                        component="p"
                        className="mt-1 text-xs font-medium text-red-600"
                      />
                    </div>

                    <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                      <p className="text-[11px] text-[#111111]/60">
                        Managed directly by the founder. No spam, ever.
                      </p>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F7C600] px-7 py-3.5 text-xs font-bold tracking-tight text-[#111111] shadow-[0_6px_20px_rgba(247,198,0,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#eab800] disabled:opacity-60 sm:w-auto"
                      >
                        <span>Book a call</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </Form>
                )}
              </Formik>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
