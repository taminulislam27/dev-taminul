import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, Download, GraduationCap } from "lucide-react";
import { aboutParagraphs, site, socials, stats } from "@/lib/site";
import { featuredProjects } from "@/lib/projects";
import { resume } from "@/lib/resume";
import { Card, Section } from "@/components/section";
import { ProjectCard } from "@/components/project-card";
import { PostCard } from "@/components/post-card";
import { JsonLd } from "@/components/json-ld";
import { ContactForm } from "@/components/contact-form";
import { ContactDetails } from "@/components/contact-details";
import { SkillsGrid } from "@/components/skills";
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

// Structured data for search engines. Only profile links known to be correct are listed here.
const verifiedProfiles = ["GitHub", "Medium", "X"];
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

      <section className="mx-auto grid max-w-5xl items-center gap-10 px-4 pb-16 pt-16 sm:px-6 sm:pt-24 md:grid-cols-[1fr_auto]">
        <div>
          <p className="font-mono text-sm text-accent">Hello, world.</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">Hi, I&apos;m {site.shortName}.</h1>
          <p className="mt-3 font-mono text-sm uppercase tracking-wider text-accent">{site.designation}</p>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground sm:text-xl">{site.intro}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {resume.pdf ? (
              <a
                href={resume.pdf}
                download
                className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
              >
                <Download size={16} aria-hidden /> Download resume
              </a>
            ) : (
              <Link
                href="/resume"
                className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
              >
                View resume
              </Link>
            )}
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-medium transition-colors hover:bg-muted"
            >
              Explore projects <ArrowRight size={16} aria-hidden />
            </Link>
            <Link href="/resume" className="text-sm text-accent underline-offset-4 hover:underline">
              View resume page
            </Link>
          </div>

          <SocialLinks className="mt-6" />

          <p className="mt-6 text-sm text-muted-foreground">
            Open to {site.openTo.map((t) => t.toLowerCase()).join(" · ")}
          </p>
        </div>

        <Image
          src={photos.portraitNew.src}
          alt={photos.portraitNew.alt}
          width={photos.portraitNew.width}
          height={photos.portraitNew.height}
          priority
          sizes="(min-width: 768px) 288px, 224px"
          className="h-56 w-56 justify-self-center object-contain md:h-72 md:w-72"
        />
      </section>

      <section aria-label="Highlights" className="border-y border-border bg-muted/40">
        <dl className="mx-auto grid max-w-5xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-sm text-muted-foreground">{s.label}</dt>
              <dd className="text-2xl font-bold tracking-tight sm:text-3xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Section
        id="about"
        title="About me"
        subtitle="A CSE student who builds full-stack web apps, solves algorithmic problems and teaches others to code."
        href="/about"
        hrefLabel="Read the full story"
      >
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
            {aboutParagraphs.slice(0, 3).map((p, i) => (
              <p key={i} className={i === 0 ? "text-foreground" : undefined}>
                {p}
              </p>
            ))}
            <p>{aboutParagraphs[aboutParagraphs.length - 1]}</p>
          </div>

          <div className="space-y-4">
            <Card>
              <h3 className="font-mono text-xs uppercase tracking-wider text-accent">Quick facts</h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="text-muted-foreground">Studying</dt>
                  <dd className="font-medium">BSc in CSE, University of Barishal</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Focus</dt>
                  <dd className="font-medium">MERN stack &amp; Next.js development</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Open to</dt>
                  <dd className="font-medium">{site.openTo.join(" · ")}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Working as</dt>
                  <dd className="font-medium">Web Developer at BU RADIO · Web Developer Intern at TechWave</dd>
                </div>
              </dl>
            </Card>
            <Image
              src={photos.friends.src}
              alt={photos.friends.alt}
              width={photos.friends.width}
              height={photos.friends.height}
              sizes="(min-width: 1024px) 360px, 100vw"
              className="h-auto w-full rounded-xl border border-border"
            />
          </div>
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

      <Section
        id="education"
        title="Education"
        subtitle="Where I am learning the foundations behind the code I write."
        className="border-t border-border"
      >
        {resume.education.map((education) => (
          <Card key={education.title} className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
              <GraduationCap size={21} aria-hidden />
            </span>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-semibold">{education.title}</h3>
                <span className="rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground">
                  {education.status}
                </span>
              </div>
              <p className="mt-1 text-muted-foreground">{education.org}</p>
              <p className="mt-1 font-mono text-xs text-muted-foreground">{education.period}</p>
            </div>
          </Card>
        ))}
      </Section>

      <Section
        id="experience"
        title="Experience"
        subtitle="Teaching, community work and technical roles I have taken on alongside my studies."
        href="/resume"
        hrefLabel="Full resume"
        className="border-t border-border"
      >
        <div className="grid gap-4 md:grid-cols-2">
          {resume.experience.filter((role) => !role.hideOnHome).map((role) => (
            <Card key={`${role.org}-${role.title}`} className="h-full">
              <div className="flex gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-muted text-accent">
                  <BriefcaseBusiness size={17} aria-hidden />
                </span>
                <div>
                  <p className="font-mono text-xs text-accent">{role.period}</p>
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
          ))}
        </div>
      </Section>

      <Section
        id="projects"
        title="Projects"
        subtitle="Full-stack booking platforms and web apps, built to solve real problems."
        href="/projects"
        hrefLabel="All projects"
        className="border-t border-border"
      >
        <div className="grid gap-4 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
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
          <Image
            src={photos.runTeam.src}
            alt={photos.runTeam.alt}
            width={photos.runTeam.width}
            height={photos.runTeam.height}
            sizes="(min-width: 768px) 480px, 100vw"
            className="h-auto w-full rounded-xl border border-border"
          />
          <ul className="space-y-4 text-sm">
            {beyond.map((item) => (
              <li key={item.title}>
                <p className="font-mono text-xs text-accent">{item.when}</p>
                <p className="mt-1 font-semibold">{item.title}</p>
              </li>
            ))}
          </ul>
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
            {latestPosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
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
        )}
      </Section>

      <Section
        id="contact"
        title="Contact"
        subtitle="Have an opportunity, a project or a question? Email me, call me, or send a message here."
        className="border-t border-border"
      >
        <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <ContactDetails />
            <h3 className="mt-8 font-mono text-xs uppercase tracking-wider text-accent">Find me online</h3>
            <SocialLinks withLabels className="mt-3" />
          </div>

          <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
            <h3 className="font-semibold">Send a message</h3>
            <p className="mt-1 text-sm text-muted-foreground">Tell me what you have in mind and I will get back to you.</p>
            <div className="mt-5">
              <ContactForm formId={process.env.NEXT_PUBLIC_FORMSPREE_ID || "mdeaqvdp"} />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
