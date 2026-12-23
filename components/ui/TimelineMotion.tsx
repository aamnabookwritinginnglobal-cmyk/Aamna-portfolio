"use client";
import { useEffect, useRef } from "react";
export default function TimelineMotion({
  children,
}: {
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    let cleanup: (() => void) | undefined;
    let disposed = false;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);
        const context = gsap.context(() => {
          const line = element.querySelector(".timeline-progress");
          gsap.fromTo(
            line,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: element,
                start: "top 94%",
                end: "center 65%",
                scrub: true,
              },
            },
          );
        }, element);
        cleanup = () => context.revert();
      },
    );
    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);
  return (
    <div ref={ref} className="timeline">
      <div className="timeline-progress" aria-hidden="true" />
      {children}
    </div>
  );
}
