import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircleMore,
  Phone,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { EnquiryForm } from "@/components/enquiry-form";
import { contactDetails, pageMeta, type ServiceId } from "@/lib/content";
import { useLanguage } from "@/lib/language";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { service?: string } =>
    typeof search["service"] === "string" ? { service: search["service"] } : {},
  component: ContactPage,
  head: () => ({
    meta: pageMeta(
      "Contact",
      "Contact SINAPI Company in Bujumbura by telephone, email, WhatsApp or a private service enquiry.",
    ),
  }),
});

function ContactPage() {
  const { service } = Route.useSearch();
  const { language, t } = useLanguage();
  const reduced = useReducedMotion();
  const c = (en: string, fr: string) => (language === "fr" ? fr : en);
  const selected = ["travel", "logistics", "financial", "telecom", "recruitment"].includes(
    service ?? "",
  )
    ? (service as ServiceId)
    : undefined;

  const directItems = [
    {
      Icon: Phone,
      label: t("Phone"),
      text: contactDetails.phone,
      href: contactDetails.phoneHref,
    },
    {
      Icon: Mail,
      label: t("Email"),
      text: contactDetails.email,
      href: `mailto:${contactDetails.email}`,
    },
    {
      Icon: MessageCircleMore,
      label: "WhatsApp",
      text: contactDetails.phone,
      href: contactDetails.whatsapp,
    },
    {
      Icon: MapPin,
      label: c("Visit SINAPI", "Rendez visite à SINAPI"),
      text: contactDetails.address,
      href: contactDetails.map,
    },
  ];

  return (
    <>
      <motion.section
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="bg-hero text-hero-foreground"
      >
        <div className="container-site py-14 md:py-20">
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
            className="text-xs font-bold tracking-[0.18em] text-gold uppercase"
          >
            {t("Contact")}
          </motion.p>
          <motion.h1
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: reduced ? 0 : 0.06 }}
            className="mt-5 font-display text-6xl leading-none sm:text-8xl"
          >
            {c("Let’s connect", "Parlons de")}
            <br />
            <em className="text-gold">{c("your next step.", "votre prochaine étape.")}</em>
          </motion.h1>
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: reduced ? 0 : 0.16 }}
            className="mt-7 max-w-xl leading-8 text-hero-muted"
          >
            {c(
              "Choose the service you need and tell SINAPI how it can help. Or use a published contact channel directly.",
              "Choisissez votre service et expliquez à SINAPI comment vous aider. Vous pouvez aussi utiliser directement les coordonnées publiées.",
            )}
          </motion.p>
        </div>
      </motion.section>

      <section className="container-site grid gap-12 py-14 md:py-20 lg:grid-cols-[0.8fr_1.2fr]">
        <motion.div
          initial={reduced ? false : { opacity: 0, x: -18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.42, ease: "easeOut" }}
        >
          <h2 className="font-display text-4xl">{c("A direct conversation.", "Une conversation directe.")}</h2>
          <div className="mt-7 space-y-2">
            {directItems.map((item, index) => (
              <motion.a
                key={item.label}
                href={item.href}
                {...(item.href.startsWith("https") ? { target: "_blank", rel: "noreferrer" } : {})}
                initial={reduced ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.28, delay: reduced ? 0 : index * 0.06 }}
                whileHover={reduced ? undefined : { x: 6 }}
                whileTap={reduced ? undefined : { scale: 0.99 }}
                className="group grid min-h-20 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-xl border-b px-2 py-4 transition-colors duration-150 hover:bg-muted/55"
              >
                <motion.span
                  whileHover={reduced ? undefined : { rotate: -5, scale: 1.08 }}
                  className="tactile-panel grid size-11 place-items-center rounded-xl"
                >
                  <item.Icon className="size-4 text-primary" />
                </motion.span>
                <span className="min-w-0">
                  <span className="block text-xs font-bold text-muted-foreground">{item.label}</span>
                  <span className="mt-1 block break-words text-sm leading-6">{item.text}</span>
                </span>
                <ArrowUpRight className="size-4 text-primary transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </motion.a>
            ))}
          </div>
          <p className="mt-6 text-sm leading-7 text-muted-foreground">
            {c(
              "Published branch hours: 24/24 Monday–Saturday, closed Sunday. Confirm availability for your selected service.",
              "Horaires d’agence publiés : 24h/24 du lundi au samedi, fermé dimanche. Confirmez la disponibilité de votre service.",
            )}
          </p>
          <div className="mt-7 flex gap-3">
            <motion.a
              href={contactDetails.instagram}
              target="_blank"
              rel="noreferrer"
              whileHover={reduced ? undefined : { y: -3, rotate: -4 }}
              whileTap={{ scale: 0.94 }}
              className="grid size-11 place-items-center rounded-full border"
              aria-label="SINAPI Instagram"
            >
              <Instagram className="size-4" />
            </motion.a>
            <motion.a
              href={contactDetails.facebook}
              target="_blank"
              rel="noreferrer"
              whileHover={reduced ? undefined : { y: -3, rotate: 4 }}
              whileTap={{ scale: 0.94 }}
              className="grid size-11 place-items-center rounded-full border"
              aria-label="SINAPI Facebook"
            >
              <Facebook className="size-4" />
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={reduced ? false : { opacity: 0, x: 18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.42, ease: "easeOut" }}
        >
          <EnquiryForm initialService={selected} />
        </motion.div>
      </section>
    </>
  );
}
