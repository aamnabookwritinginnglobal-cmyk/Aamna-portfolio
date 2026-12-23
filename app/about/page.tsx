import { About } from "../../components/sections/Profile";
import Link from "next/link";
import { CodeXml, Megaphone, Layers, ArrowUpRight } from "lucide-react";
export const metadata = {
  title: "About Me",
  description:
    "Aamna Fatima’s approach to full-stack development, digital marketing and creative design.",
  alternates: { canonical: "/about" },
};
export default function Page() {
  return (
    <>
      <About expanded />
      <section className="section service-grid" aria-label="My approach">
        <article className="panel editorial-card">
          <CodeXml />
          <h2>Development</h2>
          <p>
            I start with what users need to do and design the interface and
            application logic around those tasks. I pay attention to
            responsiveness, accessibility and how the site will be maintained.
          </p>
        </article>
        <article className="panel editorial-card">
          <Megaphone />
          <h2>Marketing</h2>
          <p>
            I connect the audience, message and channel. A landing page and
            campaign should answer the same questions and lead to a clear next
            step.
          </p>
        </article>
        <article className="panel editorial-card">
          <Layers />
          <h2>Creative design</h2>
          <p>
            I use visual hierarchy, typography and imagery to make information
            easier to understand. Creative work can include image editing in
            Photoshop and adapting assets for different formats.
          </p>
        </article>
      </section>
      <section className="section editorial-callout">
        <div>
          <h2>See how I work</h2>
          <p>
            I define the brief, review a preview, and verify the result before
            delivery.
          </p>
        </div>
        <div className="editorial-links">
          <a href="/#process">
            Project process <ArrowUpRight size={15} />
          </a>
          <Link href="/work">
            Selected work <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
    </>
  );
}
