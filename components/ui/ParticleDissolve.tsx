"use client";
import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import { afStroke } from "./Monogram";

function logoMask(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
) {
  const scale = Math.min(width / 44, height / 36);
  context.translate((width - 44 * scale) / 2, (height - 36 * scale) / 2);
  context.scale(scale, scale);
  context.strokeStyle = "white";
  context.lineWidth = 5;
  context.lineCap = "round";
  context.lineJoin = "round";
  context.stroke(new Path2D(afStroke));
  context.beginPath();
  context.arc(16.5, 24, 2.1, 0, Math.PI * 2);
  context.fillStyle = "white";
  context.fill();
}

function panelMask(
  context: CanvasRenderingContext2D,
  source: HTMLElement,
  bounds: DOMRect,
) {
  const rect = source.getBoundingClientRect();
  context.save();
  context.beginPath();
  context.rect(
    rect.left - bounds.left,
    rect.top - bounds.top,
    rect.width,
    rect.height,
  );
  context.clip();
  context.strokeStyle = "#fff";
  context.fillStyle = "#fff";
  for (const row of source.querySelectorAll("nav a,nav button")) {
    const box = row.getBoundingClientRect();
    context.fillRect(
      box.left - bounds.left,
      box.bottom - bounds.top - 1,
      box.width,
      1,
    );
  }
  for (const field of source.querySelectorAll(
    "input:not([hidden]):not([type=checkbox]), textarea, .service-options label, form button",
  )) {
    const box = field.getBoundingClientRect();
    if (box.width > 0 && box.height > 0) {
      context.strokeRect(
        box.left - bounds.left,
        box.top - bounds.top,
        box.width,
        box.height,
      );
    }
  }
  const walker = document.createTreeWalker(source, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const value = node.textContent?.trim();
    const parent = node.parentElement;
    if (!value || !parent) continue;
    const styles = getComputedStyle(parent);
    const range = document.createRange();
    range.selectNodeContents(node);
    const box = range.getBoundingClientRect();
    if (box.width === 0 || box.height === 0) continue;
    context.font =
      styles.fontWeight + " " + styles.fontSize + " " + styles.fontFamily;
    context.textBaseline = "middle";
    context.fillText(
      value,
      box.left - bounds.left,
      box.top - bounds.top + box.height / 2,
      box.width,
    );
  }
  const mark = source.querySelector(".brand-mark svg")?.getBoundingClientRect();
  if (mark) {
    context.save();
    context.translate(mark.left - bounds.left, mark.top - bounds.top);
    logoMask(context, mark.width, mark.height);
    context.restore();
  }
  context.restore();
}

export default function ParticleDissolve({
  source,
  mark,
  duration = 560,
}: {
  source?: RefObject<HTMLDivElement | null>;
  mark?: RefObject<HTMLDivElement | null>;
  duration?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (
      !canvas ||
      !context ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const bounds = canvas.getBoundingClientRect();
    const width = Math.floor(bounds.width),
      height = Math.floor(bounds.height);
    if (!width || !height) return;
    canvas.width = width;
    canvas.height = height;
    const logo = mark?.current;
    const logoBounds = logo?.getBoundingClientRect();
    const offsetX = logoBounds
      ? Math.max(0, Math.floor(logoBounds.left - bounds.left) - 3)
      : 0;
    const offsetY = logoBounds
      ? Math.max(0, Math.floor(logoBounds.top - bounds.top) - 3)
      : 0;
    const sampleWidth = logoBounds
      ? Math.min(width - offsetX, Math.ceil(logoBounds.width) + 7)
      : width;
    const sampleHeight = logoBounds
      ? Math.min(height - offsetY, Math.ceil(logoBounds.height) + 7)
      : height;
    if (source?.current) panelMask(context, source.current, bounds);
    else if (logo && logoBounds) {
      const style = getComputedStyle(logo);
      context.fillStyle = "white";
      context.font =
        style.fontWeight + " " + style.fontSize + " " + style.fontFamily;
      context.textBaseline = "middle";
      context.textAlign = "center";
      context.fillText(
        logo.textContent || "AF.",
        logoBounds.left + logoBounds.width / 2 - bounds.left,
        logoBounds.top + logoBounds.height / 2 - bounds.top,
      );
    }
    const pixels = context.getImageData(
      offsetX,
      offsetY,
      sampleWidth,
      sampleHeight,
    ).data;
    const particles: {
      x: number;
      y: number;
      dx: number;
      dy: number;
      size: number;
      color: string;
    }[] = [];
    for (let row = 0; row < sampleHeight; row += 2)
      for (let column = 0; column < sampleWidth; column += 2) {
        if (pixels[(row * sampleWidth + column) * 4 + 3] < 100) continue;
        const x = column + offsetX,
          y = row + offsetY;
        particles.push({
          x,
          y,
          dx: source
            ? 20 + Math.random() * 130
            : (x - width / 2) * 0.65 + (Math.random() - 0.5) * 180,
          dy: (Math.random() - 0.52) * (source ? 76 : 140),
          size: 0.6 + Math.random() * 1.25,
          color:
            Math.random() < 0.52
              ? "#b8ff35"
              : Math.random() < 0.75
                ? "#e3ede8"
                : "#477365",
        });
      }
    context.clearRect(0, 0, width, height);
    const start = performance.now();
    let frame = 0;
    function draw(now: number) {
      const p = Math.min((now - start) / duration, 1);
      context!.clearRect(0, 0, width, height);
      context!.globalAlpha = (1 - p) ** 1.3;
      for (const grain of particles) {
        context!.fillStyle = grain.color;
        context!.fillRect(
          grain.x + grain.dx * p,
          grain.y + grain.dy * p,
          grain.size,
          grain.size,
        );
      }
      if (p < 1) frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [duration, mark, source]);
  return <canvas ref={ref} className="particles" aria-hidden="true" />;
}
