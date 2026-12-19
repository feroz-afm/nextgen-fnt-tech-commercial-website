"use client";

import { useEffect } from "react";

/**
 * Site-wide motion that needs one listener, not one per component:
 *  - scroll progress bar (#scroll-bar) and --sy for the hero ghost text
 *  - light that follows the pointer inside .panel cards
 *  - 3D tilt on [data-tilt] elements (value = max degrees); panels tilt a little by default
 *  - magnetic pull on .btn and .magnetic elements
 * Pointer effects run only with a mouse and are skipped in calm mode.
 */
export function PointerFX() {
  useEffect(() => {
    const root = document.documentElement;
    const bar = document.getElementById("scroll-bar");
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        root.style.setProperty("--sy", String(Math.round(window.scrollY)));
        const max = root.scrollHeight - window.innerHeight;
        if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let tilted: HTMLElement | null = null;
    let pulled: HTMLElement | null = null;
    const resetTilt = () => {
      if (tilted) tilted.style.transform = "";
      tilted = null;
    };
    const resetPull = () => {
      if (pulled) pulled.style.transform = "";
      pulled = null;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || root.getAttribute("data-calm") === "true") return;
      const t = e.target as Element | null;
      if (!t || !t.closest) return;

      const card = t.closest<HTMLElement>(".panel");
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      }

      // Cards tilt a little by default; forms, dialogs and data-tilt="0" stay flat.
      let tilt = t.closest<HTMLElement>("[data-tilt]");
      if (!tilt && card && !card.closest("dialog") && !card.querySelector("input, textarea, select")) {
        tilt = card;
        tilt.dataset.tilt = "3.5";
      }
      if (tilt && tilt.dataset.tilt === "0") tilt = null;
      if (tilted && tilted !== tilt) resetTilt();
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        const max = Number(tilt.dataset.tilt) || 6;
        tilt.style.transform = `perspective(1100px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg)`;
        tilted = tilt;
      }

      const pull = t.closest<HTMLElement>(".btn, .magnetic");
      if (pulled && pulled !== pull) resetPull();
      if (pull && !pull.closest(".legacy")) {
        const r = pull.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        pull.style.transform = `translate(${(dx * 10).toFixed(1)}px, ${(dy * 8).toFixed(1)}px)`;
        pulled = pull;
      }
    };
    const onLeave = () => {
      resetTilt();
      resetPull();
    };

    if (fine) {
      document.addEventListener("pointermove", onMove, { passive: true });
      root.addEventListener("pointerleave", onLeave);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
