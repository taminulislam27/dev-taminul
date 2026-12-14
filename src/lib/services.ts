// Client-facing services for the home page Services section.
// `icon` keys are mapped to Lucide icons in src/app/page.tsx.
export const services = [
  {
    icon: "app",
    title: "MERN & Next.js web apps",
    body: "Full-stack applications with MongoDB, Express, React and Node.js — authentication, dashboards, bookings, payments and admin panels, like FixMate and StudioSpace.",
    tags: ["MongoDB", "Express", "React", "Next.js", "BetterAuth"],
  },
  {
    icon: "api",
    title: "APIs & dashboards",
    body: "REST APIs and admin dashboards with search, filtering, pagination, charts and role-based access — built to stay fast as your data grows.",
    tags: ["Express", "MongoDB", "Recharts", "JWT"],
  },
  {
    icon: "site",
    title: "Landing pages & portfolio sites",
    body: "Fast, responsive marketing pages and portfolio sites with your branding, SEO basics and light/dark mode included.",
    tags: ["Next.js", "Tailwind CSS", "SEO"],
  },
] as const;

export const serviceProcess = [
  { step: "Tell me what you're building", body: "Message me through the form or WhatsApp with your idea, goals and timeline." },
  { step: "I plan, build and share progress", body: "You get a working version early, with regular updates as features land." },
  { step: "Launch, handover and support", body: "We deploy together, I hand over the code, and I stay available for fixes and next steps." },
] as const;
