"use client";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X, ArrowUpRight } from "lucide-react";
import type { Preview } from "../../data/projects";
import ProjectInterface from "./ProjectInterface";

export default function ProjectWindow({
  project,
  dismiss,
}: {
  project: Preview;
  dismiss: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const panel = ref.current!;
    panel.showModal();
    return () => panel.close();
  }, []);
  return createPortal(
    <dialog
      ref={ref}
      className="project-window"
      data-lenis-prevent
      aria-labelledby="project-heading"
      onClose={(e) => {
        if (!e.currentTarget.open) dismiss();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      <div>
        <div className="window-row">
          <div>
            <small>{new URL(project.url).hostname.replace(/^www\./, "")}</small>
            <h2 id="project-heading">{project.title}</h2>
          </div>
          <button
            aria-label="Close preview"
            onClick={() => ref.current?.close()}
          >
            <X />
          </button>
        </div>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="window-screen"
          aria-label={"Visit " + project.title + " in a new tab"}
        >
          <ProjectInterface item={project} eager />
        </a>
        <div className="window-row">
          <span>Scroll to explore</span>
          <a href={project.url} target="_blank" rel="noopener noreferrer">
            Open website <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </dialog>,
    document.body,
  );
}
