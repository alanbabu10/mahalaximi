"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import PrakashGroupLogo from "./PrakashGroupLogo";

// Full-screen brand loader: MTPI logo + the animated Prakash Group logo.
// Shown on the first load and on every page change.
const FIRST_LOAD_MS = 2600; // long enough for the Prakash rays to finish fanning out
const NAV_MS = 1800;
const REDUCED_MS = 500;
const FADE_MS = 450;
const MAX_WAIT_MS = 6000; // never block the page longer than this

type Phase = "show" | "hide" | "gone";

export default function PageLoader() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("show");
  const [cycle, setCycle] = useState(0);
  const shownAt = useRef(0);
  const timers = useRef<number[]>([]);
  const firstPath = useRef(true);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const hideAfter = useCallback((minMs: number) => {
    clearTimers();
    const wait = Math.max(0, shownAt.current + (reduced() ? REDUCED_MS : minMs) - performance.now());
    timers.current.push(
      window.setTimeout(() => {
        setPhase("hide");
        timers.current.push(window.setTimeout(() => setPhase("gone"), FADE_MS));
      }, wait)
    );
  }, []);

  const show = useCallback(() => {
    clearTimers();
    shownAt.current = performance.now();
    setCycle((c) => c + 1);
    setPhase("show");
    // Safety net in case the navigation never completes.
    timers.current.push(window.setTimeout(() => hideAfter(0), MAX_WAIT_MS));
  }, [hideAfter]);

  // First load: wait for the window to finish loading, then let the animation finish.
  useEffect(() => {
    shownAt.current = 0; // measured from navigation start
    const done = () => hideAfter(FIRST_LOAD_MS);
    if (document.readyState === "complete") done();
    else {
      window.addEventListener("load", done, { once: true });
      timers.current.push(window.setTimeout(done, MAX_WAIT_MS));
    }
    return () => {
      window.removeEventListener("load", done);
      clearTimers();
    };
  }, [hideAfter]);

  // Start the loader as soon as an internal link to another page is clicked.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || !a.href || a.hasAttribute("download")) return;
      if (a.target && a.target !== "_self") return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return; // same page / #hash links
      show();
    };
    // Browser back/forward: nothing was clicked, so start it here.
    const onPop = () => show();
    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPop);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPop);
    };
  }, [show]);

  // Route changed (link click or browser back/forward): fade out once the minimum time has passed.
  useEffect(() => {
    if (firstPath.current) {
      firstPath.current = false;
      return;
    }
    hideAfter(NAV_MS);
  }, [pathname, hideAfter]);

  // Stop the page scrolling behind the loader.
  useEffect(() => {
    const root = document.documentElement;
    if (phase === "show") root.style.overflow = "hidden";
    else root.style.overflow = "";
    return () => {
      root.style.overflow = "";
    };
  }, [phase]);

  if (phase === "gone") return null;

  return (
    <div
      key={cycle}
      className={`page-loader${phase === "hide" ? " page-loader--hide" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Mahalaxmi Tools & Plastic Industries"
    >
      <div className="page-loader__inner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/logo-loader.webp"
          alt="Mahalaxmi Tools & Plastic Industries"
          width={120}
          height={120}
          className="page-loader__logo"
          fetchPriority="high"
        />
        <div className="page-loader__name">
          MAHALAXMI
          <span>Tools &amp; Plastic Industries</span>
        </div>
        <div className="page-loader__bar" aria-hidden="true">
          <span />
        </div>
        <div className="page-loader__group">
          <span className="page-loader__tag">A Prakash Group Company</span>
          <PrakashGroupLogo autoplay className="w-[170px] sm:w-[200px]" />
        </div>
      </div>
    </div>
  );
}
