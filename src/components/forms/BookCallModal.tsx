"use client";

import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { ArrowRight, Calendar, CheckCircle2, X } from "lucide-react";
import { bookingSchema } from "@/schemas/bookingSchema";
import type { BookCallFormValues } from "@/types/booking";

interface BookCallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const INITIAL_VALUES: BookCallFormValues = {
  name: "",
  email: "",
  company: "",
  monthlyAdSpend: "",
  notes: "",
};

const SPEND_OPTIONS = [
  "$5k – $15k / mo",
  "$15k – $50k / mo",
  "$50k – $150k / mo",
  "$150k+ / mo",
];

export function BookCallModal({ isOpen, onClose }: BookCallModalProps) {
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-call-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl bg-[#F4F4F1] p-6 shadow-2xl ring-1 ring-black/10 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/5 text-[#111111] transition-colors hover:bg-black/10"
        >
          <X className="h-4 w-4" />
        </button>

        {submitted ? (
          <div className="flex flex-col items-center py-8 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#F7C600]/25 text-[#111111]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h2
              id="book-call-title"
              className="font-serif text-3xl font-medium text-[#111111]"
            >
              You&apos;re on the list.
            </h2>
            <p className="mt-2 max-w-sm text-sm text-[#111111]/70">
              Our founder will review your ad account details and reach out
              within 24 hours with available call times.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 cursor-pointer rounded-full bg-[#111111] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2a2a2a]"
            >
              Back to Wikala
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#F7C600]/25 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#111111]">
                <Calendar className="h-3 w-3" />
                Founder Strategy Call
              </div>
              <h2
                id="book-call-title"
                className="font-serif text-3xl font-medium tracking-tight text-[#111111]"
              >
                Turn ads into{" "}
                <span className="italic">paying customers.</span>
              </h2>
              <p className="mt-1 text-sm text-[#111111]/65">
                Tell us a bit about your brand and current ad spend.
              </p>
            </div>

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
                <Form className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-1 block text-xs font-semibold text-[#111111]/80"
                      >
                        Full Name
                      </label>
                      <Field
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Alex Rivera"
                        className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#111111] outline-none transition-colors focus:border-[#111111] ${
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
                        htmlFor="email"
                        className="mb-1 block text-xs font-semibold text-[#111111]/80"
                      >
                        Work Email
                      </label>
                      <Field
                        id="email"
                        name="email"
                        type="email"
                        placeholder="alex@brand.com"
                        className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#111111] outline-none transition-colors focus:border-[#111111] ${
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

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="company"
                        className="mb-1 block text-xs font-semibold text-[#111111]/80"
                      >
                        Brand / Company
                      </label>
                      <Field
                        id="company"
                        name="company"
                        type="text"
                        placeholder="Acme Studio"
                        className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#111111] outline-none transition-colors focus:border-[#111111] ${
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
                        htmlFor="monthlyAdSpend"
                        className="mb-1 block text-xs font-semibold text-[#111111]/80"
                      >
                        Monthly Ad Spend
                      </label>
                      <Field
                        as="select"
                        id="monthlyAdSpend"
                        name="monthlyAdSpend"
                        className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#111111] outline-none transition-colors focus:border-[#111111] ${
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
                      htmlFor="notes"
                      className="mb-1 block text-xs font-semibold text-[#111111]/80"
                    >
                      Goals or Channels (optional)
                    </label>
                    <Field
                      as="textarea"
                      id="notes"
                      name="notes"
                      rows={3}
                      placeholder="Scaling Meta + Google Search, improving ROAS..."
                      className="w-full resize-none rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#111111] outline-none transition-colors focus:border-[#111111]"
                    />
                    <ErrorMessage
                      name="notes"
                      component="p"
                      className="mt-1 text-xs font-medium text-red-600"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F7C600] px-6 py-3 text-sm font-bold text-[#111111] shadow-[0_6px_18px_rgba(247,198,0,0.35)] transition-all hover:bg-[#eab800] disabled:opacity-60"
                  >
                    <span>Request Strategy Call</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </Form>
              )}
            </Formik>
          </>
        )}
      </div>
    </div>
  );
}
