import { MessageCircleMore } from "lucide-react";
import { contactDetails } from "@/lib/content";

export function FloatingWhatsApp() {
  return (
    <a href={contactDetails.whatsapp} target="_blank" rel="noreferrer" className="fixed bottom-5 right-5 z-30 flex size-14 items-center justify-center rounded-full border border-primary-foreground/30 bg-primary text-primary-foreground shadow-[0_5px_0_var(--foreground),0_12px_24px_-10px_var(--foreground)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-1 md:bottom-7 md:right-7" aria-label="Message SINAPI on WhatsApp">
      <MessageCircleMore className="size-6" aria-hidden="true" />
      <span className="sr-only">WhatsApp availability at the published main number is pending confirmation.</span>
    </a>
  );
}
