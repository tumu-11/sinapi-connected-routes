import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";
import { enquirySchema } from "./enquiry-schema";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((data) => enquirySchema.parse(data))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id,
      service: data.service,
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      message: data.message,
    });

    if (error) {
      console.error("Enquiry storage failed", error.message);
      return { ok: false as const, message: "Your enquiry could not be stored. Your entries are still here; please try again or use the published telephone or email links." };
    }

    if (data.trap) return { ok: true as const, id };

    const notification = await notifyOwner(
      {
        subject: "New SINAPI website enquiry",
        text: `Service: ${data.service}\nName: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || "Not supplied"}\n\n${data.message}\n\nSubmission ID: ${id}`,
        replyTo: data.email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `sinapi-enquiry-${id}` },
    );
    console.log("owner notification", JSON.stringify(notification));
    return { ok: true as const, id };
  });
