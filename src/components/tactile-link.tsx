import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { AppPath } from "@/lib/content";

export function TactileLink({ to, children, variant = "primary", className, arrow = false }: { to: AppPath; children: ReactNode; variant?: "primary" | "secondary" | "light" | "outline"; className?: string; arrow?: boolean }) {
  return (
    <Link
      to={to}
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
    </Link>
  );
}
