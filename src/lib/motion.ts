'use client';

import { useEffect, RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isFinePointer(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(pointer: coarse)').matches
  );
}

/**
 * Attaches smooth GSAP quickTo magnetic cursor-follow micro-interaction to interactive elements.
 * Automatically disabled on coarse-pointer/touch devices and when prefers-reduced-motion is enabled.
 */
export function useMagnetic(
  ref: RefObject<HTMLElement | null>,
  maxOffset = 4.5
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    let cleanupListeners: (() => void) | undefined;

    mm.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
      const quickX = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
      const quickY = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });

      const handleMove = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
        const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
        quickX(Math.max(-1, Math.min(1, relX)) * maxOffset);
        quickY(Math.max(-1, Math.min(1, relY)) * maxOffset);
      };

      const handleLeave = () => {
        gsap.to(el, {
          x: 0,
          y: 0,
          duration: 0.5,
          ease: 'expo.out',
          overwrite: 'auto',
        });
      };

      el.addEventListener('mousemove', handleMove);
      el.addEventListener('mouseleave', handleLeave);

      cleanupListeners = () => {
        el.removeEventListener('mousemove', handleMove);
        el.removeEventListener('mouseleave', handleLeave);
        gsap.set(el, { clearProps: 'transform' });
      };
    });

    return () => {
      cleanupListeners?.();
      mm.revert();
    };
  }, [ref, maxOffset]);
}

/**
 * Unified scroll-triggered section reveal using gsap.matchMedia() and data attributes:
 * - [data-reveal="eyebrow"]: slides in cleanly with crisp settle
 * - [data-reveal="mask"]: masked upward headline reveal
 * - [data-reveal="divider"]: directional hairline draw-in
 * - [data-reveal="item"]: staggered content block reveals
 * - [data-reveal="float"]: restrained ambient floating drift for decorative accents
 */
export function useSectionReveal(sectionRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const eyebrows = section.querySelectorAll('[data-reveal="eyebrow"]');
        const masks = section.querySelectorAll('[data-reveal="mask"]');
        const dividers = section.querySelectorAll('[data-reveal="divider"]');
        const items = section.querySelectorAll('[data-reveal="item"]');
        const floats = section.querySelectorAll('[data-reveal="float"]');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            once: true,
          },
        });

        if (eyebrows.length) {
          tl.from(eyebrows, {
            opacity: 0,
            x: -18,
            duration: 0.55,
            ease: 'expo.out',
            clearProps: 'transform,opacity',
          });
        }

        if (masks.length) {
          tl.from(
            masks,
            {
              yPercent: 108,
              opacity: 0,
              duration: 0.82,
              ease: 'expo.out',
              stagger: 0.08,
              clearProps: 'transform,opacity',
            },
            eyebrows.length ? '-=0.38' : 0
          );
        }

        if (dividers.length) {
          tl.from(
            dividers,
            {
              scaleX: 0,
              transformOrigin: 'left center',
              duration: 0.85,
              ease: 'expo.out',
              clearProps: 'transform',
            },
            '-=0.55'
          );
        }

        if (items.length) {
          tl.from(
            items,
            {
              y: 26,
              opacity: 0,
              duration: 0.7,
              ease: 'power3.out',
              stagger: 0.07,
              clearProps: 'transform,opacity',
            },
            '-=0.52'
          );
        }

        if (floats.length) {
          floats.forEach((el, idx) => {
            gsap.to(el, {
              y: idx % 2 === 0 ? -5 : 5,
              duration: 2.8 + idx * 0.4,
              ease: 'sine.inOut',
              repeat: -1,
              yoyo: true,
            });
          });
        }
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [sectionRef]);
}
