import type { LucideIcon } from "lucide-react";
import { Braces, Database, Layers, Sparkles, Wrench } from "lucide-react";
import { resume } from "@/lib/resume";
import { Card, Tag } from "./section";
import { Reveal } from "./reveal";

// Keys must match the group names in resume.ts skills.
const icons: Record<string, LucideIcon> = {
  Languages: Braces,
  "Frameworks & Libraries": Layers,
  "Database & Auth": Database,
  Tools: Wrench,
  Strengths: Sparkles,
};

export function SkillsGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {resume.skills.map((group, i) => {
        const Icon = icons[group.group] ?? Braces;
        return (
          <Reveal key={group.group} className="h-full" delay={Math.min(i, 5) * 0.07}>
          <Card className="h-full">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <Icon size={19} aria-hidden />
              </span>
              <div>
                <h3 className="font-semibold">{group.group}</h3>
                <p className="text-xs text-muted-foreground">{group.items.length} skills</p>
              </div>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item}>
                  <Tag>{item}</Tag>
                </li>
              ))}
            </ul>
          </Card>
          </Reveal>
        );
      })}
    </div>
  );
}
