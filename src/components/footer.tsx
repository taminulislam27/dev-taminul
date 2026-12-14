import Link from "next/link";
import { ArrowUp, Mail, MessageCircle, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { SocialLinks } from "./social-links";

const explore = [
  { label: "Projects", href: "/projects" },
  { label: "Resume", href: "/resume" },
  { label: "Writing", href: "/blog" },
  { label: "Teaching", href: "/teaching" },
  { label: "Competitive Programming", href: "/competitive-programming" },
  { label: "Activities", href: "/activities" },
  { label: "Now", href: "/now" },
  { label: "Uses", href: "/uses" },
];

const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  "Hi Taminul, I found your website and wanted to say hello.",
)}`;

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-5xl gap-10 px-4 py-12 sm:grid-cols-[1.5fr_1fr_1fr] sm:px-6">
        <div>
          <p className="font-semibold">
            {site.name}
            <span className="text-accent">.</span>
          </p>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">{site.tagline}</p>
          <p className="mt-3 inline-flex items-center gap-2 text-sm text-muted-foreground">
            <span aria-hidden className="h-2 w-2 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
            {site.availability}
          </p>
          <SocialLinks className="mt-4" />
        </div>

        <nav aria-label="Explore">
          <p className="font-mono text-xs uppercase tracking-wider text-accent">Explore</p>
          <ul className="mt-3 space-y-2 text-sm">
            {explore.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted-foreground transition-colors hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-accent">Contact</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-accent">
                <Mail size={15} aria-hidden /> {site.email}
              </a>
            </li>
            <li>
              <a href={`tel:${site.phone}`} className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-accent">
                <Phone size={15} aria-hidden /> {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-accent"
              >
                <MessageCircle size={15} aria-hidden /> Chat on WhatsApp
              </a>
            </li>
          </ul>
          <Link
            href="/#top"
            className="mt-5 inline-flex items-center gap-1.5 text-sm text-accent underline-offset-4 hover:underline"
          >
            <ArrowUp size={14} aria-hidden /> Back to top
          </Link>
        </div>
      </div>

      <div className="border-t border-border">
        <p className="mx-auto max-w-5xl px-4 py-4 text-xs text-muted-foreground sm:px-6">
          © {new Date().getFullYear()} {site.name}. Built with Next.js.
        </p>
      </div>
    </footer>
  );
}
