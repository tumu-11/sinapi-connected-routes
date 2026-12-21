import { Link, useRouterState } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Menu, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "./brand";
import { TactileLink } from "./tactile-link";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import type { AppPath } from "@/lib/content";
import { LanguageSwitcher, useLanguage } from "@/lib/language";
import { cn } from "@/lib/utils";

const navigation: { label: string; to: AppPath }[] = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Our network", to: "/network" },
  { label: "Partners", to: "/partners" },
];

export function SiteHeader() {
  const { t } = useLanguage();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isActive = (to: AppPath) => to === "/" ? pathname === "/" : to === "/services" ? pathname.startsWith("/services") : pathname === to;

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <div className="container-site flex h-20 items-center justify-between gap-4">
        <Link to="/" aria-label="SINAPI Company home" className="shrink-0 rounded-md"><BrandLogo /></Link>
        <nav aria-label="Main navigation" className="hidden min-w-0 flex-1 overflow-x-auto lg:block">
          <ul className="mx-auto flex w-max items-center gap-1 rounded-full border bg-muted/55 p-1 shadow-inner">
            {navigation.map((item) => {
              const active = isActive(item.to);
              return (
                <li key={item.to} className="relative">
                  {active ? <motion.span layoutId="active-navigation" className="absolute inset-0 rounded-full bg-card shadow-xs" transition={{ duration: 0.28, ease: "easeOut" }} /> : null}
                  <Link to={item.to} aria-current={active ? "page" : undefined} className={cn("relative z-10 flex min-h-10 items-center rounded-full px-4 text-sm font-semibold transition-colors duration-150", active ? "text-foreground" : "text-muted-foreground hover:text-foreground")}>{t(item.label)}</Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex items-center gap-3"><LanguageSwitcher /><div className="hidden lg:block"><TactileLink to="/contact" arrow>{t("Start an enquiry")}</TactileLink></div></div>
        <Sheet>
          <SheetTrigger asChild>
            <button type="button" className="tactile-button size-12 bg-card p-0 lg:hidden" aria-label="Open navigation"><Menu className="size-5" /></button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[90vw] max-w-md overflow-y-auto overscroll-contain border-hero-foreground/15 bg-hero p-0 text-hero-foreground sm:max-w-md">
            <div className="flex min-h-full flex-col px-6 pb-8 pt-20">
              <SheetTitle className="font-display text-4xl font-normal text-hero-foreground">Where can we<br /><em className="text-gold">take you?</em></SheetTitle>
              <SheetDescription className="mt-3 text-sm leading-relaxed text-hero-muted">Five services, connected through one SINAPI team.</SheetDescription>
              <nav aria-label="Mobile navigation" className="mt-10">
                <ul className="divide-y divide-hero-foreground/12 border-y border-hero-foreground/12">
                  {[...navigation, { label: "Contact", to: "/contact" as AppPath }].map((item, index) => (
                    <li key={item.to}>
                      <SheetClose asChild>
                        <Link
                          to={item.to}
                          aria-current={isActive(item.to) ? "page" : undefined}
                          className={cn("group relative flex min-h-14 items-center justify-between gap-4 overflow-hidden rounded-lg px-3 py-3 text-lg font-semibold transition-colors", isActive(item.to) ? "bg-hero-foreground/10 text-gold" : "text-hero-foreground")}
                        >
                          {isActive(item.to) ? <motion.span layoutId="mobile-active-navigation" className="absolute inset-0 rounded-lg border border-gold/25" transition={{ type: "spring", stiffness: 420, damping: 34 }} /> : null}
                          <span className="relative z-10 flex items-center gap-4">
                            <span className={cn("size-2 rounded-full", isActive(item.to) ? "bg-gold shadow-[0_0_0_4px_color-mix(in_oklab,var(--gold)_18%,transparent)]" : "bg-hero-foreground/25")} />
                            <span className="text-[10px] tracking-widest text-hero-muted">0{index + 1}</span>
                            {t(item.label)}
                          </span>
                          <ArrowUpRight className="relative z-10 size-4 text-gold transition-transform duration-150 group-hover:translate-x-0.5" />
                        </Link>
                      </SheetClose>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-auto pt-10 text-sm text-hero-muted"><p>38 Chaussée du P.L. Rwagasore</p><p>Bujumbura, Burundi</p></div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
