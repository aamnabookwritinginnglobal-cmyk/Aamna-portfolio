"use client";
import { useState, useRef, useEffect, useId } from "react";
import type { PointerEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Preview } from "../../data/projects";
import ProjectInterface from "./ProjectInterface";

const wrap = (value: number, length: number) =>
  ((value % length) + length) % length;
export default function Coverflow({
  items,
  initial = 0,
  label,
  tools = false,
  compact = false,
  onPreview,
}: {
  items: Preview[];
  initial?: number;
  label: string;
  tools?: boolean;
  compact?: boolean;
  onPreview?: (item: Preview) => void;
}) {
  const [position, setPosition] = useState(initial);
  const [selected, setSelected] = useState(initial);
  const current = useRef(initial);
  const target = useRef(initial);
  const animation = useRef(0);
  const [drag, setDrag] = useState(false);
  const gesture = useRef<{
    x: number;
    y: number;
    axis: "horizontal" | "vertical" | null;
    lastX: number;
    time: number;
    velocity: number;
    base: number;
    moved: boolean;
  } | null>(null);
  const suppress = useRef(false);
  const instructions = useId();
  const frame = useRef<HTMLDivElement>(null);
  const active = wrap(selected, items.length);
  const [width, setWidth] = useState(1000);
  useEffect(() => {
    const element = frame.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) =>
      setWidth(entry.contentRect.width),
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(animation.current);
    };
  }, []);
  const stride = () =>
    Math.min(
      width * (compact && width >= 600 ? 0.19 : tools ? 0.245 : 0.255),
      compact ? 205 : tools ? 240 : 330,
    );
  function renderPosition(value: number) {
    current.current = value;
    setPosition(value);
  }
  function goTo(value: number) {
    cancelAnimationFrame(animation.current);
    target.current = value;
    setSelected(value);
    const start = current.current;
    if (
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      Math.abs(value - start) < 0.005
    ) {
      renderPosition(value);
      return;
    }
    let began: number | undefined;
    function tick(time: number) {
      began ??= time;
      const progress = Math.min(1, (time - began) / 600);
      const eased = 1 - (1 - progress) ** 3;
      renderPosition(start + (value - start) * eased);
      if (progress < 1) animation.current = requestAnimationFrame(tick);
    }
    animation.current = requestAnimationFrame(tick);
  }
  function step(delta: number) {
    if (items.length > 1) goTo(target.current + delta);
  }
  function center(index: number) {
    if (index === wrap(target.current, items.length)) return;
    const middle = Math.floor(items.length / 2);
    const offset = wrap(index - target.current + middle, items.length) - middle;
    goTo(target.current + offset);
  }
  function down(e: PointerEvent<HTMLDivElement>) {
    if (!e.isPrimary || e.button !== 0) return;
    suppress.current = false;
    gesture.current = {
      x: e.clientX,
      y: e.clientY,
      axis: null,
      lastX: e.clientX,
      time: e.timeStamp,
      velocity: 0,
      base: current.current,
      moved: false,
    };
  }
  function move(e: PointerEvent<HTMLDivElement>) {
    const g = gesture.current;
    if (!g) return;
    const delta = e.clientX - g.x;
    const vertical = e.clientY - g.y;
    if (!g.axis && Math.max(Math.abs(delta), Math.abs(vertical)) > 8) {
      g.axis =
        Math.abs(delta) > Math.abs(vertical) * 1.15 && items.length > 1
          ? "horizontal"
          : "vertical";
      suppress.current = true;
    }
    if (g.axis !== "horizontal") return;
    if (!g.moved) {
      g.moved = true;
      cancelAnimationFrame(animation.current);
      g.base = current.current;
      e.currentTarget.setPointerCapture(e.pointerId);
      setDrag(true);
    }
    if (!g.moved) return;
    g.velocity = (e.clientX - g.lastX) / Math.max(1, e.timeStamp - g.time);
    g.lastX = e.clientX;
    g.time = e.timeStamp;
    renderPosition(g.base - delta / stride());
  }
  function release(e: PointerEvent<HTMLDivElement>) {
    const g = gesture.current;
    if (!g) return;
    gesture.current = null;
    if (!g.moved) return;
    suppress.current = true;
    setDrag(false);
    const momentum =
      e.type !== "pointercancel" && e.timeStamp - g.time < 90
        ? Math.max(-1, Math.min(1, (g.velocity * 135) / stride()))
        : 0;
    goTo(Math.round(current.current - momentum));
  }
  return (
    <div
      className={tools ? "cover tools" : "cover"}
      role="region"
      aria-label={label}
      aria-describedby={!tools ? instructions : undefined}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          step(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      {!tools && (
        <p className="visually-hidden" id={instructions}>
          Scroll a preview to browse the captured page. Use Left or Right Arrow
          to choose a site. Press Enter on its link to open the live website.
        </p>
      )}
      <div
        className="cover-stage"
        ref={frame}
        data-dragging={drag}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={release}
        onPointerCancel={release}
        onPointerLeave={() => {
          if (!gesture.current?.moved) gesture.current = null;
        }}
      >
        {items.map((item, index) => {
          const distance =
            wrap(index - position + items.length / 2, items.length) -
            items.length / 2;
          const depth = Math.abs(distance);
          const visibleLimit = Math.min(2.5, items.length / 2);
          const edgeOpacity = Math.max(
            0,
            Math.min(1, (visibleLimit - depth) / Math.min(0.45, visibleLimit)),
          );
          return (
            <div
              key={item.id}
              className="cover-slot"
              data-active={index === active}
              data-edge={edgeOpacity === 0}
              style={{
                opacity: edgeOpacity,
                zIndex: Math.max(0, 50 - Math.round(depth * 10)),
                transform: `translate3d(${distance * stride()}px,0,${-95 * depth}px) rotateY(${-distance * 25}deg) scale(${1 - depth * 0.055})`,
              }}
            >
              <a
                className="preview"
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={
                  onPreview
                    ? "Preview " + item.title
                    : item.title + " (opens in a new tab)"
                }
                aria-haspopup={onPreview ? "dialog" : undefined}
                draggable={false}
                onClick={(event) => {
                  if (suppress.current && event.detail > 0) {
                    event.preventDefault();
                    return;
                  }
                  if (onPreview) {
                    event.preventDefault();
                    onPreview(item);
                  }
                }}
                onPointerMove={(event) => {
                  if (
                    drag ||
                    gesture.current?.axis ||
                    event.currentTarget.dataset.scrolling ||
                    event.pointerType !== "mouse"
                  )
                    return;
                  const bounds = event.currentTarget.getBoundingClientRect();
                  event.currentTarget.style.setProperty(
                    "--tilt",
                    ((event.clientX - bounds.left) / bounds.width - 0.5) * 6 +
                      "deg",
                  );
                }}
                onPointerLeave={(event) =>
                  event.currentTarget.style.removeProperty("--tilt")
                }
              >
                {tools ? (
                  <div className="tool-face" data-tool={item.id}>
                    {item.logo && (
                      <picture>
                        <img
                          src={item.logo}
                          width={44}
                          height={44}
                          alt=""
                          onError={(event) => {
                            event.currentTarget.hidden = true;
                          }}
                        />
                      </picture>
                    )}
                    <small>{item.category}</small>
                    <strong>{item.title}</strong>
                    <p>{item.description}</p>
                  </div>
                ) : item.screenshot ? (
                  <ProjectInterface item={item} eager={index === initial} />
                ) : (
                  <div className="preview-unavailable">
                    {item.title}
                    <small>Preview unavailable</small>
                  </div>
                )}
              </a>
            </div>
          );
        })}
      </div>
      <div className="cover-controls">
        <button
          type="button"
          aria-label={"Previous " + label}
          disabled={items.length < 2}
          onClick={() => step(-1)}
        >
          <ArrowLeft size={18} />
        </button>
        <div className="dots">
          {items.map((item, index) => (
            <button
              type="button"
              key={item.id}
              aria-label={"Center " + item.title}
              aria-current={index === active ? "true" : undefined}
              onClick={() => center(index)}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label={"Next " + label}
          disabled={items.length < 2}
          onClick={() => step(1)}
        >
          <ArrowRight size={18} />
        </button>
      </div>
      <p role="status" className="cover-caption">
        {items[active].title} <span>· {items[active].category}</span>
      </p>
    </div>
  );
}
