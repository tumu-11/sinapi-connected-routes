import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { services, airlines, financialPartners } from "@/lib/content";
import { useLanguage } from "@/lib/language";
import { localizeService } from "@/lib/service-translations";
import { TactileObject } from "./tactile-object";
import { PartnerLogos } from "./partner-logos";
import { Reveal } from "./reveal";

export function ServiceChapters() {
  const { language, t } = useLanguage();
  return <div>{services.map((original, index) => {
    const service = localizeService(original, language);
    return <section key={service.id} data-service={service.id} className={`border-t ${index % 2 ? "bg-muted/45" : "bg-background"}`}>
      <div className="container-site grid min-w-0 gap-8 py-12 md:grid-cols-[0.7fr_1fr_1.15fr] md:gap-10 md:py-16">
        <div className="flex min-w-0 items-center gap-5 md:block"><span className="font-display text-6xl text-service/65">{service.number}</span><div className="hidden md:mt-7 md:block"><TactileObject service={service.id} compact /></div><p className="max-w-32 text-[10px] font-bold tracking-[0.18em] text-muted-foreground uppercase md:mt-4">{language === "fr" ? "Un chemin. Un service." : "One route. One service."}</p></div>
        <Reveal className="flex min-w-0 flex-col justify-center"><p className="text-xs font-bold tracking-[0.16em] text-service uppercase">{service.tagline}</p><h3 className="mt-4 font-display text-4xl leading-none sm:text-5xl">{service.name}</h3><p className="mt-5 text-sm leading-7 text-muted-foreground">{service.summary}</p><Link to={service.route} className="group mt-7 inline-flex min-h-11 w-fit items-center gap-3 border-b border-service pb-2 text-sm font-bold text-foreground">{language === "fr" ? "Découvrir ce service" : "Explore this service"}<ArrowUpRight className="size-4 text-service transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></Link></Reveal>
        <Reveal className="relative min-w-0"><div className="group relative aspect-[4/2.8] overflow-hidden rounded-2xl border border-foreground/10"><img src={service.image.url} alt={service.imageAlt} width="720" height="504" loading="lazy" className="size-full object-cover transition-transform duration-300 group-hover:scale-105" /><div className="absolute inset-0 bg-linear-to-t from-foreground/50 to-transparent" /><div className="absolute bottom-4 left-4 rounded-full bg-card px-3 py-2 text-[10px] font-bold tracking-widest text-foreground uppercase">SINAPI / {service.navName}</div></div>{service.id === "travel" ? <PartnerLogos items={airlines.slice(0, 3)} className="mt-3" /> : service.id === "financial" ? <PartnerLogos items={financialPartners.slice(0, 3)} className="mt-3" /> : <div className="mt-4 flex items-center gap-3"><span className="h-px flex-1 bg-service/30" /><span className="text-xs text-muted-foreground">{t("Connected by SINAPI")}</span></div>}</Reveal>
      </div>
    </section>;
  })}</div>;
}
