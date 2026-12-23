"use client";
import Link from "next/link";
import type { PointerEvent } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  CodeXml,
  ChartNoAxesCombined,
  Layers,
  PenTool,
  Globe2,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { profile } from "../../data/profile";
import { socialLinks } from "../../data/socialLinks";

const expertise = [
  {
    title: "Full Stack Development",
    href: "/web-development",
    description: "Scalable & high-performance solutions",
    Icon: CodeXml,
  },
  {
    title: "Digital Marketing",
    href: "/digital-marketing",
    description: "Strategy, creativity & digital growth",
    Icon: ChartNoAxesCombined,
  },
  {
    title: "UI/UX Design",
    href: "/services#ui-ux-design",
    description: "Intuitive & immersive experiences",
    Icon: Layers,
  },
  {
    title: "Creative Design",
    href: "/services#creative-design",
    description: "Visual storytelling & brand identity",
    Icon: PenTool,
  },
];
const profileIcons = [
  { name: "Instagram", icon: "instagram", url: socialLinks.Instagram },
  { name: "Facebook", icon: "facebook", url: socialLinks.Facebook },
  { name: "LinkedIn", icon: "linkedin", url: socialLinks.LinkedIn },
  { name: "GitHub", icon: "github", url: socialLinks.GitHub },
  {
    name: "WhatsApp",
    icon: "whatsapp",
    url: socialLinks.WhatsApp
      ? "https://wa.me/" + socialLinks.WhatsApp.replace(/\D/g, "")
      : "",
  },
  { name: "Behance", icon: "behance", url: socialLinks.Behance },
];
const linkedProfiles = profileIcons.filter(({url})=> /^https:\/\/[^/]+\/.+/.test(url));
function SocialRow(){
 const profiles=linkedProfiles.length?linkedProfiles:profileIcons;
 return <ul className="footer-socials" aria-label="Social profiles">
 {profiles.map(({name,icon,url})=>{
 const logo=<span className="social-icon" aria-hidden="true" style={{maskImage:"url(/tools/"+icon+".svg)"}}/>;
 return <li key={name}>{url?<a className="social-circle" href={url} target="_blank" rel="noopener noreferrer" title={name} aria-label={name}>{logo}</a>:<span className="social-circle" role="img" title={name+" ? Link pending"} aria-label={name+" profile link pending"}>{logo}</span>}</li>
 })}
 </ul>
}

function tilt(event: PointerEvent<HTMLElement>) {
  if (
    event.pointerType !== "mouse" ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const element = event.currentTarget;
  const bounds = element.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;
  element.style.setProperty("--light-x", x * 100 + "%");
  element.style.setProperty("--light-y", y * 100 + "%");
  element.style.setProperty("--card-x", (y - 0.5) * -6 + "deg");
  element.style.setProperty("--card-y", (x - 0.5) * 8 + "deg");
}
function resetTilt(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty("--card-x");
  event.currentTarget.style.removeProperty("--card-y");
  event.currentTarget.style.removeProperty("--light-x");
  event.currentTarget.style.removeProperty("--light-y");
}
function Divider() {
  return (
    <div className="footer-circuit" aria-hidden="true">
      <span />
    </div>
  );
}

export default function SiteFooter({
  expanded,
  openContact,
}: {
  expanded: boolean;
  openContact: () => void;
}) {
  return (
    <footer className="site-footer">
      <div className="footer-identity">
        <Link href="/" className="footer-mark" aria-label="Aamna Fatima home">
          AF<span>.</span>
        </Link>
        <h2>{profile.name}</h2>
        <p className="footer-role">
          Full Stack Developer &amp; Digital Marketer
        </p>
        <p>
          Engineering digital experiences. Designing with purpose. Building for
          impact.
        </p>
      </div>
      {expanded && <FooterDetails openContact={openContact} />}
    </footer>
  );
}

function FooterDetails({ openContact }: { openContact: () => void }) {
  return (
    <>
      <div className="footer-expertise">
        {expertise.map(({ title, description, Icon, href }) => (
          <article key={title} onPointerMove={tilt} onPointerLeave={resetTilt}>
            <span className="footer-expertise-icon" aria-hidden="true">
              <Icon size={18} />
            </span>
            <h3>
              <a href={href} className="footer-card-action">
                {title}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
      <Divider />
      <section
        className="footer-collaboration"
        aria-labelledby="footer-collaboration"
      >
        <Globe2 size={23} aria-hidden="true" />
        <button className="footer-role footer-card-action" onClick={openContact} aria-haspopup="dialog">
          Collaboration
          <ArrowUpRight size={19} aria-hidden="true" />
        </button>
        <h2 id="footer-collaboration">Great ideas deserve great execution.</h2>
        <p>Open to remote projects and creative collaborations.</p>
      </section>
      <div className="footer-details">
        <section>
          <h2>
            Let’s stay <em>connected.</em>
          </h2>
          {profile.email && (
            <a href={"mailto:" + profile.email}>
              <Mail size={18} />
              <span>
                <small>Email</small>
                {profile.email}
              </span>
            </a>
          )}
          {profile.phone && (
            <a href={"tel:" + profile.phone.replace(/[^+0-9]/g, "")}>
              <Phone size={18} />
              <span>
                <small>Contact number</small>
                {profile.phone}
              </span>
            </a>
          )}
          <button onClick={openContact} aria-haspopup="dialog">
            <Mail size={18} />
            Send an inquiry{" "}
            <ArrowUpRight
              className="footer-inquiry-arrow"
              size={15}
              aria-hidden="true"
            />
          </button>
          <SocialRow/>
        </section>
        <section className="footer-location">
          <h2>
            Based <em>in</em>
          </h2>
          <div className="footer-pin" aria-hidden="true">
            <div />
            <MapPin size={34} />
          </div>
          <p>
            <strong>{profile.location}</strong>
          </p>
          <p>Connecting beyond borders.</p>
        </section>
      </div>
      <nav className="footer-quick" aria-label="Footer navigation">
        <Link href="/work">Work</Link>
        <Link href="/services">Services</Link>
        <a href="/#process">Process</a>
      </nav>
      <Divider />
      <div className="footer-end">
        <p>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <p>Designed with creativity. Engineered with precision.</p>
        <button
          className="footer-top icon-button"
          aria-label="Back to top"
          onClick={() => {
            const reduced = matchMedia(
              "(prefers-reduced-motion: reduce)",
            ).matches;
            document.getElementById("page-top")?.focus({ preventScroll: true });
            window.scrollTo({
              top: 0,
              behavior: reduced ? "instant" : "smooth",
            });
          }}
        >
          <ArrowUp size={19} />
        </button>
      </div>
    </>
  );
}
