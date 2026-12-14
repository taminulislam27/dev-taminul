import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

export function Section({
  id,
  title,
  subtitle,
  href,
  hrefLabel,
  children,
  className,
}: {
  id?: string;
  title: string;
  subtitle?: string;
  href?: string;
  hrefLabel?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("mx-auto max-w-5xl scroll-mt-24 px-4 py-14 sm:px-6", className)}>
      <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
          {subtitle && <p className="mt-2 max-w-xl text-muted-foreground">{subtitle}</p>}
        </div>
        {href && (
          <Link
            href={href}
            className="group inline-flex items-center gap-1 text-sm text-accent underline-offset-4 hover:underline"
          >
            {hrefLabel ?? "View all"}{" "}
            <ArrowRight
              size={14}
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
            />
          </Link>
        )}
      </Reveal>
      {children}
    </section>
  );
}

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-card p-5 transition-[border-color,transform] duration-300 ease-[var(--ease-out-expo)] hover:border-accent/60",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground">
      {children}
    </span>
  );
}
