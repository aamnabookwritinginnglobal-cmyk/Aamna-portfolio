"use client";
import { useEffect } from "react";
import Link from "next/link";
import {
  Search,
  LayoutTemplate,
  CodeXml,
  ListChecks,
  Rocket,
  ArrowUpRight,
} from "lucide-react";

const stages = [
  {
    title: "Discover",
    Icon: Search,
    copy: "Define the audience, the business goal and what success should look like. Agree on scope, constraints and priorities.",
    output: "Project brief and agreed scope",
  },
  {
    title: "Design",
    Icon: LayoutTemplate,
    copy: "Map the experience and review the proposed layout, message or campaign direction before committing to production.",
    output: "Reviewed design or campaign plan",
  },
  {
    title: "Build",
    Icon: CodeXml,
    copy: "Develop the site or create the campaign assets. Share progress at the points where feedback can shape the result.",
    output: "Working preview or production assets",
  },
  {
    title: "Verify",
    Icon: ListChecks,
    copy: "Review the work on its target devices and channels. Check links, forms, accessibility and tracking where applicable.",
    output: "Review checklist and approved revisions",
  },
  {
    title: "Deliver",
    Icon: Rocket,
    copy: "Prepare launch or handoff, document the essentials and agree on the next review or optimization step.",
    output: "Launch-ready files and handoff notes",
  },
];

export default function Process() {
  useEffect(() => {
    if (location.hash !== "#process") return;
    const frame = requestAnimationFrame(() => {
      if (location.hash === "#process") {
        document.getElementById("process")?.scrollIntoView({ behavior: "instant" });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <>
      <section
        id="process"
        className="section"
        aria-labelledby="process-heading"
      >
        <small className="section-label">Process</small>
        <h2 id="process-heading">
          From brief <em>to delivery.</em>
        </h2>
        <p>Five stages with clear decisions and deliverables along the way.</p>
        <nav className="process-map" aria-label="Project stages">
          {stages.map(({ Icon, title }) => (
            <a key={title} href={"#stage-" + title.toLowerCase()}>
              <Icon size={22} />
              {title}
            </a>
          ))}
        </nav>
        <ol className="process-list">
          {stages.map(({ title, Icon, copy, output }) => (
            <li
              key={title}
              id={"stage-" + title.toLowerCase()}
              className="panel"
              tabIndex={-1}
            >
              <div className="process-icon">
                <Icon size={22} />
              </div>
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
              <p>
                <strong>Deliverable</strong>
                <br />
                {output}
              </p>
            </li>
          ))}
        </ol>
      </section>
      <section className="section editorial-callout">
        <h2>Find the right support</h2>
        <Link className="section-detail" href="/services">
          Explore services <ArrowUpRight size={15} />
        </Link>
      </section>
    </>
  );
}
