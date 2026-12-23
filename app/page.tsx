import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import HeroVisual from "../components/ui/HeroVisual";
import Process from "../components/sections/Process";
import { About, Experience } from "../components/sections/Profile";
import { Projects, Technology } from "../components/sections/Portfolio";

export const metadata = { alternates: { canonical: "/" } };

export default function Page() {
  return (
    <div className="home-layout">
      <section className="hero section">
        <div className="hero-copy">
          <small className="eyebrow">
            Full Stack Developer <span>|</span> Digital Marketer <span>|</span>{" "}
            UI/UX Enthusiast
          </small>
          <h1>
            Hi, I’m <br />
            <em>Aamna Fatima</em>
          </h1>
          <p>
            I turn ideas into high-performance websites, impactful digital
            strategies and intuitive user experiences that help brands{" "}
            <em>grow</em>, <em>engage</em> and <strong>stand out.</strong>
          </p>
          <div className="hero-meta">
            <Link href="/work" className="primary">
              Explore my work <ArrowUpRight size={15} />
            </Link>
            <Link href="/services" className="section-detail">
              Explore services <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
        <HeroVisual />
      </section>
      <About />
      <Experience />
      <Projects />
      <Technology />
      <Process />
    </div>
  );
}
