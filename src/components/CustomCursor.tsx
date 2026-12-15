'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

type CursorVariant = 'default' | 'interactive' | 'project' | 'top';

/**
 * Minimal, GPU-accelerated custom cursor driven by GSAP quickTo for silky trailing motion.
 * Separates outer GSAP positioning from inner scale/size state so transforms never collide.
 * Automatically disables on coarse-pointer/touch devices and reduced motion.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [pressed, setPressed] = useState(false);

  const ringRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const visibleRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mm = gsap.matchMedia();

    mm.add(
      '(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)',
      () => {
        if (window.matchMedia('(pointer: coarse)').matches) {
          setEnabled(false);
          return;
        }
        setEnabled(true);
      }
    );

    mm.add('(pointer: coarse), (hover: none), (prefers-reduced-motion: reduce)', () => {
      setEnabled(false);
      visibleRef.current = false;
      setVisible(false);
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const trail = trailRef.current;
    if (!dot || !ring || !trail) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
      gsap.set([dot, ring, trail], { xPercent: -50, yPercent: -50, x: -100, y: -100 });

      const dotX = gsap.quickTo(dot, 'x', { duration: 0.11, ease: 'power3.out' });
      const dotY = gsap.quickTo(dot, 'y', { duration: 0.11, ease: 'power3.out' });
      const ringX = gsap.quickTo(ring, 'x', { duration: 0.34, ease: 'power3.out' });
      const ringY = gsap.quickTo(ring, 'y', { duration: 0.34, ease: 'power3.out' });
      const trailX = gsap.quickTo(trail, 'x', { duration: 0.56, ease: 'power3.out' });
      const trailY = gsap.quickTo(trail, 'y', { duration: 0.56, ease: 'power3.out' });

      const resolveVariant = (target: EventTarget | null): CursorVariant => {
        if (!(target instanceof Element)) return 'default';
        if (target.closest('[data-cursor="top"]')) {
          return 'top';
        }
        if (target.closest('a, button, [role="button"], input, textarea, select')) {
          return 'interactive';
        }
        if (target.closest('[data-cursor="project"]')) {
          return 'project';
        }
        return 'default';
      };

      const onMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;

        if (!visibleRef.current) {
          gsap.set([dot, ring, trail], { x: clientX, y: clientY });
          visibleRef.current = true;
          setVisible(true);
        } else {
          dotX(clientX);
          dotY(clientY);
          ringX(clientX);
          ringY(clientY);
          trailX(clientX);
          trailY(clientY);
        }

        setVariant(resolveVariant(e.target));
      };

      const onMouseLeave = () => {
        visibleRef.current = false;
        setVisible(false);
      };

      const onMouseDown = () => setPressed(true);
      const onMouseUp = () => setPressed(false);

      window.addEventListener('mousemove', onMouseMove, { passive: true });
      document.addEventListener('mouseleave', onMouseLeave);
      window.addEventListener('mousedown', onMouseDown);
      window.addEventListener('mouseup', onMouseUp);

      return () => {
        window.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseleave', onMouseLeave);
        window.removeEventListener('mousedown', onMouseDown);
        window.removeEventListener('mouseup', onMouseUp);
      };
    });

    return () => mm.revert();
  }, [enabled]);

  if (!enabled) return null;

  const ringSizeClass =
    variant === 'project'
      ? 'w-14 h-14 border-[#24D2E6]/90 bg-[#19B5C8]/16 backdrop-blur-[1px]'
      : variant === 'interactive'
      ? 'w-9 h-9 border-[#24D2E6]/90 bg-[#19B5C8]/14'
      : variant === 'top'
      ? 'w-12 h-12 border-[#24D2E6] bg-[#19B5C8]/10'
      : 'w-6 h-6 border-[#24D2E6]/50 bg-transparent';

  return (
    <>
      {/* Secondary Soft Trailing Echo Ring */}
      <div
        ref={trailRef}
        data-custom-cursor="true"
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[60] will-change-transform"
      >
        <div
          className={`rounded-full border transition-[width,height,border-color,opacity] duration-300 ease-out ${
            variant === 'project'
              ? 'w-16 h-16 border-[#3B82F6]/55'
              : variant === 'interactive'
              ? 'w-11 h-11 border-[#2563EB]/30'
              : variant === 'top'
              ? 'w-14 h-14 border-[#3B82F6]/50'
              : 'w-8 h-8 border-[#19B5C8]/25'
          } ${visible ? 'opacity-70' : 'opacity-0'}`}
        />
      </div>

      {/* Primary Context-Responsive Circular Halo */}
      <div
        ref={ringRef}
        data-custom-cursor="true"
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[60] will-change-transform"
      >
        <div
          className={`rounded-full border flex items-center justify-center transition-[width,height,background-color,border-color,opacity,transform] duration-200 ease-out ${ringSizeClass} ${
            visible ? (pressed ? 'opacity-90 scale-75' : 'opacity-100 scale-100') : 'opacity-0 scale-50'
          }`}
        >
          {variant === 'project' && (
            <span className="text-[8px] font-mono font-bold tracking-widest text-[#F1F6FA] select-none">
              VIEW
            </span>
          )}
        </div>
      </div>

      {/* Crisp Core Dot */}
      <div
        ref={dotRef}
        data-custom-cursor="true"
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[60] will-change-transform"
      >
        <div
          className={`w-1.5 h-1.5 rounded-full bg-[#24D2E6] transition-[opacity,transform] duration-150 ${
            visible
              ? variant === 'project'
                ? 'opacity-0 scale-50'
                : pressed
                ? 'opacity-100 scale-125'
                : 'opacity-90 scale-100'
              : 'opacity-0'
          }`}
        />
      </div>
    </>
  );
}
