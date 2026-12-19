import logo from "@/assets/sinapi-logo.png.asset.json";
import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={cn("size-10", className)} aria-hidden="true">
      <rect x="1" y="1" width="46" height="46" rx="14" fill="currentColor" />
      <path d="M10 32C17 32 16 19 24 19C32 19 31 32 38 32M24 19V9M20 13L24 8L28 13" fill="none" stroke="var(--hero-foreground)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M30 15C36 12 39 15 37 20C33 21 30 19 30 15Z" fill="var(--gold)" />
      <circle cx="10" cy="32" r="2.5" fill="var(--route-travel)" />
      <circle cx="38" cy="32" r="2.5" fill="var(--route-logistics)" />
    </svg>
  );
}

export function BrandLogo({ className }: { className?: string }) {
  return <img src={logo.url} alt="SINAPI Company" width="174" height="74" className={cn("h-14 w-auto object-contain", className)} />;
}
