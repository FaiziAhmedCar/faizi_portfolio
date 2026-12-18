'use client';

import { useEffect, useRef } from "react";

/**
 * Global ambient background gradients, scroll progress bar, and batched
 * IntersectionObserver scroll reveals without blocking initial paint or GSAP reflows.
 */
export default function PageEffects() {
  const progressBarRef = useRef(null);

  useEffect(() => {
    const progressEl = progressBarRef.current;
    let maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    let rafId = null;

    const updateProgress = () => {
      rafId = null;
      if (!progressEl) return;
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      progressEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            maxScroll = Math.max(
              1,
              document.documentElement.scrollHeight - window.innerHeight
            );
            onScroll();
          })
        : null;

    resizeObserver?.observe(document.documentElement);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      resizeObserver?.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof IntersectionObserver === "undefined") return;

    const targets = Array.from(document.querySelectorAll("[data-reveal]"));
    if (targets.length === 0) return;

    const viewportH = window.innerHeight;
    let observer;
    let cleanupScrollCheck;

    // Batch all geometric reads before any class writes to prevent forced reflows
    const initRaf = window.requestAnimationFrame(() => {
      const belowFold = [];
      for (const el of targets) {
        if (el.getBoundingClientRect().top > viewportH * 0.95) {
          belowFold.push(el);
        }
      }
      if (belowFold.length === 0) return;

      for (const el of belowFold) {
        el.classList.add("reveal-pending");
      }

      const revealVisible = (el) => {
        el.classList.remove("reveal-pending");
        el.classList.add("reveal-visible");
        observer?.unobserve(el);
      };

      // Also reveal any elements skipped over during fast programmatic/anchor scrolling
      const flushScrolledPast = () => {
        const thresholdY = window.innerHeight * 1.02;
        const ready = [];
        for (const el of belowFold) {
          if (el.classList.contains("reveal-pending") && el.getBoundingClientRect().top <= thresholdY) {
            ready.push(el);
          }
        }
        ready.forEach(revealVisible);
      };

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
              revealVisible(entry.target);
            }
          }
        },
        { rootMargin: "0px 0px -4% 0px", threshold: 0.02 }
      );

      for (const el of belowFold) {
        observer.observe(el);
      }

      let scrollCheckRaf = null;
      const onScrollCheck = () => {
        if (scrollCheckRaf !== null) return;
        scrollCheckRaf = window.requestAnimationFrame(() => {
          scrollCheckRaf = null;
          flushScrolledPast();
        });
      };
      window.addEventListener("scroll", onScrollCheck, { passive: true });
      cleanupScrollCheck = () => {
        window.removeEventListener("scroll", onScrollCheck);
        if (scrollCheckRaf !== null) window.cancelAnimationFrame(scrollCheckRaf);
      };
    });

    return () => {
      window.cancelAnimationFrame(initRaf);
      observer?.disconnect();
      cleanupScrollCheck?.();
    };
  }, []);

  return (
    <>
      {/* Scroll-linked top progress bar */}
      <div className="fixed top-0 left-0 right-0 h-[2.5px] z-[60] pointer-events-none bg-transparent">
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-gradient-to-r from-indigo-500 via-sky-400 to-purple-500 will-change-transform"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* Lightweight radial-gradient ambient orbs (avoids expensive mobile blur filters) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 pointer-events-none overflow-hidden"
      >
        <div
          className="hidden sm:block absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full animate-float-slow"
          style={{
            background:
              "radial-gradient(circle, rgba(99, 102, 241, 0.14) 0%, transparent 70%)",
          }}
        />
        <div
          className="hidden sm:block absolute top-1/2 -right-36 w-[480px] h-[480px] rounded-full animate-float-reverse"
          style={{
            background:
              "radial-gradient(circle, rgba(14, 165, 233, 0.12) 0%, transparent 70%)",
          }}
        />
      </div>
    </>
  );
}
