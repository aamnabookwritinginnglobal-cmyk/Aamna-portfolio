import { z } from "zod";
export const services = [
  "Web Development",
  "Digital Marketing",
  "Creative Design",
] as const;
export const fields = {
  name: "Full Name",
  email: "Email Address",
  phone: "Phone Number",
  company: "Company",
  services: "Services",
  message: "Project Details",
};
export const schema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(100),
  email: z.email("Enter a valid email address.").max(254),
  phone: z
    .string()
    .trim()
    .max(30)
    .refine(
      (value) =>
        !value ||
        (/^\+?[0-9 ()-]+$/.test(value) &&
          value.replace(/\D/g, "").length >= 7 &&
          value.replace(/\D/g, "").length <= 15),
      "Enter a valid phone number.",
    )
    .optional(),
  company: z.string().trim().max(120).optional(),
  services: z
    .array(z.enum(services))
    .min(1, "Select at least one service.")
    .max(3),
  message: z
    .string()
    .trim()
    .min(10, "Describe your project in at least 10 characters.")
    .max(4000),
  website: z.string().max(0).optional(),
});
