import type { Preview } from "./projects";

const tools = [
  [
    "React",
    "Frontend",
    "Build component-based user interfaces.",
    "https://react.dev/",
    "react",
  ],
  [
    "TypeScript",
    "Frontend",
    "Add static types to JavaScript.",
    "https://www.typescriptlang.org/",
    "typescript",
  ],
  [
    "Next.js",
    "Frontend",
    "React framework for routing, rendering and server endpoints.",
    "https://nextjs.org/docs",
    "nextdotjs",
  ],
  [
    "Tailwind CSS",
    "Frontend",
    "Build layouts and interfaces with CSS utilities.",
    "https://tailwindcss.com/",
    "tailwindcss",
  ],
  [
    "Node.js",
    "Backend",
    "Run JavaScript applications and services on the server.",
    "https://nodejs.org/",
    "nodedotjs",
  ],
  [
    "Three.js",
    "3D and motion",
    "Render interactive 3D scenes in the browser.",
    "https://threejs.org/",
    "threedotjs",
  ],
  [
    "GSAP",
    "3D and motion",
    "Coordinate and sequence interface animation.",
    "https://gsap.com/",
    "gsap",
  ],
  [
    "Playwright",
    "Development tools",
    "Test browser behavior across viewports.",
    "https://playwright.dev/",
    "playwright",
  ],
];
export const technologies: Preview[] = tools.map(
  ([title, category, description, url, id]) => ({
    title,
    category,
    description,
    url,
    id,
    logo: "/tools/" + id + ".svg",
  }),
);
