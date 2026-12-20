export const SKILL_GROUPS = [
  {
    title: "Engineering Skills",
    accent: "#61DAFB",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Node.js",
      "Express",
      "REST APIs",
      "PostgreSQL",
      "Prisma",
      "MongoDB",
      "Docker",
      "Auth.js",
      "Jest",
      "Playwright",
      "Accessibility (WCAG 2.1)",
      "Scalable UI Systems",

    ],
  },
];

export const TECH_STACK = SKILL_GROUPS.flatMap((group) =>
  group.skills.map((name) => ({
    name,
    group: group.title,
    accent: group.accent,
  }))
);

export const TECHNOLOGIES = [
  { name: "React", description: "UI library for building user interfaces", accent: "#61DAFB" },
  { name: "Next.js", description: "The React framework for production", accent: "#FFFFFF" },
  { name: "TypeScript", description: "Typed JavaScript for safer code", accent: "#3178C6" },
  { name: "Angular", description: "Frontend framework for large applications", accent: "#DD0031" },
  { name: "React Native", description: "Native apps built with React", accent: "#61DAFB" },
  { name: "Expo", description: "Toolchain for React Native apps", accent: "#FFFFFF" },
  { name: "Node.js", description: "JavaScript runtime for the server", accent: "#339933" },
  { name: "Express", description: "Backend framework for Node.js", accent: "#FFFFFF" },
  { name: "PostgreSQL", description: "Relational database for structured app data", accent: "#4169E1" },
  { name: "MongoDB", description: "Document database for flexible schemas", accent: "#47A248" },
  { name: "Redis", description: "In-memory store for caching and sessions", accent: "#DC382D" },
  { name: "Prisma", description: "Type-safe ORM for Node.js and TypeScript", accent: "#FFFFFF" },
  { name: "Supabase", description: "Postgres backend with auth and realtime", accent: "#3ECF8E" },
  { name: "Docker", description: "Containerizing apps for consistent environments", accent: "#2496ED" },
  { name: "Vercel", description: "Hosting and deployment for frontend and serverless", accent: "#FFFFFF" },
  { name: "AWS", description: "Cloud infrastructure for scalable services", accent: "#FF9900" },
  { name: "Jest", description: "JavaScript testing framework", accent: "#C21325" },
  { name: "Vitest", description: "Fast unit testing for Vite-based projects", accent: "#6E9F18" },
  { name: "Playwright", description: "End-to-end browser testing", accent: "#2EAD33" },
];

