import Link from "next/link";
import { ArrowUpRight, CodeXml, Megaphone } from "lucide-react";
import { Projects } from "../../components/sections/Portfolio";

export const metadata = {
  title: "Selected Work",
  description:
    "Explore Aamna Fatima’s web development and digital marketing portfolio.",
  alternates: { canonical: "/work" },
};

export default function Page() {
  return (
    <>
      <section className="section page-intro editorial-intro work-intro">
        <p className="section-label">Portfolio</p>
        <h1>
          Selected <em>Work</em>
        </h1>
        <p>
          Choose a website to scroll through its preview. Click inside the
          preview to visit the live site in a new tab.
        </p>
      </section>
      <Projects directory />
      <section
        className="section split-cards"
        aria-label="Portfolio disciplines"
      >
        <Link href="/web-development" className="panel editorial-card">
          <CodeXml />
          <h2>Web Development</h2>
          <p>
            Browse the website directory and filter live previews by industry.
          </p>
          <ArrowUpRight size={18} />
        </Link>
        <Link href="/digital-marketing" className="panel editorial-card">
          <Megaphone />
          <h2>Digital Marketing</h2>
          <p>
            Explore campaign planning, brand content and performance reporting.
          </p>
          <ArrowUpRight size={18} />
        </Link>
      </section>
    </>
  );
}
