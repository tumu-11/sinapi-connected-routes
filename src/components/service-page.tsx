import { localizeService } from "@/lib/service-translations";
import { useLanguage } from "@/lib/language";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Check, Info } from "lucide-react";
import type { Service, ServiceId } from "@/lib/content";
import { airlines, financialPartners, services } from "@/lib/content";
import { TactileObject } from "./tactile-object";
import { PartnerLogos } from "./partner-logos";
import { Reveal } from "./reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const routePaths: Record<ServiceId, string> = {
  travel: "M20 20C90 20 60 105 170 105",
  logistics: "M20 100C75 20 115 20 170 100",
  financial: "M20 80H70C120 80 105 25 170 25",
  telecom: "M20 25C60 105 110 105 170 25",
  recruitment: "M20 100V55C20 20 90 85 170 35",
};

const faqs: Partial<Record<ServiceId, { question: string; answer: string }[]>> = {
  travel: [
    { question: "Can I book a flight directly on this website?", answer: "No. This website does not simulate a booking engine. Send an enquiry or contact SINAPI directly to confirm ticket availability and the booking process." },
    { question: "Are fares or visa requirements shown?", answer: "Not at present. Airline fares, availability and visa requirements must be confirmed for your journey." },
    { question: "Which airlines appear on SINAPI’s current website?", answer: "RwandAir, Brussels Airlines, Kenya Airways, Ethiopian Airlines and Air Tanzania are shown. Route availability and ticketing conditions still need direct confirmation." },
  ],
  logistics: [
    { question: "Can I track a shipment here?", answer: "No tracking system is included because a genuine tracking integration has not been supplied. Contact the service point for assistance." },
    { question: "What happens when a parcel arrives?", answer: "The existing SINAPI service page says shipments are registered, held securely and customers are notified when parcels are available." },
    { question: "Is DHL authorisation independently verified here?", answer: "The current SINAPI website describes collaboration with DHL. Current authorisation and brand-use permission remain [TO CONFIRM], so this redesign makes no new accreditation claim." },
  ],
  financial: [
    { question: "Can I make a financial transaction on this website?", answer: "No. No transaction interface is simulated. Contact or visit a SINAPI service point to confirm provider availability and requirements." },
    { question: "Which transactions does SINAPI publish?", answer: "Deposits, withdrawals, local transfers and water or electricity bill payments are listed on the existing financial services page." },
    { question: "Are fees and transaction limits available?", answer: "Fees, limits and identification requirements are [TO CONFIRM] with the relevant provider and service point." },
  ],
};

export function ServicePage({ service: original }: { service: Service }) {
  const { language, t } = useLanguage();
  const service = localizeService(original, language);
  const reduced = useReducedMotion();
  const index = services.findIndex((item) => item.id === service.id);
  const next = services[(index + 1) % services.length] ?? services[0]!;
  const serviceFaqs = faqs[service.id] ?? [];

  return (
    <div data-service={service.id}>
      <section className="overflow-hidden bg-hero text-hero-foreground">
        <div className="container-site grid items-center gap-12 py-14 md:py-20 lg:grid-cols-2 lg:gap-16">
          <motion.div initial={reduced ? false : { opacity: 0, x: service.id === "logistics" ? 18 : -18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45, ease: "easeOut" }} className={`min-w-0 ${service.id === "logistics" ? "lg:order-2" : ""}`}>
            <div className="flex items-center gap-4"><span className="font-display text-2xl text-service">{service.number}</span><svg viewBox="0 0 190 125" className="h-16 w-28" aria-hidden="true"><path d={routePaths[service.id]} fill="none" stroke="var(--service-accent)" strokeWidth="2" strokeLinecap="round" /><circle cx="20" cy={service.id === "travel" ? 20 : service.id === "recruitment" ? 100 : service.id === "financial" ? 80 : 25} r="4" fill="var(--service-accent)" /></svg><span className="text-xs font-bold tracking-[0.18em] text-hero-muted uppercase">{t("Connected route")}</span></div>
            <h1 className="mt-5 break-words font-display text-[clamp(2.65rem,14vw,4.5rem)] leading-[0.92] tracking-[-0.025em]">{service.name}</h1>
            <p className="mt-5 font-display text-3xl italic text-gold">{service.tagline}</p>
            <p className="mt-5 max-w-xl text-base leading-8 text-hero-muted">{service.introduction}</p>
            {service.mission ? <div className="mt-6 max-w-xl border-l-2 border-gold pl-5"><p className="text-xs font-bold tracking-[0.18em] text-gold uppercase">{t("Our mission")}</p><p className="mt-2 text-base leading-7 text-hero-muted">{service.mission}</p></div> : null}
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/contact" search={{ service: service.id }} className="tactile-button bg-background text-foreground">{t("Enquire about this service")}<ArrowUpRight className="size-4" /></Link>
              <a href="#service-options" className="tactile-button border-hero-foreground/25 bg-transparent text-hero-foreground shadow-none">{t("View options")}<ArrowRight className="size-4" /></a>
            </div>
          </motion.div>
          <motion.div initial={reduced ? false : { opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: reduced ? 0 : 0.08 }} className={`relative mx-auto min-w-0 w-full max-w-xl ${service.id === "logistics" ? "lg:order-1" : ""}`}>
            <div className={`relative overflow-hidden rounded-[1.75rem] border border-hero-foreground/15 shadow-2xl ${service.id === "telecom" ? "aspect-[4/4.4]" : "aspect-[4/3.4]"}`}>
              <img src={service.image.url} alt={service.imageAlt} width="1000" height="850" fetchPriority="high" className="absolute inset-0 size-full object-cover" />
              <div className="absolute inset-0 bg-linear-to-t from-hero/65 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 rounded-full border border-hero-foreground/20 bg-hero/90 px-4 py-2 text-xs font-bold tracking-wider text-hero-foreground uppercase">SINAPI · {service.navName}</div>
            </div>
            <div className={`relative z-10 -mt-16 w-[78%] max-w-xs sm:-mt-20 ${service.id === "logistics" || service.id === "recruitment" ? "ml-auto mr-4" : "ml-4"}`}><TactileObject service={service.id} compact /></div>
          </motion.div>
        </div>
      </section>

      <section id="service-options" className="container-site py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <p className="text-xs font-bold tracking-[0.18em] text-service uppercase">{t("Who it is for")}</p>
            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">{t("A clear starting point.")}</h2>
            <p className="mt-5 text-base leading-8 text-muted-foreground">{service.audience}</p>
            <div className="mt-8 hidden lg:block"><TactileObject service={service.id} /></div>
          </Reveal>
          <Reveal>
            <h3 className="font-display text-3xl">{t("Published service options")}</h3>
            <ul className="mt-6 border-t">
              {service.offerings.map((offering, itemIndex) => <li key={offering} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 border-b py-5"><span className="mt-0.5 grid size-7 place-items-center rounded-full bg-service text-xs font-bold text-primary-foreground"><Check className="size-3.5" /></span><span className="leading-7">{offering}</span><span className="sr-only">{itemIndex + 1}</span></li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="border-y bg-muted/55">
        <div className="container-site py-16 md:py-24">
          <Reveal className="max-w-2xl"><p className="text-xs font-bold tracking-[0.18em] text-service uppercase">{t("Your route through the service")}</p><h2 className="mt-4 font-display text-4xl sm:text-5xl">{t("From enquiry to next step.")}</h2></Reveal>
          <div className="relative mt-12 grid gap-0 md:grid-cols-3 md:gap-8">
            <div className="absolute left-5 top-5 h-[calc(100%-2.5rem)] w-px bg-service/35 md:left-[8%] md:top-5 md:h-px md:w-[84%]" />
            {service.process.map((step, stepIndex) => (
              <Reveal key={step.title} className="relative grid grid-cols-[auto_minmax(0,1fr)] gap-5 pb-10 md:block md:pb-0">
                <div className="relative z-10 grid size-10 place-items-center rounded-full border-4 border-background bg-service font-display text-xl text-primary-foreground">{stepIndex + 1}</div>
                <div className="md:mt-6"><h3 className="font-display text-2xl">{step.title}</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{step.text}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {service.id === "travel" || service.id === "financial" ? (
        <section className="container-site py-16 md:py-20">
          <Reveal><div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"><div><p className="text-xs font-bold tracking-[0.18em] text-service uppercase">{t("Published relationships")}</p><h2 className="mt-3 font-display text-4xl">{service.id === "travel" ? "Airlines shown by SINAPI." : "Banking and payment services."}</h2></div><p className="max-w-md text-sm leading-6 text-muted-foreground">{t("These names and images come from SINAPI’s current website. Availability and commercial terms require direct confirmation.")}</p></div><PartnerLogos items={service.id === "travel" ? airlines : financialPartners} className="mt-8" /></Reveal>
        </section>
      ) : null}

      {serviceFaqs.length ? (
        <section className="container-site grid gap-10 py-16 md:py-24 lg:grid-cols-[0.75fr_1.25fr]">
          <Reveal><p className="text-xs font-bold tracking-[0.18em] text-service uppercase">{t("Useful answers")}</p><h2 className="mt-4 font-display text-4xl sm:text-5xl">{t("Before you begin.")}</h2></Reveal>
          <Accordion type="single" collapsible className="w-full border-t">
            {serviceFaqs.map((faq, faqIndex) => <AccordionItem key={t(faq.question)} value={`faq-${faqIndex}`} className="border-b"><AccordionTrigger className="min-h-16 py-5 text-left text-base font-bold hover:no-underline">{t(faq.question)}</AccordionTrigger><AccordionContent className="pb-6 text-base leading-7 text-muted-foreground">{t(faq.answer)}</AccordionContent></AccordionItem>)}
          </Accordion>
        </section>
      ) : null}

      <section className="container-site pb-16 md:pb-24">
        <div className="rounded-2xl border border-service/30 bg-service/8 p-6 sm:p-8">
          <div className="flex items-start gap-4"><Info className="mt-1 size-5 shrink-0 text-service" /><div><h2 className="font-display text-2xl">{t("Details awaiting confirmation")}</h2><ul className="mt-4 grid gap-2 text-sm leading-6 text-muted-foreground sm:grid-cols-2">{service.confirm.map((item) => <li key={item}><strong className="text-foreground">{t("[TO CONFIRM]")}</strong> {item}</li>)}</ul></div></div>
        </div>
      </section>

      <section className="bg-secondary/45">
        <Link to={next.route} className="container-site group flex min-h-44 items-center justify-between gap-6 py-10" data-service={next.id}>
          <div className="min-w-0"><p className="text-xs font-bold tracking-[0.18em] text-muted-foreground uppercase">{t("Follow the next route")}</p><h2 className="mt-2 break-words font-display text-4xl sm:text-5xl">{t(next.name)}</h2></div>
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-service text-primary-foreground shadow-md transition-transform duration-150 group-hover:translate-x-1"><ArrowRight className="size-6" /></span>
        </Link>
      </section>
    </div>
  );
}
