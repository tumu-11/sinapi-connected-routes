import { createContext, useContext, type ReactNode } from "react";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { motion } from "motion/react";
import { translations } from "./translations";

export type Language = "en" | "fr";
const LanguageContext = createContext<{ language: Language; t: (text: string) => string }>({ language: "en", t: (text) => text });
export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useRouterState({ select: (state) => state.location.search["lang"] });
  const language: Language = lang === "fr" ? "fr" : "en";
  return <LanguageContext.Provider value={{ language, t: (text) => language === "fr" ? translations[text] ?? text : text }}>{children}</LanguageContext.Provider>;
}
export function useLanguage() { return useContext(LanguageContext); }
export function LanguageSwitcher() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  return (
    <div className="flex shrink-0 items-center rounded-full border bg-card p-1 shadow-inner" aria-label="Website language">
      {(["fr", "en"] as const).map((lang) => {
        const active = language === lang;
        return (
          <motion.button
            key={lang}
            type="button"
            aria-label={lang === "en" ? "Read in English" : "Lire en français"}
            aria-pressed={active}
            onClick={() => navigate({ to: ".", search: (previous) => ({ ...previous, lang }), resetScroll: false })}
            whileTap={{ scale: 0.9 }}
            className={`relative min-h-9 min-w-10 rounded-full px-2 text-xs font-extrabold transition-colors ${active ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
          >
            {active ? (
              <motion.span
                layoutId="language-selection"
                className="absolute inset-0 rounded-full bg-primary shadow-sm"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            ) : null}
            <span className="relative z-10">{lang.toUpperCase()}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
