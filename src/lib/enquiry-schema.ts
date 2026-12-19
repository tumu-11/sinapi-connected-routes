import { z } from "zod";

export const enquirySchema = z.object({
  service: z.enum(["travel", "logistics", "financial", "telecom", "recruitment", "general"]),
  name: z.string().trim().min(2, "Please enter your name").max(100, "Name must be under 100 characters"),
  email: z.string().trim().email("Enter a valid email address").max(255, "Email must be under 255 characters"),
  phone: z.string().trim().max(30, "Phone must be under 30 characters").optional(),
  message: z.string().trim().min(10, "Please add a little more detail").max(1500, "Message must be under 1,500 characters"),
  trap: z.string().max(200).optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
