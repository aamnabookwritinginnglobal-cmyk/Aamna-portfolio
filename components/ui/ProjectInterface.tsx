"use client";
import { useEffect, useRef, useState } from "react";
import type { Preview } from "../../data/projects";

export default function ProjectInterface({
  item,
  eager = false,
}: {
  item: Preview;
  eager?: boolean;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);
  useEffect(() => {
    const element = viewport.current;
    const anchor = element?.closest("a");
    if (!element || !anchor) return;
    let decay: number | undefined;
    function scroll() {
      anchor!.setAttribute("data-scrolling", "true");
      window.clearTimeout(decay);
      decay = window.setTimeout(
        () => anchor!.removeAttribute("data-scrolling"),
        160,
      );
    }
    function keyboard(event: KeyboardEvent) {
      const delta =
        event.key === "ArrowDown"
          ? 40
          : event.key === "ArrowUp"
            ? -40
            : event.key === "PageDown"
              ? element!.clientHeight * 0.85
              : event.key === "PageUp"
                ? -element!.clientHeight * 0.85
                : 0;
      if (!delta) return;
      event.preventDefault();
      element!.scrollBy({ top: delta, behavior: "instant" });
    }
    element.addEventListener("scroll", scroll, { passive: true });
    anchor.addEventListener("keydown", keyboard);
    return () => {
      window.clearTimeout(decay);
      element.removeEventListener("scroll", scroll);
      anchor.removeEventListener("keydown", keyboard);
      anchor.removeAttribute("data-scrolling");
    };
  }, []);
  const url = fallback
    ? item.screenshot
    : item.fullScreenshot || item.screenshot;
  return (
    <div className="preview-viewport" ref={viewport}>
      <picture>
        {!fallback && item.mobileFullScreenshot && (
          <source
            media="(max-width: 540px)"
            srcSet={item.mobileFullScreenshot}
          />
        )}
        <img
          src={url}
          alt={item.title + " website interface"}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
          onError={() => setFallback(true)}
        />
      </picture>
      {fallback && item.fullScreenshot && (
        <p className="capture-note">Full-page capture unavailable</p>
      )}
    </div>
  );
}
