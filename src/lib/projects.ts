export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  features: string[];
  /** Short proof bullets shown on compact cards (home, resume). Omit to show none. */
  highlights?: string[];
  // Leave a link undefined until you have the real URL. The UI hides missing links.
  live?: string;
  repo?: string;
  /** Screenshot under /public: shown on the project card and used for social previews. */
  image?: string;
  featured: boolean;
  // true when content/projects/<slug>.mdx exists
  caseStudy: boolean;
  /** Extra context shown on the detail page when a live demo or public repo does not exist. */
  note?: string;
};

export const projects: Project[] = [
  {
    slug: "fixmate",
    title: "FixMate",
    tagline: "Book verified technicians for device and home appliance repairs — and pay only after the job is done.",
    description:
      "A role-based repair booking platform. Customers browse verified services, send repair requests and follow each job step by step; technicians list services, manage requests and set the final amount; admins approve listings, manage users and monitor jobs and Stripe revenue.",
    stack: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "shadcn/ui", "BetterAuth", "MongoDB", "Express", "Stripe", "Recharts"],
    features: [
      "Browse, search, filter and sort repair services in MongoDB via URL query params, so filters survive a reload",
      "Role-restricted repair requests, with duplicates refused by the server",
      "Step-by-step job timeline built from the server's status history, from requested to completed",
      "Stripe Checkout (test mode) shown only for completed, unpaid jobs — payments saved exactly once via a unique session ID and webhook",
      "Customer, technician and admin dashboards with stats charts; ratings, reviews and dark/light mode",
    ],
    highlights: ["Stripe payments saved exactly once — pay only after the job is done", "Role-based dashboards for customers, technicians and admins"],
    live: "https://fixmate-client-pink.vercel.app/",
    image: "/projects/fixmate-cover.jpg",
    repo: "https://github.com/taminulislam27/fixmate-client",
    featured: true,
    caseStudy: true,
  },
  {
    slug: "studiospace",
    title: "StudioSpace",
    tagline: "A peer-to-peer marketplace to discover, book and host creative studios by the hour.",
    description:
      "Hosts list photo studios, film stages, podcast lounges, music suites and art workshops with cover and gallery images. Creators check real availability and book hourly slots, with overlapping confirmed bookings rejected so no space is ever double-booked.",
    stack: ["Next.js", "JavaScript", "Tailwind CSS 4", "DaisyUI", "BetterAuth", "MongoDB", "Express", "JWT"],
    features: [
      "Five categories with text search and sorting by newest, rating or price",
      "Full studio CRUD for hosts, with ImgBB cover and gallery uploads",
      "Hourly bookings from 1 to 12 hours with a live price summary; guests can cancel pending bookings",
      "Double-booking prevention against confirmed bookings — back-to-back bookings are allowed",
      "Ratings and reviews, one per guest per studio, with the average recalculated automatically",
    ],
    highlights: ["Double-booking prevention — back-to-back bookings allowed", "JWT in an HTTP-only cookie; private pages survive reloads"],
    live: "https://studiospace-client-liard.vercel.app/",
    image: "/projects/studiospace-cover.jpg",
    repo: "https://github.com/taminulislam27/studiospace-client",
    featured: true,
    caseStudy: true,
  },
  {
    slug: "bazardor",
    title: "BazarDor (বাজার দর)",
    tagline: "Daily grocery prices across Bangladesh's markets, in one place.",
    description:
      "Shows today's prices for rice, pulses, oil, vegetables, fish, meat, dairy and spices, with changes since yesterday and a market-by-market min, max and average breakdown for every product. Prices appear in Bengali digits and the site works on mobile, tablet and desktop.",
    stack: ["Next.js", "React 19", "TypeScript", "Tailwind CSS v4", "DaisyUI", "BetterAuth", "MongoDB"],
    features: [
      "Infinite price ticker with percentage change, paused on hover",
      "Top 6 risers and fallers, with skeleton loaders",
      "Category pages with numeric sorting that works for Bengali numerals",
      "Protected product pages with market-wise price tables",
      "Email, Google and GitHub sign-in with BetterAuth",
    ],
    highlights: ["Daily prices in Bengali digits with market-wise breakdowns", "Top risers/fallers dashboard with skeleton loaders"],
    live: "https://bazar-dor-eight-eta.vercel.app/",
    image: "/projects/bazardor-cover.jpg",
    repo: "https://github.com/taminulislam27/BazarDor",
    featured: true,
    caseStudy: true,
  },
  {
    slug: "fitlog",
    title: "FitLog",
    tagline: "A dark, no-nonsense workout library and daily planner.",
    description:
      "Browse a twelve-lift library, open a lift for equipment, difficulty, sets, reps and step-by-step instructions, then add it to today's plan (capped at five) or save it for later. The My Plan page totals exercises, minutes and calories live.",
    stack: ["Next.js 14", "React 18", "TypeScript", "Tailwind CSS", "Context API", "localStorage"],
    features: [
      "Workout grid fetched from an API, sortable by duration, calories or rating",
      "Detail pages with a specs panel and numbered instructions",
      "Live Plan and Saved counters in the navbar",
      "Mark as done, remove, tabs, toasts, loading, error and 404 states",
      "Plan state persisted across reloads",
    ],
    live: "https://fit-log-theta-bice.vercel.app/",
    image: "/projects/fitlog-cover.jpg",
    repo: "https://github.com/taminulislam27/Fit-Log",
    featured: false,
    caseStudy: true,
  },
  {
    slug: "university-bus-tracker",
    title: "University Bus Tracking System",
    tagline: "A Java Swing and MySQL desktop app for tracking university buses, built by Team ByteBrains.",
    description:
      "A role-based desktop application that makes university transport easier to monitor for students, drivers and administrators. It is grounded in real route names, stop sequences, bus identifiers and published schedules, with simulated live tracking that can later be swapped for a real GPS source.",
    stack: ["Java", "Java Swing", "MySQL", "JDBC", "NetBeans", "XAMPP"],
    features: [
      "Admin: manage buses, routes, drivers, approvals and feedback, with fleet statistics and CSV reports",
      "Driver: start trips and move the bus along its assigned route",
      "Student: pick a route, watch buses, see estimated arrival times and schedules, and send feedback",
      "Simulated live tracking through a current stop index, kept in sync by periodic database polling",
    ],
    image: "/projects/bus-tracker-cover.jpg",
    featured: false,
    caseStudy: true,
    note: "Team desktop project built with Team ByteBrains. There is no public demo or repository for this one.",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
