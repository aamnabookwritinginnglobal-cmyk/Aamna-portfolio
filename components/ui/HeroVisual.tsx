"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import { capabilities } from "../../data/capabilities";
const Scene = dynamic(() => import("../three/HeroScene"), { ssr: false });
export default function HeroVisual() {
  const visual = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [interactive, setInteractive] = useState(false);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      try {
        setInteractive(
          !motion.matches &&
            !!document.createElement("canvas").getContext("webgl2"),
        );
      } catch {
        setInteractive(false);
      }
    };
    update();
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "120px" },
    );
    if (visual.current) observer.observe(visual.current);
    motion.addEventListener("change", update);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
    };
  }, []);
  function shiftPanels(event: PointerEvent<HTMLDivElement>) {
    if (!interactive || event.pointerType !== "mouse") return;
    const surface = event.currentTarget;
    const box = surface.getBoundingClientRect();
    surface.style.setProperty(
      "--panel-x",
      ((event.clientX - box.left) / box.width - 0.5) * 17 + "px",
    );
    surface.style.setProperty(
      "--panel-y",
      ((event.clientY - box.top) / box.height - 0.5) * 12 + "px",
    );
  }
  function recenterPanels(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.removeProperty("--panel-x");
    event.currentTarget.style.removeProperty("--panel-y");
  }
  return (
    <div
      className="hero-visual neural-visual"
      ref={visual}
      onPointerMove={shiftPanels}
      onPointerLeave={recenterPanels}
      aria-label="Metallic 3D AF monogram with rotating rings and floating capability panels"
      role="img"
    >
      <div className="orbit" />
      <div className="orbit orbit-secondary" />
      <div className="hero-ambient" />
      <picture className="neural-fallback">
        <img
          src="/images/af-core.webp"
          alt=""
          width={960}
          height={960}
          fetchPriority="high"
        />
      </picture>
      {interactive && visible && (
        <div className="webgl">
          <Scene />
        </div>
      )}
      {capabilities.map(({ label, Icon }, index) => (
        <span
          key={label}
          className={
            [
              "hologram code",
              "hologram design",
              "hologram campaign",
              "hologram analytics",
            ][index]
          }
        >
          <Icon size={22} />
          <small>{label}</small>
        </span>
      ))}
    </div>
  );
}
