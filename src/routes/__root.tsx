import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, Link, createRootRouteWithContext, useRouter, useRouterState, HeadContent, Scripts, retainSearchParams, type ErrorComponentProps } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Preloader } from "@/components/preloader";
import { LanguageProvider } from "@/lib/language";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";

function NotFoundComponent() {
  return <main className="grid min-h-[70vh] place-items-center bg-background px-6 py-20 text-center"><div><p className="text-xs font-bold tracking-[0.2em] text-primary uppercase">Route not found</p><h1 className="mt-4 font-display text-7xl">This path ends here.</h1><p className="mx-auto mt-4 max-w-md text-muted-foreground">The page may have moved. Return to the connected-routes map to find your way.</p><Link to="/" className="tactile-button mt-8 bg-primary text-primary-foreground">Return home</Link></div></main>;
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);
  return <main className="grid min-h-[70vh] place-items-center bg-background px-6 py-20 text-center"><div><h1 className="font-display text-5xl">This page did not load.</h1><p className="mt-4 text-muted-foreground">Try the route again, or return to the homepage.</p><div className="mt-8 flex flex-wrap justify-center gap-4"><button onClick={() => { router.invalidate(); reset(); }} className="tactile-button bg-primary text-primary-foreground">Try again</button><Link to="/" className="tactile-button bg-card">Go home</Link></div></div></main>;
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  validateSearch: (search: Record<string, unknown>): { lang?: string } => typeof search["lang"] === "string" ? { lang: search["lang"] } : {},
  search: { middlewares: [retainSearchParams(["lang"])] },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "SINAPI Company | Connected routes" },
      { name: "description", content: "SINAPI connects travel, logistics, financial services, telecommunications and recruitment in Burundi." },
      { name: "author", content: "SINAPI Company" },
      { property: "og:title", content: "SINAPI Company | Connected routes" },
      { property: "og:description", content: "Five services. One connected company." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "stylesheet", href: appCss }, { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return <html lang="en"><head><HeadContent /></head><body>{children}<Scripts /></body></html>;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const reduced = useReducedMotion();
  return (
    <QueryClientProvider client={queryClient}><LanguageProvider>
      <a href="#main-content" className="fixed left-4 top-3 z-[110] -translate-y-24 rounded-md bg-background px-4 py-3 font-bold text-foreground shadow-lg focus:translate-y-0">Skip to content</a>
      <Preloader />
      <SiteHeader />
      <motion.main id="main-content" key={pathname} initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.3, ease: "easeOut" }}>
        <Outlet />
      </motion.main>
      <SiteFooter />
      <FloatingWhatsApp />
    </LanguageProvider></QueryClientProvider>
  );
}
