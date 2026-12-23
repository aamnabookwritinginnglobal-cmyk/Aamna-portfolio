import Link from "next/link";
import { CodeXml, Megaphone, PenTool, ArrowUpRight, Layers } from "lucide-react";

export const metadata = {
  title: "Services",
  description:
    "Web development, digital marketing and creative design services by Aamna Fatima.",
  alternates: { canonical: "/services" },
};

const services = [
  {
    title: "Web Development",
    id: "web-development",
    Icon: CodeXml,
    description:
      "Build a responsive website around your audience and business goals.",
    deliverables: [
      "Responsive interfaces and landing pages",
      "API integration and application functionality",
      "Accessibility and performance reviews",
    ],
    href: "/web-development",
    link: "Explore web work",
  },
  {
    title: "Digital Marketing",
    id: "digital-marketing",
    Icon: Megaphone,
    description:
      "Plan how your brand reaches customers and measure the response.",
    deliverables: [
      "Campaign briefs and content calendars",
      "Social content and organic growth planning",
      "Campaign reporting and follow-up recommendations",
    ],
    href: "/digital-marketing",
    link: "Explore marketing",
  },
  {
    title: "UI/UX Design",
    id: "ui-ux-design",
    Icon: Layers,
    description: "Make it easy for visitors to find what they need and take the next step.",
    deliverables: [
      "Page structure and navigation flows",
      "Wireframes and responsive layouts",
      "Interactive prototypes and usability reviews",
    ],
    href: "/work",
    link: "Explore website interfaces",
  },
  {
    title: "Creative Design",
    id: "creative-design",
    Icon: PenTool,
    description:
      "Give your website and campaigns a consistent visual identity.",
    deliverables: [
      "Interface layouts and prototypes",
      "Campaign and social media graphics",
      "Brand-aligned imagery and reusable design assets",
    ],
    href: "/about",
    link: "See my design approach",
  },
];

export default function Page() {
  return (
    <>
      <section className="section page-intro editorial-intro with-image">
        <div>
          <p className="section-label">Services</p>
          <h1>
            Build, reach
            <br />
            and <em>connect.</em>
          </h1>
          <p>
            Support for the website, campaign or creative work your project
            needs.
          </p>
        </div>
        <picture>
          <img
            src="/images/workspace.webp"
            alt="Dark workspace with a laptop and desk plant"
            width={1000}
            height={450}
          />
        </picture>
      </section>
      <section className="section service-grid" aria-label="Services offered">
        {services.map(
          ({ id, title, Icon, description, deliverables, href, link }) => (
            <article id={id} className="panel editorial-card" key={title}>
              <Icon />
              <h2>{title}</h2>
              <p>{description}</p>
              <ul>
                {deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link className="section-detail" href={href}>
                {link} <ArrowUpRight size={15} />
              </Link>
            </article>
          ),
        )}
      </section>
      <section className="section editorial-callout">
        <h2>How the work comes together</h2>
        <a className="section-detail" href="/#process">
          See the project process <ArrowUpRight size={15} />
        </a>
      </section>
    </>
  );
}
