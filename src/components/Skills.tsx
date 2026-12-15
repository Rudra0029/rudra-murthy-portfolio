'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RotateCw } from 'lucide-react';
import { useSectionReveal } from '../lib/motion';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface CapabilityPillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  restingAngle: number;
  isCenterSag: boolean;
  tetherHeightClass: string;
  tools: string[];
  workflow: [string, string];
  stampCode: string;
}

const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    id: 'ux-strategy',
    number: '01',
    title: 'Product & UX Strategy',
    subtitle: 'User Research, Information Architecture, Wireframing, User Flows & Heuristic Audits.',
    restingAngle: -2.6,
    isCenterSag: false,
    tetherHeightClass: 'h-[44px] md:h-[52px]',
    tools: ['User Research', 'Information Architecture', 'Wireframing', 'User Flows', 'Heuristic Audits'],
    workflow: [
      'Synthesize stakeholder interviews, competitor benchmarks, and user friction into clear 8-stage IA blueprints.',
      'Validate task continuity with low-to-mid fidelity flows before committing to visual polish.',
    ],
    stampCode: 'RM-UX-01',
  },
  {
    id: 'ui-systems',
    number: '02',
    title: 'UI Systems & Visual Craft',
    subtitle: 'Design Systems, Figma Component Libraries, Typography, Responsive Grid Architecture & Dark-Mode UI.',
    restingAngle: 0.8,
    isCenterSag: true,
    tetherHeightClass: 'h-[44px] md:h-[40px]',
    tools: ['Figma Variables', 'Design Tokens', 'Auto-Layout', 'Typography Systems', 'WCAG Contrast'],
    workflow: [
      'Architect scalable Figma component libraries with semantic variables, responsive grid tokens, and state matrices.',
      'Craft high-contrast dark-mode interfaces where typographic scale and luminance hierarchy reduce cognitive load.',
    ],
    stampCode: 'RM-UI-02',
  },
  {
    id: 'prototyping-motion',
    number: '03',
    title: 'Interactive Prototyping & Motion',
    subtitle: 'Micro-Interactions, GSAP Choreography, Interactive Figma Prototypes & Spatial Transitions.',
    restingAngle: 2.8,
    isCenterSag: false,
    tetherHeightClass: 'h-[44px] md:h-[52px]',
    tools: ['GSAP & ScrollTrigger', 'Figma Prototyping', 'Spatial Choreography', 'Micro-Interactions'],
    workflow: [
      'Prototype real-time feedback loops and tactile transitions that communicate state changes without visual clutter.',
      'Choreograph GPU-composited scroll reveals and pointer depth with strict reduced-motion fallbacks.',
    ],
    stampCode: 'RM-MX-03',
  },
];

function PillarCenterpiece({ number }: { number: string }) {
  if (number === '01') {
    return (
      <svg viewBox="0 0 120 88" className="w-28 h-20" aria-hidden="true">
        <defs>
          <linearGradient id="capGrad01" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#24D2E6" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="44" r="30" fill="none" stroke="rgba(36,210,230,0.22)" strokeWidth="1" strokeDasharray="3 3" />
        <path d="M26 56 L50 30 L74 48 L96 24" fill="none" stroke="url(#capGrad01)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="26" cy="56" r="4.5" fill="#0F1929" stroke="#24D2E6" strokeWidth="2" />
        <circle cx="50" cy="30" r="5" fill="#2563EB" stroke="#F1F6FA" strokeWidth="1.5" />
        <circle cx="74" cy="48" r="4.5" fill="#0F1929" stroke="#3B82F6" strokeWidth="2" />
        <circle cx="96" cy="24" r="5.5" fill="#24D2E6" />
      </svg>
    );
  }
  if (number === '02') {
    return (
      <svg viewBox="0 0 120 88" className="w-28 h-20" aria-hidden="true">
        <defs>
          <linearGradient id="capGrad02" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#24D2E6" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <rect x="22" y="18" width="44" height="32" rx="6" fill="rgba(37,99,235,0.2)" stroke="#3B82F6" strokeWidth="1.4" />
        <rect x="40" y="29" width="46" height="32" rx="6" fill="rgba(15,25,41,0.88)" stroke="url(#capGrad02)" strokeWidth="1.8" />
        <rect x="54" y="40" width="44" height="28" rx="6" fill="rgba(25,181,200,0.16)" stroke="#24D2E6" strokeWidth="1.6" />
        <circle cx="65" cy="54" r="3" fill="#24D2E6" />
        <line x1="73" y1="54" x2="88" y2="54" stroke="#F1F6FA" strokeOpacity="0.7" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 88" className="w-28 h-20" aria-hidden="true">
      <defs>
        <linearGradient id="capGrad03" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="50%" stopColor="#24D2E6" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="44" rx="38" ry="15" transform="rotate(-18 60 44)" fill="none" stroke="rgba(36,210,230,0.28)" strokeWidth="1.2" />
      <path d="M18 52 C34 18, 52 70, 68 34 C78 14, 92 48, 102 32" fill="none" stroke="url(#capGrad03)" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="43" cy="44" r="4" fill="#2563EB" stroke="#F1F6FA" strokeWidth="1.4" />
      <circle cx="68" cy="34" r="4.5" fill="#24D2E6" />
    </svg>
  );
}

function TechStampBarcode() {
  return (
    <svg viewBox="0 0 72 20" className="w-16 h-4 opacity-75" aria-hidden="true">
      <g fill="#24D2E6">
        <rect x="0" y="2" width="2" height="16" />
        <rect x="4" y="2" width="1" height="16" opacity="0.6" />
        <rect x="7" y="2" width="3" height="16" />
        <rect x="12" y="2" width="1.5" height="16" opacity="0.7" />
        <rect x="16" y="2" width="2" height="16" />
        <rect x="20" y="2" width="4" height="16" fill="#3B82F6" />
        <rect x="26" y="2" width="1.5" height="16" />
        <rect x="30" y="2" width="2.5" height="16" opacity="0.8" />
        <rect x="35" y="2" width="1" height="16" />
        <rect x="38" y="2" width="3" height="16" fill="#3B82F6" />
        <rect x="43" y="2" width="2" height="16" />
        <rect x="47" y="2" width="1.5" height="16" opacity="0.6" />
        <rect x="51" y="2" width="3" height="16" />
        <rect x="56" y="2" width="1" height="16" />
        <rect x="59" y="2" width="2.5" height="16" fill="#3B82F6" />
        <rect x="64" y="2" width="1.5" height="16" />
        <rect x="68" y="2" width="3" height="16" />
      </g>
    </svg>
  );
}

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const cardSlotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pendulumRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tiltRefs = useRef<(HTMLDivElement | null)[]>([]);
  const flipRefs = useRef<(HTMLDivElement | null)[]>([]);
  const shimmerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const backShimmerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const idleSwayTweensRef = useRef<(gsap.core.Tween | null)[]>([]);
  const hoveredIdxRef = useRef<number | null>(null);
  const activeMobileRef = useRef<number>(0);

  const [flippedIndex, setFlippedIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeMobileIdx, setActiveMobileIdx] = useState<number>(0);

  useSectionReveal(sectionRef);

  // Entry pendulum swing, idle ambient sway, and fine-pointer hover-to-flip + 3D tilt + front/back shimmer
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        CAPABILITY_PILLARS.forEach((pillar, idx) => {
          const pend = pendulumRefs.current[idx];
          if (!pend) return;

          gsap.set(pend, {
            transformOrigin: '50% 0%',
            rotation: pillar.restingAngle + (idx % 2 === 0 ? -9 : 9),
            opacity: 0,
          });

          gsap.to(pend, {
            opacity: 1,
            rotation: pillar.restingAngle,
            duration: 1.15,
            delay: idx * 0.1,
            ease: 'elastic.out(1, 0.55)',
            clearProps: 'opacity',
            scrollTrigger: {
              trigger: stage,
              start: 'top 82%',
              once: true,
            },
            onComplete: () => {
              const sway = gsap.to(pend, {
                rotation: pillar.restingAngle + (idx % 2 === 0 ? 1.25 : -1.25),
                duration: 3.1 + idx * 0.45,
                ease: 'sine.inOut',
                repeat: -1,
                yoyo: true,
              });
              idleSwayTweensRef.current[idx] = sway;
            },
          });
        });
      }, stageRef);

      return () => {
        idleSwayTweensRef.current.forEach((t) => t?.kill());
        idleSwayTweensRef.current = [];
        ctx.revert();
      };
    });

    // Fine pointer hover interactions attached strictly to stationary outer column wrapper (cardSlotRefs)
    let cleanupPointers: (() => void) | undefined;
    mm.add('(hover: hover) and (pointer: fine)', () => {
      const listeners: (() => void)[] = [];
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      CAPABILITY_PILLARS.forEach((pillar, idx) => {
        const hoverWrapper = cardSlotRefs.current[idx];
        const cardContainer = tiltRefs.current[idx];
        const shimmer = shimmerRefs.current[idx];
        const backShimmer = backShimmerRefs.current[idx];
        if (!hoverWrapper || !cardContainer) return;

        if (!reducedMotion) {
          gsap.set(cardContainer, { transformPerspective: 1100 });
        }
        const quickRotY = !reducedMotion
          ? gsap.quickTo(cardContainer, 'rotateY', { duration: 0.35, ease: 'power3.out' })
          : null;
        const quickRotX = !reducedMotion
          ? gsap.quickTo(cardContainer, 'rotateX', { duration: 0.35, ease: 'power3.out' })
          : null;
        const quickShimX = shimmer && !reducedMotion
          ? gsap.quickTo(shimmer, 'xPercent', { duration: 0.32, ease: 'power2.out' })
          : null;
        const quickShimY = shimmer && !reducedMotion
          ? gsap.quickTo(shimmer, 'yPercent', { duration: 0.32, ease: 'power2.out' })
          : null;
        const quickBackShimX = backShimmer && !reducedMotion
          ? gsap.quickTo(backShimmer, 'xPercent', { duration: 0.32, ease: 'power2.out' })
          : null;
        const quickBackShimY = backShimmer && !reducedMotion
          ? gsap.quickTo(backShimmer, 'yPercent', { duration: 0.32, ease: 'power2.out' })
          : null;

        const onEnter = () => {
          hoveredIdxRef.current = idx;
          setHoveredIndex(idx);

          if (!reducedMotion) {
            idleSwayTweensRef.current[idx]?.pause();

            const pend = pendulumRefs.current[idx];
            if (pend) {
              gsap.to(pend, {
                rotation: pillar.restingAngle * 0.25,
                duration: 0.45,
                ease: 'power3.out',
                overwrite: 'auto',
              });
            }

            // Subtle tensioned-wire sympathetic nudge on immediate neighbors
            [-1, 1].forEach((offset) => {
              const nIdx = idx + offset;
              const neighbor = pendulumRefs.current[nIdx];
              if (neighbor && CAPABILITY_PILLARS[nIdx]) {
                idleSwayTweensRef.current[nIdx]?.pause();
                gsap.to(neighbor, {
                  rotation: CAPABILITY_PILLARS[nIdx].restingAngle + offset * 1.4,
                  duration: 0.5,
                  ease: 'power2.out',
                  overwrite: 'auto',
                });
              }
            });

            if (shimmer) {
              gsap.to(shimmer, { opacity: 1, duration: 0.25, ease: 'power2.out' });
            }
            if (backShimmer) {
              gsap.to(backShimmer, { opacity: 1, duration: 0.25, ease: 'power2.out' });
            }
          }
        };

        const onMove = (e: MouseEvent) => {
          if (reducedMotion) return;
          const rect = hoverWrapper.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;

          quickRotY?.(nx * 10);
          quickRotX?.(-ny * 8);
          quickShimX?.(nx * 55);
          quickShimY?.(ny * 55);
          quickBackShimX?.(-nx * 55);
          quickBackShimY?.(ny * 55);
        };

        const onLeave = () => {
          hoveredIdxRef.current = null;
          setHoveredIndex((prev) => (prev === idx ? null : prev));

          if (!reducedMotion) {
            gsap.to(cardContainer, {
              rotateX: 0,
              rotateY: 0,
              duration: 0.65,
              ease: 'expo.out',
              overwrite: 'auto',
            });

            if (shimmer) {
              gsap.to(shimmer, { opacity: 0, duration: 0.4, ease: 'power2.out' });
            }
            if (backShimmer) {
              gsap.to(backShimmer, { opacity: 0, duration: 0.4, ease: 'power2.out' });
            }

            const pend = pendulumRefs.current[idx];
            if (pend) {
              gsap.to(pend, {
                rotation: pillar.restingAngle,
                duration: 0.7,
                ease: 'elastic.out(1, 0.5)',
                overwrite: 'auto',
                onComplete: () => {
                  if (hoveredIdxRef.current !== idx) {
                    idleSwayTweensRef.current[idx]?.resume();
                  }
                },
              });
            }

            [-1, 1].forEach((offset) => {
              const nIdx = idx + offset;
              const neighbor = pendulumRefs.current[nIdx];
              if (neighbor && CAPABILITY_PILLARS[nIdx]) {
                gsap.to(neighbor, {
                  rotation: CAPABILITY_PILLARS[nIdx].restingAngle,
                  duration: 0.75,
                  ease: 'elastic.out(1, 0.5)',
                  overwrite: 'auto',
                  onComplete: () => {
                    if (hoveredIdxRef.current !== nIdx) {
                      idleSwayTweensRef.current[nIdx]?.resume();
                    }
                  },
                });
              }
            });
          }
        };

        hoverWrapper.addEventListener('mouseenter', onEnter);
        hoverWrapper.addEventListener('mousemove', onMove);
        hoverWrapper.addEventListener('mouseleave', onLeave);

        listeners.push(() => {
          hoverWrapper.removeEventListener('mouseenter', onEnter);
          hoverWrapper.removeEventListener('mousemove', onMove);
          hoverWrapper.removeEventListener('mouseleave', onLeave);
          gsap.set(cardContainer, { clearProps: 'rotateX,rotateY,transformPerspective' });
        });
      });

      cleanupPointers = () => listeners.forEach((fn) => fn());
    });

    return () => {
      cleanupPointers?.();
      mm.revert();
    };
  }, []);

  // 3D Flip Animation (Hover-to-Flip on Desktop, Tap-to-Flip on Touch, reduced-motion safe)
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      CAPABILITY_PILLARS.forEach((_, idx) => {
        const flipper = flipRefs.current[idx];
        if (!flipper) return;
        const isActive = hoveredIndex === idx || flippedIndex === idx;
        gsap.to(flipper, {
          rotateY: isActive ? 180 : 0,
          duration: isActive ? 0.65 : 0.55,
          ease: isActive ? 'back.out(1.25)' : 'power3.out',
          overwrite: 'auto',
        });
      });
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      CAPABILITY_PILLARS.forEach((_, idx) => {
        const flipper = flipRefs.current[idx];
        if (!flipper) return;
        const isActive = hoveredIndex === idx || flippedIndex === idx;
        gsap.set(flipper, {
          rotateY: isActive ? 180 : 0,
        });
      });
    });

    return () => mm.revert();
  }, [hoveredIndex, flippedIndex]);

  // Mobile horizontal rail scroll-velocity pendulum sway, auto-reset flipped cards on swipe, & 01-03 pill tracking
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    let lastScrollLeft = rail.scrollLeft;
    let settleTimer: number | null = null;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const handleRailScroll = () => {
      const currentLeft = rail.scrollLeft;
      const delta = currentLeft - lastScrollLeft;
      lastScrollLeft = currentLeft;

      // Determine nearest centered card index for 01-03 progress pills
      const railCenter = currentLeft + rail.clientWidth / 2;
      let nearest = 0;
      let minDist = Infinity;
      cardSlotRefs.current.forEach((slot, i) => {
        if (!slot) return;
        const slotCenter = slot.offsetLeft + slot.offsetWidth / 2;
        const d = Math.abs(slotCenter - railCenter);
        if (d < minDist) {
          minDist = d;
          nearest = i;
        }
      });

      if (nearest !== activeMobileRef.current) {
        activeMobileRef.current = nearest;
        setActiveMobileIdx(nearest);
        if (window.innerWidth < 768) {
          setFlippedIndex(null);
        }
      }

      if (reduced || window.innerWidth >= 768) return;

      const swayAngle = Math.max(-6, Math.min(6, -delta * 0.28));
      CAPABILITY_PILLARS.forEach((pillar, idx) => {
        const pend = pendulumRefs.current[idx];
        if (!pend) return;
        idleSwayTweensRef.current[idx]?.pause();
        gsap.to(pend, {
          rotation: pillar.restingAngle + swayAngle,
          duration: 0.22,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      });

      if (settleTimer) window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => {
        CAPABILITY_PILLARS.forEach((pillar, idx) => {
          const pend = pendulumRefs.current[idx];
          if (!pend) return;
          gsap.to(pend, {
            rotation: pillar.restingAngle,
            duration: 0.75,
            ease: 'elastic.out(1, 0.5)',
            overwrite: 'auto',
            onComplete: () => {
              idleSwayTweensRef.current[idx]?.resume();
            },
          });
        });
      }, 130);
    };

    rail.addEventListener('scroll', handleRailScroll, { passive: true });
    return () => {
      rail.removeEventListener('scroll', handleRailScroll);
      if (settleTimer) window.clearTimeout(settleTimer);
    };
  }, []);

  const toggleTapFlip = (idx: number) => {
    if (typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }
    setFlippedIndex((prev) => (prev === idx ? null : idx));
  };

  const toggleKeyboardFlip = (idx: number) => {
    setFlippedIndex((prev) => (prev === idx ? null : idx));
  };

  const scrollToMobileCard = (idx: number) => {
    const slot = cardSlotRefs.current[idx];
    const rail = railRef.current;
    if (!slot || !rail) return;
    const targetLeft = slot.offsetLeft - (rail.clientWidth - slot.offsetWidth) / 2;
    rail.scrollTo({
      left: targetLeft,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
    activeMobileRef.current = idx;
    setActiveMobileIdx(idx);
    if (window.innerWidth < 768) {
      setFlippedIndex(null);
    }
  };

  return (
    <section id="skills" ref={sectionRef} className="py-16 sm:py-24 lg:py-28 border-t border-[rgba(36,210,230,0.16)] relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12 sm:space-y-16">
        {/* Existing Section Header (Intact) */}
        <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8">
          <div className="space-y-3">
            <div data-reveal="eyebrow" className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-[#24D2E6]" />
              <span className="text-xs font-mono uppercase tracking-widest text-[#24D2E6]">
                SKILLS &amp; EXPERTISE // VERIFIED CAPABILITIES
              </span>
            </div>
            <div className="overflow-hidden">
              <h2
                data-reveal="mask"
                className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F1F6FA]"
              >
                Capabilities Without Gimmicks
              </h2>
            </div>
          </div>

          <p data-reveal="item" className="text-sm sm:text-base text-[#8EA4B8] max-w-md leading-relaxed">
            No arbitrary percentage bars or fake metrics. Just a transparent breakdown of the methodologies, tools, and workflows I use to build real products.
          </p>
          <span data-reveal="divider" aria-hidden="true" className="absolute bottom-0 left-0 right-0 h-px bg-[rgba(36,210,230,0.16)]" />
        </div>

        {/* Interactive 3D Hanging Lanyard Card Stage */}
        <div ref={stageRef} className="relative pt-2 md:pt-0">
          {/* Exact 3-Dot Overhead Catenary Wire (viewBox="0 0 1200 120", Desktop & Tablet) */}
          <svg
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute top-0 left-0 right-0 mx-auto max-w-5xl w-full h-[120px] z-20 overflow-visible"
          >
            <defs>
              <linearGradient id="suspensionWireGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(37, 99, 235, 0.25)" />
                <stop offset="25%" stopColor="rgba(36, 210, 230, 0.48)" />
                <stop offset="50%" stopColor="rgba(59, 130, 246, 0.42)" />
                <stop offset="75%" stopColor="rgba(36, 210, 230, 0.48)" />
                <stop offset="100%" stopColor="rgba(37, 99, 235, 0.25)" />
              </linearGradient>
            </defs>

            <path
              d="M 0,20 Q 600,90 1200,20"
              fill="none"
              stroke="rgba(36, 210, 230, 0.14)"
              strokeWidth="6"
              className="blur-[2px]"
            />
            <path
              d="M 0,20 Q 600,90 1200,20"
              fill="none"
              stroke="url(#suspensionWireGrad)"
              strokeWidth="1.75"
            />

            {[
              { cx: 200, cy: 39.44 },
              { cx: 600, cy: 55.0 },
              { cx: 1000, cy: 39.44 },
            ].map((node, i) => (
              <g key={i}>
                <circle cx={node.cx} cy={node.cy} r="7" fill="rgba(36, 210, 230, 0.2)" />
                <circle cx={node.cx} cy={node.cy} r="4.2" fill="#0F1929" stroke="#24D2E6" strokeWidth="1.75" />
                <circle cx={node.cx} cy={node.cy} r="1.5" fill="#F1F6FA" />
              </g>
            ))}
          </svg>

          {/* 3 Hanging Lanyard Cards: Gapless 1/3 tracks so column centers lock onto 16.667%, 50%, 83.333% */}
          <div
            ref={railRef}
            className="flex overflow-x-auto snap-x snap-mandatory px-[11vw] gap-5 pb-6 pt-3 md:pt-0 -mx-5 md:mx-auto md:max-w-5xl md:px-0 md:overflow-visible md:grid md:grid-cols-3 md:gap-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {CAPABILITY_PILLARS.map((pillar, idx) => {
              const isFlipped = hoveredIndex === idx || flippedIndex === idx;

              return (
                <div
                  key={pillar.id}
                  ref={(el) => {
                    cardSlotRefs.current[idx] = el;
                  }}
                  className={`relative w-[78vw] max-w-[310px] shrink-0 snap-center md:w-auto md:max-w-none md:px-2.5 lg:px-5 flex flex-col items-center ${
                    pillar.isCenterSag ? 'md:pt-[55px]' : 'md:pt-[39.44px]'
                  }`}
                >
                  {/* Rigid Pendulum Pivot Wrapper (swings around 50% 0% = exact center of top wire dot) */}
                  <div
                    ref={(el) => {
                      pendulumRefs.current[idx] = el;
                    }}
                    style={{ transformOrigin: '50% 0%' }}
                    className="relative w-full flex flex-col items-center will-change-transform"
                  >
                    {/* Mobile-only top anchor dot centered directly on (50%, 0%) */}
                    <div
                      aria-hidden="true"
                      className="md:hidden pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#0F1929] border border-[#24D2E6] shadow-[0_0_8px_rgba(36,210,230,0.45)] z-30"
                    />

                    {/* Vertical Lanyard Tether & Metallic Clip Hardware (starts flush at y=0 inside wire dot) */}
                    <div className="relative flex flex-col items-center pointer-events-none select-none z-20 -mb-2.5">
                      <div
                        className={`w-[2px] ${pillar.tetherHeightClass} bg-gradient-to-b from-[#24D2E6]/90 via-[#3B82F6]/70 to-[#24D2E6]/95`}
                      />
                      <div className="relative flex flex-col items-center -mt-px">
                        <div className="w-5 h-3 rounded-t-md bg-gradient-to-b from-[#24D2E6]/50 to-[#0F1929] border border-[rgba(36,210,230,0.48)] shadow-md" />
                        <div className="w-7 h-3 rounded-full bg-[#16243B] border border-[rgba(36,210,230,0.42)] flex items-center justify-center shadow-inner">
                          <div className="w-2.5 h-1 rounded-full bg-[#070D17] border border-[rgba(36,210,230,0.3)]" />
                        </div>
                      </div>
                    </div>

                    {/* 3D Tilt & Perspective Stage (pivots below the metallic clip so clip stays locked to tether) */}
                    <div
                      ref={(el) => {
                        tiltRefs.current[idx] = el;
                      }}
                      className="w-full will-change-transform"
                      style={{ perspective: '1100px', transformOrigin: '50% 0%' }}
                    >
                      {/* Hover-to-Flip (Desktop) / Tap-to-Flip (Touch) 3D Flipper Container */}
                      <div
                        ref={(el) => {
                          flipRefs.current[idx] = el;
                        }}
                        role="button"
                        tabIndex={0}
                        aria-pressed={isFlipped}
                        aria-label={`${pillar.title}. ${isFlipped ? 'Showing workflow details.' : 'Hover or activate to reveal tools and workflow.'}`}
                        onClick={() => toggleTapFlip(idx)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            toggleKeyboardFlip(idx);
                          }
                        }}
                        data-cursor="project"
                        style={{ transformStyle: 'preserve-3d' }}
                        className="relative w-full h-[410px] md:h-[470px] lg:h-[415px] cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24D2E6] rounded-2xl will-change-transform"
                      >
                        {/* ── FRONT FACE ── */}
                        <div
                          style={{
                            transform: 'rotateY(0deg)',
                            backfaceVisibility: 'hidden',
                            WebkitBackfaceVisibility: 'hidden',
                          }}
                          className="absolute inset-0 rounded-2xl bg-[rgba(15,25,41,0.85)] backdrop-blur-xl border border-[rgba(36,210,230,0.22)] hover:border-[rgba(36,210,230,0.48)] shadow-[0_22px_50px_rgba(3,7,18,0.65)] p-5 lg:p-6 pt-7 flex flex-col justify-between overflow-hidden transition-colors duration-300"
                        >
                          {/* Holographic Foil Specular Shimmer Layer */}
                          <div
                            ref={(el) => {
                              shimmerRefs.current[idx] = el;
                            }}
                            aria-hidden="true"
                            style={{
                              opacity: 0,
                              background:
                                'radial-gradient(280px circle at 50% 45%, rgba(36, 210, 230, 0.22), rgba(59, 130, 246, 0.14) 40%, rgba(241, 246, 250, 0.06) 62%, transparent 78%)',
                            }}
                            className="pointer-events-none absolute -inset-24 z-10 mix-blend-screen will-change-transform"
                          />

                          {/* Top ID Badge Slot & Micro-Label */}
                          <div className="relative z-20 space-y-3">
                            <div className="mx-auto w-12 h-1.5 rounded-full bg-[#070D17] border border-[rgba(36,210,230,0.22)]" />
                            <div className="flex items-center justify-between text-[10px] font-mono tracking-widest">
                              <span className="text-[#24D2E6] font-semibold">
                                CAPABILITY // {pillar.number}
                              </span>
                              <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] shadow-[0_0_8px_rgba(59,130,246,0.7)]" />
                            </div>
                          </div>

                          {/* Center Minimal Geometric Graphic */}
                          <div className="relative z-20 flex items-center justify-center py-3">
                            <div className="relative p-4 rounded-2xl bg-[#070D17]/55 border border-[rgba(36,210,230,0.14)] shadow-inner">
                              <PillarCenterpiece number={pillar.number} />
                            </div>
                          </div>

                          {/* Pillar Title, Subtitle & Bottom Flip Cue */}
                          <div className="relative z-20 space-y-4">
                            <div className="space-y-1.5">
                              <h3 className="text-lg font-extrabold text-[#F1F6FA] tracking-tight leading-snug">
                                {pillar.title}
                              </h3>
                              <p className="text-xs text-[#8EA4B8] leading-relaxed">
                                {pillar.subtitle}
                              </p>
                            </div>

                            <div className="pt-3 border-t border-[rgba(36,210,230,0.14)] flex items-center justify-between text-[10px] font-mono tracking-wider text-[#24D2E6]">
                              <span className="hidden md:inline">HOVER FOR WORKFLOW</span>
                              <span className="md:hidden">TAP FOR WORKFLOW</span>
                              <RotateCw className="w-3.5 h-3.5" />
                            </div>
                          </div>
                        </div>

                        {/* ── BACK FACE ── */}
                        <div
                          style={{
                            transform: 'rotateY(180deg)',
                            backfaceVisibility: 'hidden',
                            WebkitBackfaceVisibility: 'hidden',
                          }}
                          className="absolute inset-0 rounded-2xl bg-[rgba(15,25,41,0.94)] backdrop-blur-xl border border-[rgba(59,130,246,0.42)] shadow-[0_22px_50px_rgba(3,7,18,0.7)] p-5 md:p-4 lg:p-6 pt-6 lg:pt-7 flex flex-col justify-between overflow-hidden"
                        >
                          {/* Back-Face Holographic Foil Specular Shimmer Layer */}
                          <div
                            ref={(el) => {
                              backShimmerRefs.current[idx] = el;
                            }}
                            aria-hidden="true"
                            style={{
                              opacity: 0,
                              background:
                                'radial-gradient(280px circle at 50% 45%, rgba(36, 210, 230, 0.2), rgba(59, 130, 246, 0.14) 42%, rgba(241, 246, 250, 0.05) 64%, transparent 78%)',
                            }}
                            className="pointer-events-none absolute -inset-24 z-10 mix-blend-screen will-change-transform"
                          />

                          {/* Subtle top corner glow */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-[#2563EB]/18 blur-2xl"
                          />

                          {/* Back Header */}
                          <div className="relative z-20 space-y-2.5 lg:space-y-3">
                            <div className="mx-auto w-12 h-1.5 rounded-full bg-[#070D17] border border-[rgba(36,210,230,0.22)]" />
                            <div className="flex items-center justify-between text-[10px] font-mono tracking-widest">
                              <span className="text-[#24D2E6] font-semibold">
                                WORKFLOW // {pillar.number}
                              </span>
                              <span className="text-[#8EA4B8] flex items-center space-x-1">
                                <span>FRONT</span>
                                <RotateCw className="w-3 h-3" />
                              </span>
                            </div>
                          </div>

                          {/* Tools & Methodologies + 2-Bullet Real-World Workflow */}
                          <div className="relative z-20 space-y-3 lg:space-y-4 my-auto py-1.5 lg:py-2">
                            <div className="space-y-1.5 lg:space-y-2">
                              <span className="text-[10px] font-mono uppercase tracking-wider text-[#8EA4B8] block">
                                Tools &amp; Methodologies
                              </span>
                              <div className="flex flex-wrap gap-1.5">
                                {pillar.tools.map((tool) => (
                                  <span
                                    key={tool}
                                    className="px-2 py-0.5 lg:py-1 rounded-md bg-[#16243B] border border-[rgba(36,210,230,0.22)] text-[#F1F6FA] text-[9.5px] lg:text-[10px] font-mono"
                                  >
                                    {tool}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="space-y-1.5 lg:space-y-2 pt-2 border-t border-[rgba(36,210,230,0.14)]">
                              <span className="text-[10px] font-mono uppercase tracking-wider text-[#24D2E6] block">
                                Execution Approach
                              </span>
                              <ul className="space-y-1.5 lg:space-y-2 text-[10.5px] lg:text-[11px] text-[#C9D7E4] leading-snug lg:leading-relaxed">
                                {pillar.workflow.map((step, sIdx) => (
                                  <li key={sIdx} className="flex items-start space-x-2">
                                    <span className="text-[#3B82F6] mt-0.5 font-bold">✦</span>
                                    <span>{step}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          {/* Bottom Technical Stamp & Barcode */}
                          <div className="relative z-20 pt-2.5 lg:pt-3 border-t border-[rgba(36,210,230,0.14)] flex items-center justify-between">
                            <span className="text-[9px] font-mono tracking-widest text-[#8EA4B8]">
                              {pillar.stampCode}
                            </span>
                            <TechStampBarcode />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {/* Mobile 01–03 Rail Progress Pills */}
          <div className="flex md:hidden items-center justify-center gap-2 pt-2">
            {CAPABILITY_PILLARS.map((pillar, idx) => {
              const isActive = activeMobileIdx === idx;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => scrollToMobileCard(idx)}
                  aria-label={`Focus capability ${pillar.number}: ${pillar.title}`}
                  className={`min-h-[44px] min-w-[44px] px-3 rounded-full font-mono text-[11px] font-bold flex items-center justify-center transition-all ${
                    isActive
                      ? 'bg-[#2563EB] text-[#F1F6FA] border border-[#24D2E6]/60 shadow-sm shadow-[#2563EB]/30'
                      : 'bg-[#0F1929]/80 text-[#8EA4B8] border border-[rgba(36,210,230,0.16)]'
                  }`}
                >
                  {pillar.number}
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer Micro-Bar */}
        <div className="pt-4 border-t border-[rgba(36,210,230,0.14)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[10px] font-mono tracking-[0.18em] text-[#8EA4B8]">
          <span>METHODOLOGIES, TOOLS &amp; WORKFLOWS</span>
          <span className="text-[#24D2E6]">
            <span className="hidden md:inline">HOVER TO FLIP &amp; SHIMMER</span>
            <span className="md:hidden">SWIPE RAIL · TAP TO FLIP</span>
          </span>
        </div>
      </div>
    </section>
  );
}
