import { Mail, MessageCircle, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  "Hi Taminul, I found your website and wanted to say hello.",
)}`;

const items = [
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: "Phone",
    value: site.phoneDisplay,
    href: `tel:${site.phone}`,
    icon: Phone,
    external: false,
  },
  {
    label: "WhatsApp",
    value: "Chat on WhatsApp",
    href: whatsappHref,
    icon: MessageCircle,
    external: true,
  },
] as const;

export function ContactDetails({ className }: { className?: string }) {
  return (
    <ul className={cn("space-y-2", className)}>
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <li key={item.label}>
            <a
              href={item.href}
              {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 transition-colors hover:border-accent"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-muted text-accent">
                <Icon size={17} aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {item.label}
                </span>
                <span className="block truncate text-sm font-medium">{item.value}</span>
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
