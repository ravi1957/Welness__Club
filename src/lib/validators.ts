import { z } from "zod";

const phone = z
  .string()
  .trim()
  .regex(/^\+?[\d\s-]{10,15}$/, "Enter a valid mobile number");

export const enquirySchema = z.object({
  full_name: z.string().trim().min(2, "Please enter your full name").max(100),
  email: z.string().trim().email("Enter a valid email address").max(150),
  phone,
  city: z.string().trim().max(80).optional().or(z.literal("")),
  state: z.string().trim().max(80).optional().or(z.literal("")),
  budget: z.string().trim().max(80).optional().or(z.literal("")),
  preferred_location: z.string().trim().max(150).optional().or(z.literal("")),
  subject: z.string().trim().max(150).optional().or(z.literal("")),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
});

export const listingSchema = z.object({
  name: z.string().trim().min(3, "Enter the gym name").max(120),
  address: z.string().trim().min(10, "Enter the full address").max(300),
  city: z.string().trim().min(2, "Enter the city").max(80),
  state: z.string().trim().max(80).optional().or(z.literal("")),
  pincode: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "PIN code must be 6 digits")
    .optional()
    .or(z.literal("")),
  phone,
  description: z.string().trim().min(20, "Write at least 20 characters").max(2000),
});

export const emailSchema = z.string().trim().email("Enter a valid email address");
