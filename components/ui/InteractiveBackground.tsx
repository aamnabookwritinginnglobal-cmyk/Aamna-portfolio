"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function InteractiveBackground() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const path = usePathname();
  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const points = Array.from({ length: 48 }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: 0.25 + Math.random() * 0.75,
    }));
    let width = 0,
      height = 0,
      frame = 0,
      lastPaint = 0,
      x = 0,
      y = 0,
      targetX = 0,
      targetY = 0;
    function paint(time: number) {
      if (time - lastPaint < 33) return;
      lastPaint = time;
      x += (targetX - x) * 0.06;
      y += (targetY - y) * 0.06;
      context!.clearRect(0, 0, width, height);
      const centerX = width * 0.63 + x,
        centerY = height * 0.38 + y;
      const glow = context!.createRadialGradient(
        centerX,
        centerY,
        0,
        centerX,
        centerY,
        Math.min(width, height) * 0.67,
      );
      glow.addColorStop(0, "rgba(37,123,78,.20)");
      glow.addColorStop(1, "rgba(0,0,0,0)");
      context!.fillStyle = glow;
      context!.fillRect(0, 0, width, height);
      for (const point of points) {
        context!.globalAlpha = 0.08 + point.z * 0.3;
        context!.fillStyle = point.z > 0.78 ? "#b8ff35" : "#abcfbe";
        context!.fillRect(
          point.x * width + x * point.z,
          point.y * height +
            y * point.z +
            Math.sin(time / 2300 + point.x * 8) * 4,
          point.z > 0.8 ? 1.8 : 1,
          1,
        );
      }
      context!.globalAlpha = 1;
    }
    function tick(time: number) {
      paint(time);
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      frame = 0;
      if (!motion.matches && !document.hidden) {
        frame = requestAnimationFrame(tick);
      } else context!.clearRect(0, 0, width, height);
    }
    function resize() {
      width = element!.clientWidth;
      height = element!.clientHeight;
      element!.width = width;
      element!.height = height;
    }
    function pointer(event: PointerEvent) {
      if (event.pointerType !== "mouse" || motion.matches) return;
      targetX = (event.clientX / Math.max(width, 1) - 0.5) * 72;
      targetY = (event.clientY / Math.max(height, 1) - 0.5) * 55;
    }
    resize();
    sync();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", pointer, { passive: true });
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", pointer);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, []);
  return (
    <div
      className="interactive-backdrop"
      data-tone={
        ["/work", "/web-development", "/digital-marketing"].includes(path)
          ? "work"
          : path === "/process"
            ? "process"
            : "studio"
      }
      aria-hidden="true"
    >
      <canvas ref={canvas} />
    </div>
  );
}
