"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Contact from "../sections/Contact";
import ParticleDissolve from "./ParticleDissolve";
import BrandedIntro from "./BrandedIntro";
import InteractiveBackground from "./InteractiveBackground";
import Monogram from "./Monogram";
import SiteFooter from "./SiteFooter";
import { profile } from "../../data/profile";

const navigation = [
  ["/", "Home", "Explore my digital portfolio."],
  ["/about", "About Me", "Discover the person behind the code."],
  ["/experience", "Experience", "Explore my professional journey."],
  ["/web-development", "Web Development", "Discover my development projects."],
  [
    "/digital-marketing",
    "Digital Marketing",
    "Explore my marketing and creative work.",
  ],
  ["/technologies", "Technologies", "Explore the tools behind the portfolio."],
  ["/work", "Work", "Browse the combined portfolio."],
  ["/services", "Services", "Find support for your next project."],
  ["/#process", "Process", "See how projects move from idea to launch."],
  ["", "Contact", "Let’s create something exceptional."],
];
function Brand() {
  return (
    <Link className="brand" href="/">
      <span className="brand-mark">
        <Monogram />
      </span>
      <span className="brand-wordmark">{profile.name}</span>
    </Link>
  );
}
export default function Shell({ children }: { children: React.ReactNode }) {
  const drawer = useRef<HTMLDialogElement>(null),
    dialog = useRef<HTMLDialogElement>(null);

  const drawerPanel = useRef<HTMLDivElement>(null);
  const collaborationPanel = useRef<HTMLDivElement>(null);
  const collaborationTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const backdropPress = useRef(false);
  const [collaborationClosing, setCollaborationClosing] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [closing, setClosing] = useState(false);
  const path = usePathname();
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
      if (collaborationTimer.current) clearTimeout(collaborationTimer.current);
    },
    [],
  );
  function shut(after?: () => void) {
    if (timer.current) return;
    function finish() {
      timer.current = null;
      drawer.current?.close();
      setClosing(false);
      after?.();
    }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    setClosing(true);
    timer.current = setTimeout(finish, 570);
  }
  function openFooterCollaboration() {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.getElementById("page-top")?.focus({ preventScroll: true });
    dialog.current?.showModal();
    dialog.current?.scrollTo({ top: 0, behavior: "instant" });
  }
  function closeCollaboration() {
    const modal = dialog.current;
    if (!modal?.open || collaborationTimer.current !== null) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      modal.close();
      return;
    }
    setCollaborationClosing(true);
    collaborationTimer.current = setTimeout(() => {
      modal.close();
      collaborationTimer.current = null;
      setCollaborationClosing(false);
    }, 570);
  }

  return (
    <>
      <InteractiveBackground />
      <BrandedIntro />
      <a className="skip" href="#content">
        Skip to content
      </a>
      <header id="page-top" tabIndex={-1}>
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.slice(0, 6).map(([href, title]) =>
            href ? (
              <Link
                key={href}
                href={href}
                aria-current={path === href ? "page" : undefined}
              >
                {title === "About Me" ? "About" : title}
              </Link>
            ) : (
              <button key={title} onClick={() => dialog.current?.showModal()}>
                Contact
              </button>
            ),
          )}
        </nav>
        <div className="header-actions">
          <button
            className="primary magnetic"
            onClick={() => dialog.current?.showModal()}
          >
            Let’s Collaborate <ArrowUpRight size={16} />
          </button>
          <button
            className="icon-button open-drawer"
            aria-label="Open navigation"
            onClick={() => drawer.current?.showModal()}
          >
            <Menu size={22} />
          </button>
        </div>
      </header>
      <main id="content" key={path} className="page-enter">
        {children}
      </main>
      <SiteFooter expanded={path === "/"} openContact={openFooterCollaboration} />
      <dialog
        ref={drawer}
        className="drawer"
        aria-label="Site navigation"
        data-closing={closing}
        onCancel={(event) => {
          event.preventDefault();
          shut();
        }}
        onClick={(event) => {
          if (event.target === drawer.current) shut();
        }}
      >
        <div className="drawer-panel" ref={drawerPanel}>
          <button
            className="icon-button dialog-close"
            aria-label="Close navigation"
            onClick={() => shut()}
          >
            <X size={21} />
          </button>
          <Brand />
          <nav>
            {navigation.map(([href, title, copy], index) => {
              const content = (
                <>
                  <small>0{index + 1}</small>
                  <span>
                    <strong>{title}</strong>
                    <span>{copy}</span>
                  </span>
                  <ArrowUpRight size={16} />
                </>
              );
              const Destination = href.startsWith("/#") ? "a" : Link;
              return href ? (
                <Destination
                  href={href}
                  key={title}
                  aria-current={href === path ? "page" : undefined}
                  onClick={() => drawer.current?.close()}
                >
                  {content}
                </Destination>
              ) : (
                <button
                  key={title}
                  onClick={() => shut(() => dialog.current?.showModal())}
                >
                  {content}
                </button>
              );
            })}
          </nav>
        </div>
        {closing && <ParticleDissolve source={drawerPanel} />}
      </dialog>
      <dialog
        ref={dialog}
        className="collaboration"
        aria-labelledby="collaboration-title"
        data-closing={collaborationClosing}
        onCancel={(event) => {
          event.preventDefault();
          closeCollaboration();
        }}
        onPointerDown={(event) => {
          backdropPress.current = event.target === event.currentTarget;
        }}
        onClick={(event) => {
          if (backdropPress.current && event.target === event.currentTarget) {
            closeCollaboration();
          }
          backdropPress.current = false;
        }}
      >
        <div
          className="collaboration-panel"
          ref={collaborationPanel}
          inert={collaborationClosing}
        >
          <Contact close={closeCollaboration} />
        </div>
        {collaborationClosing && (
          <ParticleDissolve source={collaborationPanel} />
        )}
      </dialog>
    </>
  );
}
