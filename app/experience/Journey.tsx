"use client";
import { useEffect, useRef, type PointerEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  BriefcaseBusiness,
  CalendarDays,
  ExternalLink,
  ArrowUpRight,
  CodeXml,
  Image as Picture,
} from "lucide-react";
import { profile } from "../../data/profile";
import { Environment, Platform } from "./Visuals";
import s from "./journey.module.css";

const positions = [
  {
    title: "Full Stack Developer",
    description: "Building responsive, functional digital experiences.",
    items: [
      "Responsive web applications",
      "Frontend interfaces & UI/UX",
      "APIs & backend services",
      "Website optimisation & maintenance",
    ],
    label: "Website Portfolio",
    href: "/web-development",
  },
  {
    title: "Digital Marketing Specialist",
    description: "Connecting brands with the right audiences.",
    items: [
      "Digital marketing strategy",
      "Social content & campaigns",
      "Brand-focused creative assets",
      "Audience growth & performance",
    ],
    label: "Marketing Portfolio",
    href: "/digital-marketing",
  },
];
const steps = [
  ["Strategy", "Understand the audience."],
  ["Design", "Create the experience."],
  ["Development", "Build the solution."],
  ["Optimisation", "Refine performance."],
];

function move(event: PointerEvent<HTMLElement>) {
  if (
    event.pointerType !== "mouse" ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const node = event.currentTarget,
    rect = node.getBoundingClientRect();
  node.style.setProperty(
    "--mx",
    String((event.clientX - rect.left) / rect.width - 0.5),
  );
  node.style.setProperty(
    "--my",
    String((event.clientY - rect.top) / rect.height - 0.5),
  );
}
function reset({ currentTarget }: PointerEvent<HTMLElement>) {
  currentTarget.style.removeProperty("--mx");
  currentTarget.style.removeProperty("--my");
}
const interaction = { onPointerMove: move, onPointerLeave: reset };

function ExperienceHeader() {
  return (
    <div className={s.top} data-motion="">
      <div>
        <small>My Journey</small>
        <h1>Experience</h1>
        <p>Connecting technology, creativity and digital growth.</p>
      </div>
      <div className={s.stat}>
        <strong>1 Year</strong>
        <div>
          Professional Experience
          <div className={s.company}>
            <BriefcaseBusiness />
            {profile.company}
            <i />
            <CalendarDays />
            {profile.dates}
          </div>
        </div>
      </div>
    </div>
  );
}
function Device({ marketing }: { marketing: boolean }) {
  return (
    <div aria-hidden="true" className={s.device}>
      <div className={marketing ? s.phone : s.laptop}>
        <Image
          src={
            marketing
              ? "/images/experience-1.webp"
              : "/images/experience-0.webp"
          }
          width={887}
          height={887}
          unoptimized
          loading="eager"
          alt=""
        />
        {marketing ? (
          <svg viewBox="0 0 887 887" className={s.plot}>
            <path
              d="M450 429Q500 412 527 396 L599 373 Q719 334 785 228"
              pathLength="1"
            />
          </svg>
        ) : (
          <span className={s.scan} />
        )}
      </div>
      {marketing ? (
        <div className={s.orbit} />
      ) : (
        <>
          <span className={s.symbol}>
            <CodeXml />
          </span>
          <span className={s.window}>
            <i />
            <Picture />
            <b />
          </span>
        </>
      )}
    </div>
  );
}
function RoleCard({ index }: { index: number }) {
  const role = positions[index];
  return (
    <article className={s.card} {...interaction} data-motion="">
      <Device marketing={index === 1} />
      <h2>{role.title}</h2>
      <p>{role.description}</p>
      <h3>Responsibilities</h3>
      <ul>
        {role.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <Link href={role.href} className={s.button} {...interaction}>
        <ExternalLink aria-hidden="true" />
        {role.label}
        <ArrowUpRight aria-hidden="true" />
      </Link>
    </article>
  );
}
function Workflow() {
  return (
    <section
      className={s.workflow}
      data-motion=""
      aria-labelledby="workflow-title"
    >
      <h2 id="workflow-title">Connecting Development and Marketing</h2>
      <p>From the first impression to a seamless digital experience.</p>
      <ol>
        {steps.map(([name, description], i) => (
          <li key={name} tabIndex={0}>
            <Platform index={i} />
            <h3>{name}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
export default function Journey() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!root.current || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver((entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        target.toggleAttribute("data-paused", !isIntersecting);
        if (isIntersecting) target.setAttribute("data-seen", "");
      }),
    );
    root.current
      .querySelectorAll("[data-motion]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <div className={s.journey} ref={root}>
      <Environment />
      <ExperienceHeader />
      <div className={s.timeline} data-motion="">
        <i />
        {profile.company} <span>•</span> {profile.dates}
        <b />
      </div>
      <div className={s.cards}>
        <RoleCard index={0} />
        <RoleCard index={1} />
      </div>
      <Workflow />
    </div>
  );
}
