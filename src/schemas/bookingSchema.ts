import * as Yup from "yup";

export const bookingSchema = Yup.object({
  name: Yup.string()
    .trim()
    .min(2, "Please enter at least 2 characters")
    .required("Your name is required"),
  email: Yup.string()
    .trim()
    .email("Please enter a valid work email")
    .required("Email is required"),
  company: Yup.string()
    .trim()
    .min(2, "Please enter your brand or company name")
    .required("Brand / company is required"),
  monthlyAdSpend: Yup.string().required("Please select a monthly ad spend range"),
  notes: Yup.string()
    .trim()
    .max(500, "Keep notes under 500 characters"),
});
