"use client";
import { useState } from "react";
import Link from "next/link";
import Coverflow from "../ui/Coverflow";
import ProjectInterface from "../ui/ProjectInterface";
import ProjectWindow from "../ui/ProjectWindow";
import { campaigns, projects, type Preview } from "../../data/projects";
import { technologies } from "../../data/technologies";
function Filters({
  items,
  value,
  select,
}: {
  items: Preview[];
  value: string;
  select: (value: string) => void;
}) {
  return (
    <div className="filters">
      {["All", ...new Set(items.map((item) => item.category))].map(
        (category) => (
          <button
            key={category}
            aria-pressed={category === value}
            onClick={() => select(category)}
          >
            {category}
          </button>
        ),
      )}
    </div>
  );
}
export function Projects({ directory = false }: { directory?: boolean }) {
  const [preview, setPreview] = useState<Preview | null>(null);
  const [filter, setFilter] = useState("All");
  const selected = projects.filter(
    (project) => filter === "All" || project.category === filter,
  );
  return (
    <section
      className={directory ? "section showcase" : "section showcase home-work"}
      id="work"
    >
      {!directory && (
        <div className="work-copy">
          <small className="section-label">Featured Work</small>
          <h2>
            Explore <em>My Work</em>
          </h2>
          <p>
            Browse {projects.length} live website previews across{" "}
            {new Set(projects.map((project) => project.category)).size}{" "}
            industries. Select a project to scroll through its preview, then
            click inside to visit the website.
          </p>
          <div className="section-links">
            <Link href="/web-development">Web Development ↗</Link>
            <Link href="/digital-marketing">Digital Marketing ↗</Link>
          </div>
        </div>
      )}
      <Coverflow
        items={projects}
        initial={projects.findIndex((project) => project.featured)}
        label="website project"
        onPreview={setPreview}
        compact={!directory}
      />
      {preview && (
        <ProjectWindow project={preview} dismiss={() => setPreview(null)} />
      )}
      {directory && (
        <div className="directory">
          <h2>Website directory</h2>
          <Filters items={projects} value={filter} select={setFilter} />
          <div className="directory-grid">
            {selected.map((project) => (
              <article key={project.id} className="panel">
                <a
                  className="preview project-directory-link"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={"Preview " + project.title}
                  aria-haspopup="dialog"
                  onClick={(event) => {
                    event.preventDefault();
                    setPreview(project);
                  }}
                >
                  {project.screenshot ? (
                    <ProjectInterface item={project} />
                  ) : (
                    <p>Preview unavailable</p>
                  )}
                </a>
                <div>
                  <small>{project.category}</small>
                  <h3>
                    <button
                      className="project-name"
                      onClick={() => setPreview(project)}
                    >
                      {project.title} ↗
                    </button>
                  </h3>
                  {project.description && <p>{project.description}</p>}
                  <p className="project-focus">{project.focus}</p>
                  {project.role && <p>{project.role}</p>}
                  {project.technologies?.length && (
                    <p>{project.technologies.join(" · ")}</p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
export function Marketing() {
  const subjects = [
    [
      "Social Media Marketing",
      "Plan channel-specific content and campaign calendars.",
    ],
    ["Organic Growth", "Identify audiences and topics that support discovery."],
    ["Content Creation", "Develop clear stories, copy and visuals."],
    [
      "Brand Development",
      "Align messaging and visual identity across channels.",
    ],
    ["Digital Campaigns", "Define objectives and map the campaign journey."],
    [
      "Creative Graphic Design",
      "Design assets for social, digital ads and campaigns.",
    ],
    ["Lead Generation", "Connect campaign messaging to enquiry flows."],
    ["Marketing Analytics", "Set up reporting to track campaign objectives."],
  ];
  return (
    <section className="section">
      <div className="directory-grid">
        {subjects.map(([title, copy]) => (
          <article className="panel marketing-card" key={title}>
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>
      <h2 className="subheading">
        Campaign <em>portfolio</em>
      </h2>
      {campaigns.length ? (
        <Coverflow items={campaigns} label="campaign" />
      ) : (
        <p>Verified campaign materials and results are pending.</p>
      )}
    </section>
  );
}
export function Technology({ expanded = false }: { expanded?: boolean }) {
  const [filter, setFilter] = useState("All");
  const visible = technologies.filter(
    (tool) => filter === "All" || tool.category === filter,
  );
  const toolCarousel = (
    <>
      <Filters items={technologies} value={filter} select={setFilter} />
      <Coverflow
        key={filter}
        items={visible}
        label="technology"
        tools
        compact={!expanded}
      />
    </>
  );
  if (!expanded)
    return (
      <section className="section home-technology" id="technologies">
        <div>
          <small className="section-label">Technologies</small>
          <h2>
            My <em>Tech Stack</em>
          </h2>
          <p>
            Explore {technologies.length} tools behind this portfolio, from
            typed interfaces and 3D rendering to browser testing.
          </p>
          <Link className="section-detail" href="/technologies">
            Explore technologies ↗
          </Link>
        </div>
        <div className="home-tech-carousel">{toolCarousel}</div>
      </section>
    );
  return (
    <section className="section showcase tech" id="technologies">
      <p>The technologies and tools used to build this portfolio.</p>
      {toolCarousel}
      <div className="directory directory-grid">
        {visible.map((tool) => (
          <article className="panel marketing-card" key={tool.id}>
            <small>{tool.category}</small>
            <h3>
              <a href={tool.url} target="_blank" rel="noopener noreferrer">
                {tool.title} ↗
              </a>
            </h3>
            <p>{tool.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
