import { createFileRoute } from "@tanstack/react-router";
import { ServiceChapters } from "@/components/service-chapters";
import { pageMeta } from "@/lib/content";
import { useLanguage } from "@/lib/language";
export const Route = createFileRoute("/services/")({ component: ServicesPage, head: () => ({ meta: pageMeta("Our Services", "Explore SINAPI’s five distinct services: travel, logistics, finance, telecommunications and recruitment.") }) });
function ServicesPage() {
 const { language } = useLanguage(); const fr = language === "fr";
 return <><section className="bg-hero text-hero-foreground"><div className="container-site py-16 md:py-24"><p className="text-xs font-bold tracking-[0.18em] text-gold uppercase">{fr ? "Cinq chemins connectés" : "Five connected routes"}</p><h1 className="mt-5 font-display text-6xl leading-none sm:text-8xl">{fr ? "Des services distincts." : "Distinct services."}<br /><em className="text-gold">{fr ? "Un seul SINAPI." : "One SINAPI."}</em></h1><p className="mt-7 max-w-2xl leading-8 text-hero-muted">{fr ? "Chaque service a son propre parcours. Découvrez les activités présentées par SINAPI et contactez l’équipe adaptée à votre besoin." : "Each service has its own journey. Explore SINAPI’s published activities and find a clear way to contact the team for your need."}</p></div></section><ServiceChapters /></>;
}
