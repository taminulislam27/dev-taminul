// Web version of the resume. Keep in sync with site.ts timeline.

export type ExperienceItem = {
  title: string;
  org: string;
  period: string;
  /** e.g. "Part-time · Hybrid". Optional; leave out when not stated. */
  type?: string;
  /** True shows this role in the home page Experience section. /resume always shows every role. */
  featured?: boolean;
  points: string[];
};

export const resume = {
  // The PDF lives in /public. Set to null to hide the Download button.
  pdf: "/Taminul-Islam-Resume.pdf" as string | null,

  summary:
    "I'm a Computer Science & Engineering student at the University of Barishal and a MERN stack developer (MongoDB, Express, React, Node.js) who also builds with Next.js and TypeScript. I solve problems in C/C++ (1,000+ problems across Codeforces, CodeChef and LeetCode), currently work as a Web Developer at BU RADIO, lead a team of junior coding instructors at Kishor Coder, and I'm looking for a MERN / Next.js developer internship, remote or in Bangladesh.",

  education: [
    {
      title: "BSc in Computer Science and Engineering",
      org: "University of Barishal, Barishal",
      period: "Aug 2024 – Aug 2028",
      status: "Ongoing",
    },
  ],

  experience: [
    {
      title: "Web Developer",
      org: "BU RADIO, University of Barishal",
      period: "Dec 2026 – Present",
      type: "Part-time · Hybrid",
      featured: true,
      points: [
        "Developing and maintaining BU RADIO's web presence with the MERN stack and responsive design, strengthening the digital home of Barishal University's first student-run campus radio.",
        "Supporting its mission to connect the BU community through student success stories, interviews, cultural programmes and university activities.",
        "Working with the BU RADIO team on the platform that lets listeners stay connected from anywhere.",
      ],
    },
    {
      title: "Web Developer Intern",
      org: "TechWave Developers",
      period: "Nov 2026 – Jan 2027",
      type: "Internship · Remote",
      featured: true,
      points: [
        "Building and supporting web development tasks, projects and hands-on assignments as part of the TechWave Developers internship programme.",
        "Completing assigned work to team guidelines and delivery standards, with regular technical training and mentorship.",
      ],
    },
    {
      title: "Instructor Superior",
      org: "Kishor Coder",
      period: "Nov 2026 – Present",
      type: "Part-time · Remote",
      featured: true,
      points: [
        "Leading a team of 5–7 junior coding instructors, assigning module design, curriculum design and lecture production.",
        "Reviewing the team's work, giving feedback to improve content quality, and hosting planning meetings.",
        "Supporting a learner community of 1,000+ members.",
      ],
    },
    {
      title: "Jr. Coding Instructor",
      org: "Kishor Coder",
      period: "Jul 2026 – Nov 2026",
      type: "Internship",
      featured: true,
      points: [
        "Taught programming and problem-solving to school and college students in live online classes.",
        "Designed curriculum and lecture slides, and recorded lectures using OBS Studio and Camtasia.",
        "Explained C, C++ and Python concepts with real-life examples and clear visualisations.",
        "Mentored students through assignments and debugging, helping them understand why their solutions failed, and created coding exercises and assessments.",
      ],
    },
    {
      title: "ICT & Mathematics Teacher",
      org: "DS Academy",
      period: "Jan 2024 – Present",
      points: [
        "Teach ICT and Mathematics to students of various academic levels.",
        "Develop structured lesson plans and study materials.",
        "Run online workshops and doubt-solving sessions.",
      ],
    },
    {
      title: "Joint R&D Secretary",
      org: "Barishal University IT Society (BUITS)",
      period: "Nov 2025 – Present",
      points: [
        "Lead tech research and design hands-on workshops on modern software tools.",
        "Organize competitive programming contests and coding bootcamps for students.",
      ],
    },
    {
      title: "Associate IT Executive",
      org: "Barishal University Science Club (BUSC)",
      period: "Jan 2026 – Aug 2026",
      points: [
        "Managed IT support, event technology and digital assets for club programs.",
        "Handled technical logistics and media promotion to boost event participation.",
      ],
    },
    {
      title: "Campus Ambassador",
      org: "Phitron",
      period: "Jul 2025 – Dec 2025",
      points: ["Supported CS students, community response, event management and article writing."],
    },
    {
      title: "Campus Ambassador",
      org: "Shohoj Coding",
      period: "Jul 2025 – Dec 2025",
      points: ["Supported CS students, community response and event management."],
    },
  ] as ExperienceItem[],

  achievements: [
    "Batch Winner, Academic Problem-Solving Hackathon 1.0 — OneByZero Edu (11th Batch, April 2026)",
    "Best Performer, Phitronista'25 (Phitron, 2025)",
    "Excellent Leader of June 2025 (Shohoj Coding)",
    "Organizer, Hult Prize 2025–26 (University of Barishal)",
    "Campus Ambassador for the International AI Builders Congress (2026)",
    "13th place, BU IUPC'26 (Feb 2026)",
    "Participated in ICPC Preliminary with team BU_Titans (Nov 2025)",
    "Solved 1,000+ problems across Codeforces, CodeChef (2★) and LeetCode",
  ],

  certifications: [
    "CS Fundamentals, Phitron (Aug 2024 – Aug 2025)",
    "Communication & Client Handling, CodemanBD (Aug 2024 – Dec 2024)",
  ],

  skills: [
    { group: "Languages", items: ["JavaScript", "TypeScript", "C", "C++", "Java", "Python", "SQL", "HTML", "CSS"] },
    { group: "Frameworks & Libraries", items: ["React", "Next.js", "Node.js", "Express.js", "Tailwind CSS", "DaisyUI", "shadcn/ui"] },
    { group: "Database & Auth", items: ["MongoDB", "BetterAuth", "JWT", "Stripe"] },
    { group: "Tools", items: ["Git", "GitHub", "Vercel", "VS Code"] },
    { group: "Strengths", items: ["Problem solving", "Teaching & mentoring", "Leadership", "Communication"] },
  ],

  languages: ["English (Fluent)", "Bangla (Native)", "Hindi (Conversational)"],
};
