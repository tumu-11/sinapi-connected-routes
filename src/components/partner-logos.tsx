import { cn } from "@/lib/utils";

interface Partner { name: string; image: { url: string } }

export function PartnerLogos({ items, className, eager = false }: { items: Partner[]; className?: string; eager?: boolean }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {items.map((partner) => (
        <div key={partner.name} className="grid h-14 min-w-24 flex-1 place-items-center rounded-lg border border-foreground/10 bg-card px-3 shadow-xs">
          <img src={partner.image.url} alt={`${partner.name} logo`} width="120" height="42" loading={eager ? "eager" : "lazy"} className="max-h-10 max-w-28 object-contain" />
        </div>
      ))}
    </div>
  );
}
