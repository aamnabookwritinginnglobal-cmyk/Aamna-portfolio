"use client";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Download,
  Layers,
  Target,
  CodeXml,
  PenTool,
  ChartNoAxesCombined,
} from "lucide-react";
import type { PointerEvent } from "react";
import { profile } from "../../data/profile";
import { capabilities } from "../../data/capabilities";
import s from "./About.module.css";

const facts = [
  { label: "Role", value: "Full Stack Developer", Icon: BriefcaseBusiness },
  { label: "Company", value: profile.company, Icon: Layers },
  {
    label: "Focus",
    value: "Development, Design, Marketing & Creative",
    Icon: Target,
  },
];
const skills = [
  {
    title: "Full-stack Development",
    text: "Build responsive, scalable and high-performance web applications.",
    href: "/web-development",
  },
  {
    title: "UI/UX Design",
    text: "Turn requirements into clean layouts, intuitive interactions and accessible experiences.",
    href: "/services#ui-ux-design",
  },
  {
    title: "Digital Marketing",
    text: "Plan and execute campaigns, create engaging content and help brands reach the right audience.",
    href: "/digital-marketing",
  },
  {
    title: "Analytics & Growth",
    text: "Measure performance, review insights and identify opportunities for continuous growth.",
    href: "/#process",
  },
];
function track(e: PointerEvent<HTMLElement>) {
  if (
    e.pointerType !== "mouse" ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const el = e.currentTarget,
    r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width,
    y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--x", String(x - 0.5));
  el.style.setProperty("--y", String(y - 0.5));
}
function reset(e: PointerEvent<HTMLElement>) {
  e.currentTarget.style.removeProperty("--x");
  e.currentTarget.style.removeProperty("--y");
}
const motion = { onPointerMove: track, onPointerLeave: reset };

function Portrait({ expanded }: { expanded: boolean }) {
  return (
    <div className={s.portrait} aria-hidden="true" {...motion}>
      <div className={s.ring} />
      <Image
        src="/images/about-avatar.webp"
        alt=""
        width={1080}
        height={1080}
        unoptimized
        loading={expanded ? "eager" : "lazy"}
        className={s.avatar}
      />
      <svg className={s.orbit} viewBox="0 0 500 450" fill="none">
        {Array.from({ length: 17 }, (_, i) => (
          <path
            key={i}
            d={`M 92 260 C -140 ${358 + i * 3}, 169 ${417 - i * 2}, 399 ${310 - i} Q 525 ${232 - i}, 418 232`}
            stroke="currentColor"
            opacity={i === 0 ? 0.94 : 0.092}
            strokeWidth={i === 0 ? 1.5 : 0.8}
          />
        ))}
      </svg>
      <div className={s.panels}>
        <div className={s.code}>
          <CodeXml />
          <span>
            const ui = () =&gt; &#123;
            <br />  return &lt;App /&gt;
            <br />
            &#125;
          </span>
        </div>
        <div className={s.design}>
          <PenTool />
          <i />
        </div>
        <div className={s.chart}>
          <ChartNoAxesCombined />
          <svg viewBox="0 0 80 32">
            <path
              d="M1 27L16 18L27 22L46 8L57 14L78 2"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
export default function AboutView({
  expanded,
  cv,
}: {
  expanded: boolean;
  cv: string | null;
}) {
  const Heading = expanded ? "h1" : "h2";
  return (
    <section className={s.about} id="about" aria-labelledby="about-title">
      <svg
        aria-hidden="true"
        className={s.mesh}
        viewBox="0 0 1400 550"
        preserveAspectRatio="none"
      >
        {Array.from({ length: 26 }, (_, i) => (
          <path
            key={i}
            d={`M-10 ${226 + i * 5} C 370 ${510 - i * 9},920 ${400 + i * 8},1410 ${120 + i * 6}`}
            fill="none"
            stroke="currentColor"
            strokeWidth=".65"
          />
        ))}
      </svg>
      <div className={s.hero}>
        <Portrait expanded={expanded} />
        <div className={s.copy}>
          <small>About Me</small>
          <Heading id="about-title">
            Hi, I&apos;m <em>{profile.name}</em>
          </Heading>
          <p className={s.role}>
            Full Stack Developer &amp; Digital Marketer at{" "}
            <em>{profile.company}</em>
          </p>
          <p>
            I build responsive websites, design intuitive interfaces and help
            businesses strengthen their digital presence through technology,
            creativity and data-driven strategy.
          </p>
          <p>
            I connect the build with what comes next: how visitors discover the
            site, understand it, and take action.
          </p>
          <div className={s.actions}>
            <button
              type="button"
              {...motion}
              aria-haspopup="dialog"
              onClick={() =>
                document
                  .querySelector<HTMLDialogElement>("dialog.collaboration")
                  ?.showModal()
              }
            >
              Let&apos;s Work Together <ArrowUpRight size={18} />
            </button>
            {cv && (
              <a href={cv} download>
                Download CV <Download size={16} />
              </a>
            )}
          </div>
        </div>
        <dl className={s.facts} {...motion}>
          {facts.map(({ label, value, Icon }) => (
            <div key={label}>
              <dt>
                <Icon aria-hidden="true" size={22} />
                {label}
              </dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className={s.line}>
        <h2>What I Do</h2>
        <p>A blend of development, design and digital strategy.</p>
      </div>
      <div className={s.cards}>
        {skills.map(({ title, text, href }, i) => {
          const Icon = capabilities[i].Icon;
          const Destination = href.startsWith("/#") ? "a" : Link;
          return (
            <Destination className={s.card} href={href} key={title} {...motion}>
              <div>
                <Icon aria-hidden="true" size={26} />
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
              <span
                className={s.art}
                aria-hidden="true"
                style={{
                  backgroundPosition:
                    (i % 2 ? "100%" : "0") + " " + (i > 1 ? "100%" : "0"),
                }}
              >
                {i === 3 && (
                  <svg viewBox="0 0 100 100">
                    <path
                      d="M24 64L32 57L38 59L46 48L55 51L61 42L70 44L83 31"
                      fill="none"
                      stroke="#f5ffbb"
                      strokeWidth="1.6"
                      pathLength="1"
                    />
                  </svg>
                )}
              </span>
            </Destination>
          );
        })}
      </div>
    </section>
  );
}
