import { useLanguage } from "@/lib/language";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { BrandMark } from "./brand";
import { contactDetails, services } from "@/lib/content";

const footerRoutes = [
  "var(--route-travel)",
  "var(--route-logistics)",
  "var(--route-financial)",
  "var(--route-telecom)",
  "var(--route-recruitment)",
];

export function SiteFooter() {
  const { t } = useLanguage();
  return (
    <footer className="relative overflow-hidden bg-hero text-hero-foreground">
      <svg viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true" className="block h-10 w-full">
        {footerRoutes.map((color, index) => (
          <path
            key={color}
            d={`M0 ${6 + index * 7} H${520 + index * 20} L${560 + index * 20} 20 H1200`}
            fill="none"
            stroke={color}
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <div className="container-site py-14 md:py-20">
        <div className="grid gap-12 border-b border-hero-foreground/15 pb-12 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1.1fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-3 rounded-md" aria-label="SINAPI home"><BrandMark className="size-12 text-primary" /><span className="font-display text-3xl">{t("SINAPI")}<em className="text-gold">{t("Company")}</em></span></Link>
            <p className="mt-5 max-w-xs text-sm leading-7 text-hero-muted">{t("Different needs. Different journeys. One connected multiservice company in Burundi.")}</p>
            <div className="mt-6 flex gap-3">
              <a href={contactDetails.instagram} target="_blank" rel="noreferrer" className="grid size-11 place-items-center rounded-full border border-hero-foreground/20 transition-colors hover:bg-hero-foreground/10" aria-label="SINAPI on Instagram"><Instagram className="size-4" /></a>
              <a href={contactDetails.facebook} target="_blank" rel="noreferrer" className="grid size-11 place-items-center rounded-full border border-hero-foreground/20 transition-colors hover:bg-hero-foreground/10" aria-label="SINAPI on Facebook"><Facebook className="size-4" /></a>
            </div>
          </div>
          <div>
            <h2 className="text-xs font-bold tracking-[0.18em] text-gold uppercase">{t("Explore")}</h2>
            <ul className="mt-5 space-y-3 text-sm text-hero-muted">
              <li><Link className="inline-flex min-h-8 items-center hover:text-hero-foreground" to="/about">{t("About SINAPI")}</Link></li>
              <li><Link className="inline-flex min-h-8 items-center hover:text-hero-foreground" to="/network">{t("Our network")}</Link></li>
              <li><Link className="inline-flex min-h-8 items-center hover:text-hero-foreground" to="/partners">{t("Partners")}</Link></li>
              <li><Link className="inline-flex min-h-8 items-center hover:text-hero-foreground" to="/contact">{t("Contact")}</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-bold tracking-[0.18em] text-gold uppercase">{t("Services")}</h2>
            <ul className="mt-5 space-y-3 text-sm text-hero-muted">
              {services.map((service) => (
                <li key={service.id}>
                  <Link className="group inline-flex min-h-8 items-center gap-3 hover:text-hero-foreground" to={service.route}>
                    <span
                      aria-hidden="true"
                      className="h-[3px] w-5 shrink-0 rounded-full transition-transform duration-150 group-hover:scale-x-125"
                      style={{ backgroundColor: `var(--route-${service.id})` }}
                    />
                    {t(service.name)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-bold tracking-[0.18em] text-gold uppercase">{t("Find your route")}</h2>
            <ul className="mt-5 space-y-4 text-sm text-hero-muted">
              <li><a href={contactDetails.phoneHref} className="flex min-h-11 items-center gap-3 hover:text-hero-foreground"><Phone className="size-4 shrink-0 text-gold" />{contactDetails.phone}</a></li>
              <li><a href={`mailto:${contactDetails.email}`} className="flex min-h-11 items-center gap-3 break-all hover:text-hero-foreground"><Mail className="size-4 shrink-0 text-gold" />{contactDetails.email}</a></li>
              <li><a href={contactDetails.map} target="_blank" rel="noreferrer" className="flex items-start gap-3 leading-6 hover:text-hero-foreground"><MapPin className="mt-1 size-4 shrink-0 text-gold" /><span>{contactDetails.address}</span><ArrowUpRight className="mt-1 size-3 shrink-0" /></a></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-6 text-xs leading-5 text-hero-muted sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} SINAPI Company. All rights reserved.</p><p>{t("Connected routes · Built around your needs")}</p></div>
      </div>
    </footer>
  );
}
