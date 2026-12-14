// Single source of truth for site content. Edit here, not in components.

// Preference order: your own domain (NEXT_PUBLIC_SITE_URL), then the URL Vercel assigns the project, then localhost.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined;
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? vercelUrl ?? "http://localhost:3000").replace(/\/+$/, "");

export const site = {
  name: "Taminul Islam",
  shortName: "Taminul",
  designation: "MERN Stack Developer",
  title: "Taminul Islam | MERN Stack Developer",
  description:
    "Taminul Islam is a MERN stack developer and Computer Science and Engineering student at the University of Barishal, building full-stack web apps with MongoDB, Express, React, Node.js and Next.js.",
  url: siteUrl,
  email: "taminulislam27@gmail.com",
  // Phone number in international format, digits and leading + only. Use phoneDisplay for the formatted version.
  phone: "+8801784870352",
  phoneDisplay: "+880 1784-870352",
  // WhatsApp number in international format, digits only (Bangladesh: 880 + number without the leading 0).
  whatsapp: "8801784870352",
  ngl: "https://ngl.link/taminul2",
  tagline: "MERN stack developer building useful web apps with Next.js and modern databases.",
  intro:
    "I'm a full-stack developer (MERN + Next.js) and CSE student at the University of Barishal. I build web apps, solve algorithmic problems in C/C++, and teach others to code.",
  openTo: ["Internships", "Mentoring", "Collaboration"],
  /** Shown as the availability badge in the hero. Edit here when your status changes. */
  availability: "Available for internships & new projects",
} as const;

/** Hero typewriter rotation. First entry must stay site.designation (SSR/no-JS fallback). */
export const heroRoles = [site.designation, "Next.js Developer", "Competitive Programmer", "Coding Instructor"] as const;

// The navbar points at sections on the home page, in page order. Other pages are linked from the footer.
export const nav = [
  { label: "Projects", href: "/#projects" },
  { label: "Services", href: "/#services" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "About", href: "/#about" },
] as const;

export const socials = [
  { label: "GitHub", href: "https://github.com/taminulislam27" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/md-taminul-islam-bu" },
  { label: "Medium", href: "https://medium.com/@taminulislam27" },
  { label: "X", href: "https://x.com/Md_taminul" },
  { label: "Codeforces", href: "https://codeforces.com/profile/BitClouda" },
  { label: "CodeChef", href: "https://www.codechef.com/users/taminul" },
  { label: "LeetCode", href: "https://leetcode.com/u/taminul" },
] as const;

export const stats = [
  { value: "1,000+", label: "problems solved (Codeforces, CodeChef, LeetCode)" },
  { value: "5–7", label: "junior instructors led at Kishor Coder" },
  { value: "1,000+", label: "learners in the Kishor Coder community" },
  { value: "2025", label: "Best Performer, Phitronista'25" },
] as const;

// Newest first. Keep in sync with resume.ts experience.
export const timeline = [
  { period: "Dec 2026 – Present", role: "Web Developer", org: "BU RADIO, University of Barishal", status: "Ongoing" },
  { period: "Nov 2026 – Jan 2027", role: "Web Developer Intern", org: "TechWave Developers", status: "Ongoing" },
  { period: "Nov 2026 – Present", role: "Instructor Superior", org: "Kishor Coder", status: "Ongoing" },
  { period: "Jul 2026 – Nov 2026", role: "Jr. Coding Instructor", org: "Kishor Coder", status: "Ended" },
  { period: "Jan 2026 – Aug 2026", role: "Associate IT Executive", org: "Barishal University Science Club (BUSC)", status: "Ended" },
  { period: "Nov 2025 – Present", role: "Joint R&D Secretary", org: "Barishal University IT Society (BUITS)", status: "Ongoing" },
  { period: "Jul 2025 – Dec 2025", role: "Campus Ambassador", org: "Phitron", status: "Ended" },
  { period: "Jul 2025 – Dec 2025", role: "Campus Ambassador", org: "Shohoj Coding", status: "Ended" },
  { period: "Aug 2024 – Aug 2028", role: "BSc in CSE", org: "University of Barishal", status: "Ongoing" },
  { period: "Jan 2024 – Present", role: "ICT & Mathematics Teacher", org: "DS Academy", status: "Ongoing" },
] as const;

export const aboutParagraphs = [
  "I'm Taminul Islam, a Computer Science and Engineering student at the University of Barishal. I build full-stack web applications with the MERN stack (MongoDB, Express, React, Node.js) and Next.js, and I'm looking for a MERN / Next.js developer internship, remote or in Bangladesh.",
  "Competitive programming built my problem-solving foundation: I've solved 1,000+ problems across Codeforces, CodeChef and LeetCode, mostly in C/C++, and competed in university and national contests including ICPC.",
  "Alongside development, I teach and lead. At Kishor Coder I progressed from Junior Coding Instructor to Instructor Superior, leading a team of 5–7 junior instructors and a learner community of 1,000+ members. As a Web Developer at BU RADIO — Barishal University's first student-run campus radio — I'm building its web presence with the MERN stack, and I'm interning as a web developer at TechWave Developers.",
  "I also serve as Joint R&D Secretary at the Barishal University IT Society (BUITS), where I plan workshops, contests and bootcamps. In 2025 I was named Best Performer at Phitronista'25.",
  "My recent projects include FixMate, a role-based repair booking platform with Stripe payments; StudioSpace, a marketplace for booking creative studios by the hour; and BazarDor, a grocery price tracker for Bangladesh's markets — all built with Next.js, TypeScript and MongoDB.",
] as const;

export const contactCards = [
  {
    title: "Internships",
    body: "MERN and Next.js developer internships, remote or in Bangladesh.",
  },
  {
    title: "New projects",
    body: "MERN web apps, dashboards and APIs for clients — tell me what you're building.",
  },
  {
    title: "Mentoring",
    body: "Coding, DSA and contest prep for beginners.",
  },
] as const;
