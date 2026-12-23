"use client";
import { useEffect, useRef, useState } from "react";
import ParticleDissolve from "./ParticleDissolve";

let seenInMemory = false;
const sessionKey = "aamna-brand-intro-v1";

export default function BrandedIntro() {
  const dialog = useRef<HTMLDialogElement>(null);
  const mark = useRef<HTMLDivElement>(null);
  const [dissolving, setDissolving] = useState(false);
  useEffect(() => {
    const element = dialog.current;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const clearOpening = () =>
      delete document.documentElement.dataset.brandOpening;
    if (!element || seenInMemory || motion.matches) {
      clearOpening();
      return;
    }
    try {
      if (sessionStorage.getItem(sessionKey)) {
        clearOpening();
        return;
      }
    } catch {}
    let sweep = 0,
      finish = 0;
    const begin = requestAnimationFrame(() => {
      if (!element.isConnected) return;
      seenInMemory = true;
      try {
        sessionStorage.setItem(sessionKey, "seen");
      } catch {}
      element.showModal();
      clearOpening();
      sweep = window.setTimeout(() => {
        if (element.open) setDissolving(true);
      }, 560);
      finish = window.setTimeout(() => element.close(), 1490);
    });
    function reduced() {
      if (motion.matches) {
        cancelAnimationFrame(begin);
        clearOpening();
        if (element?.open) element.close();
      }
    }
    motion.addEventListener("change", reduced);
    return () => {
      cancelAnimationFrame(begin);
      clearTimeout(sweep);
      clearTimeout(finish);
      motion.removeEventListener("change", reduced);
      clearOpening();
      if (element.open) element.close();
    };
  }, []);
  return (
    <dialog
      className="branded-intro"
      aria-label="Aamna Fatima introduction"
      ref={dialog}
      data-dissolving={dissolving}
      onClose={() => setDissolving(false)}
    >
      <div className="intro-mark" ref={mark} aria-hidden="true">
        AF.
      </div>
      {dissolving && <ParticleDissolve mark={mark} duration={870} />}
      <button type="button" onClick={() => dialog.current?.close()}>
        Skip intro
      </button>
    </dialog>
  );
}
