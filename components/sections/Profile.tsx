import Link from "next/link";
import Image from "next/image";
import s from "./HomeExperience.module.css";
import TimelineMotion from "../ui/TimelineMotion";
import { BriefcaseBusiness, CalendarDays, ArrowUpRight } from "lucide-react";
import { profile, roles, getEmploymentPeriod } from "../../data/profile";

export { default as About } from "./About";

export function Experience({ expanded = false }: { expanded?: boolean }) {
  const period = getEmploymentPeriod();
  if (!expanded) {
    return (
      <section
        className={`section ${s.summary}`}
        id="experience"
        aria-labelledby="experience-title"
      >
        <div className={s.copy}>
          <small>My Journey</small>
          <h2 id="experience-title">Experience</h2>
          <div className={s.company}>
            <BriefcaseBusiness size={17} aria-hidden="true" />
            <strong>{profile.company}</strong>
            <span>
              <CalendarDays size={16} aria-hidden="true" />
              {period.range}
            </span>
          </div>
          <p>
            I build websites and plan the campaigns that bring people to them.
          </p>
          <Link className={`primary ${s.cta}`} href="/experience">
            Explore my experience <ArrowUpRight size={17} />
          </Link>
        </div>
        {roles.map((role, index) => (
          <article className={s.role} key={role.title}>
            <div className={s.scene} aria-hidden="true">
              <Image
                src={`/images/experience-${index}.webp`}
                width={887}
                height={887}
                alt=""
                unoptimized
              />
            </div>
            <div className={s.details}>
              <h3>
                <Link
                  href={index === 0 ? "/web-development" : "/digital-marketing"}
                >
                  {role.title}
                  <ArrowUpRight aria-hidden="true" size={19} />
                </Link>
              </h3>
              <ul>
                {role.items.slice(0, 3).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>
    );
  }
  return (
    <section className="section experience reveal">
      <div className="timeline-title">
        <BriefcaseBusiness size={19} />
        <strong>{profile.company}</strong>
        <span>
          {period.range}
          {period.duration && " · " + period.duration}
        </span>
      </div>
      <p>{profile.location} · Development and digital marketing</p>
      <TimelineMotion>
        {roles.map((role) => (
          <article className="panel" key={role.title}>
            <h3>{role.title}</h3>
            <p>{role.summary}</p>
            <details className="role-details" open>
              <summary>Responsibilities and skills applied</summary>
              <ul>
                {role.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </details>
          </article>
        ))}
      </TimelineMotion>
    </section>
  );
}
