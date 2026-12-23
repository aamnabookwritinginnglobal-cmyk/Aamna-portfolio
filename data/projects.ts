export type Preview = {
  id: string;
  title: string;
  url: string;
  category: string;
  screenshot?: string;
  fullScreenshot?: string;
  mobileFullScreenshot?: string;
  description?: string;
  focus?: string;
  technologies?: string[];
  role?: string;
  featured?: boolean;
  logo?: string;
};
export const projects: Preview[] = [
  {
    id: "tercelae",
    focus: "Look at how the biography introduces the person behind the practice before going into professional details.",
    title: "Tercelae",
    url: "https://www.tercelae.com/about",
    category: "Professional services",
    description:
      "An About page introducing Dr. Vidya Nandagopal and her professional background.",
  },
  {
    id: "dalati",
    focus: "Compare the author introduction with the way individual orthodontic titles are presented.",
    title: "Dr. Hani Dalati",
    url: "https://drhanidalati.com/",
    category: "Healthcare",
    description:
      "An editorial site introducing Dr. Hani Dalati and his orthodontic books.",
  },
  {
    id: "prislogics",
    focus: "Follow the shift from the agency’s visual identity to its design and development services.",
    title: "Prislogics",
    url: "https://www.prislogics.com/",
    category: "Digital agency",
    description:
      "An immersive agency site presenting Prislogics’ creative and technology services.",
    featured: true,
  },
  {
    id: "beyond",
    focus: "See how the property business and the author’s publications share one personal brand.",
    title: "Real Estate Beyond Limits",
    url: "https://www.realestatebeyondlimits.com/",
    category: "Real estate",
    description:
      "A site presenting Christopher DiCristo’s real estate brand and publications.",
  },
  {
    id: "vaani",
    focus: "Notice how the illustrations introduce the world of the story before the reader opens the book.",
    title: "Vaani’s World",
    url: "https://www.vaanisworld.com/",
    category: "Publishing",
    description:
      "An illustrated book site for Vaani Halwasiya’s The Soul of the Forest.",
  },
].map((project) => ({
  ...project,
  screenshot: "/projects/" + project.id + ".webp",
  fullScreenshot: "/projects/" + project.id + "-full.webp",
  mobileFullScreenshot: "/projects/" + project.id + "-mobile-full.webp",
}));
export const campaigns: Preview[] = [];
