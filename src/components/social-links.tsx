import type { LucideIcon } from "lucide-react";
import { CodeXml, Github, Linkedin, PenLine, Trophy, Twitter } from "lucide-react";
import { socials } from "@/lib/site";
import { cn } from "@/lib/utils";

const icons: Record<string, LucideIcon> = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Medium: PenLine,
  X: Twitter,
  Codeforces: CodeXml,
  CodeChef: Trophy,
  LeetCode: CodeXml,
};

export function SocialLinks({
  className,
  withLabels = false,
}: {
  className?: string;
  withLabels?: boolean;
}) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-2", className)}>
      {socials.map((social) => {
        const Icon = icons[social.label] ?? CodeXml;
        return (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              title={social.label}
              className={cn(
                "inline-flex items-center gap-2 rounded-md border border-border text-sm text-muted-foreground transition-colors hover:border-accent hover:text-accent",
                withLabels ? "px-3 py-2" : "h-10 w-10 justify-center",
              )}
            >
              <Icon size={17} aria-hidden />
              {withLabels ? <span>{social.label}</span> : <span className="sr-only">{social.label}</span>}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
