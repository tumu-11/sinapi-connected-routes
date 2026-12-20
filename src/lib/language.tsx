import { createContext, useContext, type ReactNode } from "react";
import { useNavigate, useRouterState } from "@tanstack/react-router";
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
  return <div className="flex shrink-0 items-center rounded-full border bg-card p-1" aria-label="Website language">{(["en", "fr"] as const).map((lang) => <button key={lang} type="button" aria-label={lang === "en" ? "Read in English" : "Lire en français"} aria-pressed={language === lang} onClick={() => navigate({ to: ".", search: (previous) => ({ ...previous, lang }), resetScroll: false })} className={`min-h-9 min-w-10 rounded-full px-2 text-xs font-extrabold transition-colors ${language === lang ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>{lang.toUpperCase()}</button>)}</div>;
}
