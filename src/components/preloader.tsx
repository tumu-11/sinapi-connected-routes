import { useLanguage } from "@/lib/language";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BrandMark } from "./brand";

const paths = [
  { d: "M40 100C170 100 160 180 300 180", color: "var(--route-travel)" },
  { d: "M560 100C430 100 440 180 300 180", color: "var(--route-logistics)" },
  { d: "M600 260C460 260 440 180 300 180", color: "var(--route-financial)" },
  { d: "M0 260C140 260 160 180 300 180", color: "var(--route-telecom)" },
  { d: "M300 20V180", color: "var(--route-recruitment)" },
];

export function Preloader() {
  const { t } = useLanguage();
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reduced || sessionStorage.getItem("sinapi-intro-seen")) return;
    sessionStorage.setItem("sinapi-intro-seen", "true");
    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 950);
    return () => window.clearTimeout(timer);
  }, [reduced]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-hero text-hero-foreground"
          initial={{ y: 0 }}
          exit={{ y: "-100%", transition: { duration: 0.24, ease: "easeIn" } }}
          onClick={() => setVisible(false)}
          onKeyDown={(event) => { if (event.key === "Escape" || event.key === "Enter") setVisible(false); }}
          role="dialog"
          aria-label="SINAPI introduction"
        >
          <div className="w-full max-w-xl px-6 text-center">
            <svg viewBox="0 0 600 300" className="mx-auto w-full max-w-md" aria-hidden="true">
              {paths.map((path, index) => (
                <motion.path
                  key={path.d}
                  d={path.d}
                  fill="none"
                  stroke={path.color}
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.48, delay: index * 0.045, ease: "easeOut" }}
                />
              ))}
              <motion.g initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.44, duration: 0.2 }}>
                <circle cx="300" cy="180" r="36" fill="var(--hero)" stroke="var(--gold)" strokeWidth="1.5" />
                <path d="M283 195C294 195 290 172 300 172C310 172 306 195 317 195M300 172V156M294 162L300 155L306 162" fill="none" stroke="var(--hero-foreground)" strokeWidth="2.5" strokeLinecap="round" />
              </motion.g>
            </svg>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.38, duration: 0.2 }} className="-mt-4 flex items-center justify-center gap-3">
              <BrandMark className="size-9 text-primary" />
              <span className="font-display text-3xl tracking-wide">{t("Connected routes")}</span>
            </motion.div>
            <button type="button" className="mt-8 min-h-11 px-4 text-xs font-bold tracking-[0.18em] text-hero-muted uppercase underline decoration-current underline-offset-8" onClick={() => setVisible(false)} autoFocus>
              Skip introduction
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
