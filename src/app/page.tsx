import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  AppWindow,
  BriefcaseBusiness,
  Download,
  Globe,
  MessageCircle,
  Quote,
  Server,
} from "lucide-react";
import { aboutParagraphs, heroRoles, site, socials, stats } from "@/lib/site";
import { featuredProjects } from "@/lib/projects";
import { resume } from "@/lib/resume";
import { services, serviceProcess } from "@/lib/services";
import { testimonials } from "@/lib/testimonials";
import { Card, Section, Tag } from "@/components/section";
import { ProjectCard } from "@/components/project-card";
import { PostCard } from "@/components/post-card";
import { JsonLd } from "@/components/json-ld";
import { ContactForm } from "@/components/contact-form";
import { ContactDetails } from "@/components/contact-details";
import { SkillsGrid } from "@/components/skills";
import { Reveal } from "@/components/reveal";
import { Typewriter } from "@/components/typewriter";
import { CodeCard } from "@/components/code-card";
import { SocialLinks } from "@/components/social-links";
import { getAllPosts } from "@/lib/posts";
import { photos } from "@/lib/gallery";

const beyond = [
  { when: "2025–26", title: "Organizer, Hult Prize at University of Barishal" },
  { when: "26 Dec 2026", title: "Campus Ambassador, International AI Builders Congress" },
  { when: "2025", title: "Campus Ambassador, Phitron (Phitronista'25)" },
  { when: "Hackathon", title: "Batch Winner (11th Batch), Onebyzero Edu Problem-Solving Hackathon" },
];

const medium = socials.find((s) => s.label === "Medium")!;

const serviceIcons = { app: AppWindow, api: Server, site: Globe } as const;

const whatsappProjectHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  "Hi Taminul, I found your website and want to discuss a project.",
)}`;

// Structured data for search engines. Only profile links known to be correct are listed here.
const verifiedProfiles = ["GitHub", "Medium", "X", "CodeChef"];
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: site.designation,
  description: site.description,
  email: site.email,
  telephone: site.phone,
  affiliation: { "@type": "CollegeOrUniversity", name: "University of Barishal" },
  sameAs: socials.filter((s) => verifiedProfiles.includes(s.label)).map((s) => s.href),
};

export default async function Home() {
  const latestPosts = (await getAllPosts()).slice(0, 3);

  return (
    <>
      <JsonLd data={personJsonLd} />

      <section className="hero-glow mx-auto grid max-w-5xl items-center gap-10 px-4 pb-16 pt-16 sm:px-6 sm:pt-24 md:grid-cols-[1fr_auto]">
        <div>
          <Reveal y={12}>
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
              <span aria-hidden className="h-2 w-2 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
              {site.availability}
            </p>
          </Reveal>
          <Reveal delay={0.06} y={12}>
            <p className="mt-5 font-mono text-sm text-accent">Hello, world.</p>
          </Reveal>
          <Reveal delay={0.12} y={12}>
            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">Hi, I&apos;m {site.shortName}.</h1>
          </Reveal>
          <Reveal delay={0.18} y={12}>
            <p className="mt-3 font-mono text-sm uppercase tracking-wider text-accent">
              <Typewriter phrases={heroRoles} />
            </p>
          </Reveal>
          <Reveal delay={0.24} y={12}>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground sm:text-xl">{site.intro}</p>
          </Reveal>

          <Reveal delay={0.3} y={12}>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-medium text-accent-foreground transition-[opacity,transform] duration-300 ease-[var(--ease-out-expo)] hover:opacity-90 active:scale-[0.98] motion-reduce:transition-none"
            >
              Let&apos;s talk{" "}
              <ArrowRight
                size={16}
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
              />
            </Link>
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-medium transition-colors hover:bg-muted"
            >
              View projects
            </Link>
            {resume.pdf && (
              <a
                href={resume.pdf}
                download
                className="inline-flex items-center gap-2 rounded-md px-3 py-3 text-sm text-accent underline-offset-4 hover:underline"
              >
                <Download size={16} aria-hidden /> Download resume
              </a>
            )}
          </div>
          </Reveal>

          <Reveal delay={0.36} y={12}>
            <SocialLinks className="mt-6" />
          </Reveal>
        </div>

        <Reveal delay={0.2} y={12} className="justify-self-center">
          <Image
            src={photos.portraitNew.src}
            alt={photos.portraitNew.alt}
            width={photos.portraitNew.width}
            height={photos.portraitNew.height}
            priority
            sizes="(min-width: 768px) 288px, 224px"
            className="h-56 w-56 object-contain md:h-72 md:w-72"
          />
        </Reveal>
      </section>

      <section aria-label="Highlights" className="border-y border-border bg-surface">
        <dl className="mx-auto grid max-w-5xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} className="flex flex-col-reverse" delay={i * 0.07} y={10}>
              <dt className="mt-1 text-sm text-muted-foreground">{s.label}</dt>
              <dd className="text-2xl font-bold tracking-tight sm:text-3xl">{s.value}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <Section
        id="projects"
        title="Projects"
        subtitle="Full-stack booking platforms and web apps, built to solve real problems."
        href="/projects"
        hrefLabel="All projects"
      >
        <div className="grid gap-4 md:grid-cols-3">
          {featuredProjects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </Section>

      <Section
        id="services"
        title="What I can build for you"
        subtitle="Web apps, APIs and sites for clients, teams and students — tell me what you're building."
        className="border-y border-border bg-surface"
      >
        <div className="grid gap-4 md:grid-cols-3">
          {services.map((service, i) => {
            const Icon = serviceIcons[service.icon];
            return (
              <Reveal key={service.title} className="h-full" delay={i * 0.07}>
              <Card className="flex h-full flex-col">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <Icon size={20} aria-hidden />
                </span>
                <h3 className="mt-4 font-semibold">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.body}</p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
                  {service.tags.map((t) => (
                    <li key={t}>
                      <Tag>{t}</Tag>
                    </li>
                  ))}
                </ul>
              </Card>
              </Reveal>
            );
          })}
        </div>

        <ol className="mt-8 grid gap-4 sm:grid-cols-3">
          {serviceProcess.map((step, i) => (
            <li key={step.step}>
              <Reveal delay={i * 0.08} y={10}>
                <p className="font-mono text-sm text-accent">0{i + 1}</p>
                <p className="mt-1 font-medium">{step.step}</p>
                <p className="mt-1 text-sm text-muted-foreground">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href="/#contact"
            className="group inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-medium text-accent-foreground transition-[opacity,transform] duration-300 ease-[var(--ease-out-expo)] hover:opacity-90 active:scale-[0.98] motion-reduce:transition-none"
          >
            Start a project{" "}
            <ArrowRight
              size={16}
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
            />
          </Link>
          <a
            href={whatsappProjectHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-accent underline-offset-4 hover:underline"
          >
            <MessageCircle size={16} aria-hidden /> Or message me on WhatsApp
          </a>
        </div>
      </Section>

      <Section
        id="experience"
        title="Experience"
        subtitle="Current web development, internship and teaching-lead roles."
        href="/resume"
        hrefLabel="Full resume"
      >
        <div className="grid gap-4 md:grid-cols-2">
          {resume.experience.filter((role) => role.featured).map((role, i) => (
            <Reveal key={`${role.org}-${role.title}`} className="h-full" delay={i * 0.07}>
            <Card className="h-full">
              <div className="flex gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-muted text-accent">
                  <BriefcaseBusiness size={17} aria-hidden />
                </span>
                <div>
                  <p className="font-mono text-xs text-accent">
                    {role.period}
                    {role.type ? ` · ${role.type}` : ""}
                  </p>
                  <h3 className="mt-1 font-semibold">
                    {role.title} <span className="font-normal text-muted-foreground">· {role.org}</span>
                  </h3>
                </div>
              </div>
              <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                {role.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        id="skills"
        title="Skills"
        subtitle="The tools I reach for when I build, grouped by how I use them."
        href="/resume"
        hrefLabel="See them in my resume"
        className="border-t border-border"
      >
        <SkillsGrid />
      </Section>

      {testimonials.length > 0 && (
        <Section
          id="testimonials"
          title="Kind words"
          subtitle="What people I've worked with say."
          className="border-t border-border"
        >
          <div className="grid gap-4 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} className="h-full" delay={i * 0.07}>
              <Card className="h-full">
                <Quote size={18} aria-hidden className="text-accent" />
                <blockquote className="mt-3 leading-relaxed text-muted-foreground">“{t.quote}”</blockquote>
                <p className="mt-4 text-sm font-medium">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.role}</p>
              </Card>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      <Section
        id="about"
        title="About me"
        subtitle="A CSE student becoming a MERN developer — full-stack apps, competitive programming and teaching."
        href="/about"
        hrefLabel="Read the full story"
        className="border-t border-border"
      >
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
          <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
            {aboutParagraphs.slice(0, 3).map((p, i) => (
              <p key={i} className={i === 0 ? "text-foreground" : undefined}>
                {p}
              </p>
            ))}
            <p>{aboutParagraphs[aboutParagraphs.length - 1]}</p>
          </div>
          </Reveal>

          <div className="space-y-4">
            <CodeCard />
            <Reveal delay={0.16}>
              <Image
                src={photos.friends.src}
                alt={photos.friends.alt}
                width={photos.friends.width}
                height={photos.friends.height}
                sizes="(min-width: 1024px) 360px, 100vw"
                className="h-auto w-full rounded-xl border border-border"
              />
            </Reveal>
          </div>
        </div>
      </Section>

      <Section
        title="Writing"
        subtitle="Notes on programming, learning and teaching."
        href="/blog"
        hrefLabel="Writing page"
        className="border-t border-border"
      >
        {latestPosts.length > 0 ? (
          <div className="space-y-4">
            {latestPosts.map((post, i) => (
              <PostCard key={post.slug} post={post} index={i} />
            ))}
          </div>
        ) : (
          <Reveal>
          <Card>
            <p className="text-sm text-muted-foreground">New posts are on the way. Meanwhile, find me on Medium.</p>
            <a
              href={medium.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm text-accent underline-offset-4 hover:underline"
            >
              Read on Medium
            </a>
          </Card>
          </Reveal>
        )}
      </Section>

      <Section
        id="activities"
        title="Beyond the code"
        subtitle="Organizing, representing my university and showing up."
        href="/activities"
        hrefLabel="Activities and awards"
        className="border-t border-border"
      >
        <div className="grid items-center gap-8 md:grid-cols-2">
          <Reveal>
            <Image
              src={photos.runTeam.src}
              alt={photos.runTeam.alt}
              width={photos.runTeam.width}
              height={photos.runTeam.height}
              sizes="(min-width: 768px) 480px, 100vw"
              className="h-auto w-full rounded-xl border border-border"
            />
          </Reveal>
          <ul className="space-y-4 text-sm">
            {beyond.map((item, i) => (
              <li key={item.title}>
                <Reveal delay={i * 0.07} y={10}>
                  <p className="font-mono text-xs text-accent">{item.when}</p>
                  <p className="mt-1 font-semibold">{item.title}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section
        id="contact"
        title="Contact"
        subtitle="Have an opportunity, a project or a question? Email me, call me, or send a message here."
        className="border-t border-border"
      >
        <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr]">
          <Reveal>
            <div>
              <ContactDetails />
              <h3 className="mt-8 font-mono text-xs uppercase tracking-wider text-accent">Find me online</h3>
              <SocialLinks withLabels className="mt-3" />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="rounded-xl border border-border bg-card p-5 sm:p-6">
            <h3 className="font-semibold">Send a message</h3>
            <p className="mt-1 text-sm text-muted-foreground">Tell me what you have in mind and I will get back to you.</p>
            <div className="mt-5">
              <ContactForm formId={process.env.NEXT_PUBLIC_FORMSPREE_ID || "mdeaqvdp"} />
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
