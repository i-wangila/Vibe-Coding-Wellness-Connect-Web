import z from "zod";

export const InquirySchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  message: z.string().optional(),
  inquiry_type: z.string().optional(),
});

export const ServiceSchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  category: z.string(),
  price: z.number(),
  duration_months: z.number().nullable(),
  features: z.string().nullable(),
  is_active: z.boolean(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const BookingSchema = z.object({
  service_id: z.number(),
  client_name: z.string().min(1, "Name is required"),
  client_email: z.string().email("Invalid email address"),
  client_phone: z.string().min(1, "Phone number is required"),
  amount: z.number(),
});

export const MpesaPaymentSchema = z.object({
  phone_number: z.string().min(1, "Phone number is required"),
  amount: z.number().min(1, "Amount must be greater than 0"),
  booking_id: z.number(),
});

export type InquiryType = z.infer<typeof InquirySchema>;
export type ServiceType = z.infer<typeof ServiceSchema>;
export type BookingType = z.infer<typeof BookingSchema>;
export type MpesaPaymentType = z.infer<typeof MpesaPaymentSchema>;
