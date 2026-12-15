'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { ArrowUp } from 'lucide-react';
import { prefersReducedMotion, useMagnetic } from '../lib/motion';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollToPlugin);
}

const RING_RADIUS = 20;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

/**
 * Floating bottom-right back-to-top control with scroll progress ring,
 * GSAP entrance/hover scale-rotation micro-interaction, and ScrollToPlugin return.
 */
export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const magneticRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);

  useMagnetic(magneticRef, 4);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;

      setProgress(pct);
      setVisible(y > 320);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // GSAP-driven entrance/exit transition
  useEffect(() => {
    const btn = buttonRef.current;
    if (!btn) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.to(btn, {
        autoAlpha: visible ? 1 : 0,
        y: visible ? 0 : 18,
        scale: visible ? 1 : 0.86,
        duration: visible ? 0.48 : 0.28,
        ease: visible ? 'expo.out' : 'power2.in',
        overwrite: 'auto',
      });
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(btn, {
        autoAlpha: visible ? 1 : 0,
        y: 0,
        scale: 1,
      });
    });

    return () => mm.revert();
  }, [visible]);

  const handleMouseEnter = () => {
    if (prefersReducedMotion()) return;
    if (buttonRef.current) {
      gsap.to(buttonRef.current, {
        scale: 1.1,
        rotate: 8,
        duration: 0.32,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }
    if (arrowRef.current) {
      gsap.to(arrowRef.current, {
        y: -2,
        rotate: -8,
        duration: 0.32,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }
  };

  const handleMouseLeave = () => {
    if (prefersReducedMotion()) return;
    if (buttonRef.current) {
      gsap.to(buttonRef.current, {
        scale: 1,
        rotate: 0,
        duration: 0.4,
        ease: 'expo.out',
        overwrite: 'auto',
      });
    }
    if (arrowRef.current) {
      gsap.to(arrowRef.current, {
        y: 0,
        rotate: 0,
        duration: 0.4,
        ease: 'expo.out',
        overwrite: 'auto',
      });
    }
  };

  const handleScrollTop = () => {
    if (prefersReducedMotion()) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    const htmlEl = document.documentElement;
    const prevBehavior = htmlEl.style.scrollBehavior;
    htmlEl.style.scrollBehavior = 'auto';

    const scrollDistance = window.scrollY;
    const duration = Math.min(1.2, Math.max(0.65, scrollDistance / 3800));

    if (arrowRef.current) {
      gsap.fromTo(
        arrowRef.current,
        { y: 0, rotate: 0 },
        { y: -3, rotate: 360, duration: 0.68, ease: 'expo.out', clearProps: 'transform' }
      );
    }

    gsap.to(window, {
      scrollTo: { y: 0, autoKill: true },
      duration,
      ease: 'power3.inOut',
      onComplete: () => {
        htmlEl.style.scrollBehavior = prevBehavior;
      },
      onInterrupt: () => {
        htmlEl.style.scrollBehavior = prevBehavior;
      },
    });
  };

  const dashOffset = RING_CIRCUMFERENCE * (1 - progress);

  return (
    <div ref={magneticRef} className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40">
      <button
        ref={buttonRef}
        type="button"
        onClick={handleScrollTop}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        data-cursor="top"
        aria-label="Scroll back to top"
        aria-hidden={!visible}
        tabIndex={visible ? 0 : -1}
        style={{ opacity: 0, visibility: 'hidden' }}
        className={`group relative w-12 h-12 rounded-full bg-[#0F1929]/90 backdrop-blur-md border border-[rgba(36,210,230,0.28)] hover:border-[#24D2E6] text-[#24D2E6] shadow-[0_12px_32px_rgba(7,13,23,0.75)] flex items-center justify-center transition-colors duration-300 cursor-pointer active:scale-95 will-change-transform ${
          visible ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        {/* Subtle Circular Scroll Progress Ring */}
        <svg
          viewBox="0 0 48 48"
          className="pointer-events-none absolute inset-0 w-full h-full -rotate-90"
          aria-hidden="true"
        >
          <circle
            cx="24"
            cy="24"
            r={RING_RADIUS}
            fill="none"
            stroke="rgba(36,210,230,0.14)"
            strokeWidth="2"
          />
          <circle
            cx="24"
            cy="24"
            r={RING_RADIUS}
            fill="none"
            stroke="#24D2E6"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={RING_CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
            style={{ transition: 'stroke-dashoffset 80ms linear' }}
          />
        </svg>

        <span
          ref={arrowRef}
          className="relative z-10 inline-flex items-center justify-center will-change-transform"
        >
          <ArrowUp className="w-4 h-4" />
        </span>
      </button>
    </div>
  );
}
