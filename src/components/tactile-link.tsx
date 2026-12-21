import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { AppPath } from "@/lib/content";

const MotionLink = motion.create(Link);

export function TactileLink({ to, children, variant = "primary", className, arrow = false }: { to: AppPath; children: ReactNode; variant?: "primary" | "secondary" | "light" | "outline"; className?: string; arrow?: boolean }) {
  const reduced = useReducedMotion();
  return (
    <MotionLink
      to={to}
      whileHover={reduced ? undefined : { y: -3, scale: 1.02 }}
      whileTap={reduced ? undefined : { y: 2, scale: 0.98 }}
      transition={{ type: "spring", stiffness: 360, damping: 24 }}
      className={cn(
        "tactile-button",
        variant === "primary" && "bg-primary text-primary-foreground",
        variant === "secondary" && "bg-secondary text-secondary-foreground",
        variant === "light" && "bg-background text-foreground",
        variant === "outline" && "bg-transparent text-foreground shadow-none",
        className,
      )}
    >
      {children}
      {arrow ? <ArrowUpRight className="size-4" aria-hidden="true" /> : null}
    </MotionLink>
  );
}
