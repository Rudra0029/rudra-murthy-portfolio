'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ProjectShowcaseVisualProps {
  projectId: string;
  coverImage: string;
  title: string;
  ctaBg: string;
  onOpen: () => void;
}

/**
 * Signature interactive visual showcase per project using genuine assets only.
 * Separates ScrollTrigger depth parallax from pointer-driven 3D tilt layers so
 * scroll scrub and hover motion compose smoothly without transform conflicts.
 */
export default function ProjectShowcaseVisual({
  projectId,
  coverImage,
  title,
  ctaBg,
  onOpen,
}: ProjectShowcaseVisualProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const backLayerRef = useRef<HTMLDivElement>(null);
  const backHoverRef = useRef<HTMLDivElement>(null);
  const mainFrameRef = useRef<HTMLDivElement>(null);
  const mainImgRef = useRef<HTMLImageElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // 1. Signature Reveal Mask, Scale & Scroll Depth per Project
        if (projectId === 'docufindr') {
          gsap.from(mainFrameRef.current, {
            clipPath: 'inset(0% 100% 0% 0%)',
            duration: 1.05,
            ease: 'expo.out',
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: stage,
              start: 'top 84%',
              once: true,
            },
          });
          gsap.from(mainImgRef.current, {
            scale: 1.07,
            x: -18,
            duration: 1.1,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: stage,
              start: 'top 84%',
              once: true,
            },
          });

          if (backLayerRef.current) {
            gsap.fromTo(
              backLayerRef.current,
              { x: -16, y: 10 },
              {
                x: 16,
                y: -10,
                ease: 'none',
                scrollTrigger: {
                  trigger: stage,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.9,
                },
              }
            );
          }

          gsap.fromTo(
            mainFrameRef.current,
            { y: 10 },
            {
              y: -10,
              ease: 'none',
              scrollTrigger: {
                trigger: stage,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.9,
              },
            }
          );
        } else if (projectId === 'trippo') {
          gsap.from(mainFrameRef.current, {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 1.0,
            ease: 'expo.out',
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: stage,
              start: 'top 84%',
              once: true,
            },
          });
          gsap.from(mainImgRef.current, {
            scale: 1.06,
            duration: 1.05,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: stage,
              start: 'top 84%',
              once: true,
            },
          });

          if (backLayerRef.current) {
            gsap.fromTo(
              backLayerRef.current,
              { y: 20, scale: 0.96 },
              {
                y: -20,
                scale: 1.03,
                ease: 'none',
                scrollTrigger: {
                  trigger: stage,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.85,
                },
              }
            );
          }

          gsap.fromTo(
            mainFrameRef.current,
            { y: -10 },
            {
              y: 10,
              ease: 'none',
              scrollTrigger: {
                trigger: stage,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.85,
              },
            }
          );
        } else {
          // Healytics: Smooth vertical masking + recessed layered dashboard depth
          gsap.from(mainFrameRef.current, {
            clipPath: 'inset(100% 0% 0% 0%)',
            duration: 1.05,
            ease: 'expo.out',
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: stage,
              start: 'top 84%',
              once: true,
            },
          });
          gsap.from(mainImgRef.current, {
            scale: 1.07,
            duration: 1.1,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: stage,
              start: 'top 84%',
              once: true,
            },
          });

          if (backLayerRef.current) {
            gsap.fromTo(
              backLayerRef.current,
              { y: 18 },
              {
                y: -18,
                ease: 'none',
                scrollTrigger: {
                  trigger: stage,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.9,
                },
              }
            );
          }

          gsap.fromTo(
            mainFrameRef.current,
            { y: -8 },
            {
              y: 8,
              ease: 'none',
              scrollTrigger: {
                trigger: stage,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.9,
              },
            }
          );
        }
      }, stageRef);

      return () => ctx.revert();
    });

    // 2. Pointer 3D Perspective & Counter-Depth on Hover (Fine Pointer + Motion Allowed)
    let cleanupHover: (() => void) | undefined;
    mm.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
      const frame = mainFrameRef.current;
      const backHover = backHoverRef.current;
      if (!frame) return;

      gsap.set(frame, { transformPerspective: 1100 });
      const quickRotY = gsap.quickTo(frame, 'rotateY', { duration: 0.4, ease: 'power3.out' });
      const quickRotX = gsap.quickTo(frame, 'rotateX', { duration: 0.4, ease: 'power3.out' });
      const quickBackX = backHover
        ? gsap.quickTo(backHover, 'x', { duration: 0.5, ease: 'power3.out' })
        : null;
      const quickBackY = backHover
        ? gsap.quickTo(backHover, 'y', { duration: 0.5, ease: 'power3.out' })
        : null;

      const handleMove = (e: MouseEvent) => {
        const rect = stage.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const normX = (e.clientX - rect.left) / rect.width - 0.5;
        const normY = (e.clientY - rect.top) / rect.height - 0.5;

        quickRotY(normX * 5.2);
        quickRotX(-normY * 4.5);
        quickBackX?.(-normX * 14);
        quickBackY?.(-normY * 10);
      };

      const handleLeave = () => {
        gsap.to(frame, {
          rotateY: 0,
          rotateX: 0,
          duration: 0.65,
          ease: 'expo.out',
          overwrite: 'auto',
        });
        if (backHover) {
          gsap.to(backHover, {
            x: 0,
            y: 0,
            duration: 0.65,
            ease: 'expo.out',
            overwrite: 'auto',
          });
        }
      };

      stage.addEventListener('mousemove', handleMove);
      stage.addEventListener('mouseleave', handleLeave);

      cleanupHover = () => {
        stage.removeEventListener('mousemove', handleMove);
        stage.removeEventListener('mouseleave', handleLeave);
        gsap.set(frame, { clearProps: 'rotateX,rotateY,transformPerspective' });
        if (backHover) gsap.set(backHover, { clearProps: 'transform' });
      };
    });

    return () => {
      cleanupHover?.();
      mm.revert();
    };
  }, [projectId]);

  return (
    <div
      ref={stageRef}
      onClick={onOpen}
      data-cursor="project"
      className="cursor-pointer group/preview relative w-full aspect-[16/10] sm:aspect-[16/10] lg:aspect-auto lg:h-[480px] rounded-2xl overflow-hidden bg-[rgba(7,13,23,0.72)] backdrop-blur-sm border border-[rgba(36,210,230,0.16)] flex items-center justify-center p-3 sm:p-5 lg:p-6 transition-all duration-300 hover:border-[rgba(36,210,230,0.38)] shadow-inner select-none"
    >
      {/* DocuFindr recessed secondary genuine workflow screen layer */}
      {projectId === 'docufindr' && (
        <div
          ref={backLayerRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-8 z-0 opacity-[0.14] flex items-center justify-center will-change-transform"
        >
          <div ref={backHoverRef} className="w-full h-full flex items-center justify-center will-change-transform">
            <img
              src="/images/projects/docufindr/docufindr_final_screens.webp"
              alt=""
              className="w-[88%] h-[88%] object-contain rounded-xl blur-[1px]"
              loading="lazy"
            />
          </div>
        </div>
      )}

      {/* Trippo recessed wireframe architecture & subtle atmospheric halo */}
      {projectId === 'trippo' && (
        <div
          ref={backLayerRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-6 z-0 flex items-center justify-center will-change-transform"
        >
          <div ref={backHoverRef} className="relative w-full h-full flex items-center justify-center will-change-transform">
            <div
              className="absolute inset-6 rounded-full opacity-20 blur-[70px]"
              style={{
                background: 'radial-gradient(circle, rgba(36, 210, 230, 0.34) 0%, rgba(37, 99, 235, 0.22) 48%, transparent 72%)',
              }}
            />
            <img
              src="/images/projects/trippo/trippo_wireframes.webp"
              alt=""
              className="w-[86%] h-[86%] object-contain rounded-xl opacity-[0.09] blur-[1px]"
              loading="lazy"
            />
          </div>
        </div>
      )}

      {/* Healytics recessed genuine monitor blueprint depth layer */}
      {projectId === 'healytics' && (
        <div
          ref={backLayerRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 z-0 opacity-[0.14] flex items-center justify-center will-change-transform"
        >
          <div ref={backHoverRef} className="w-full h-full flex items-center justify-center will-change-transform">
            <img
              src="/images/projects/healytics/healytics_monitor_mockup.webp"
              alt=""
              className="w-[95%] h-[95%] object-contain rounded-xl blur-[0.5px]"
              loading="lazy"
            />
          </div>
        </div>
      )}

      {/* Primary Unobstructed Project Showcase Image */}
      <div
        ref={mainFrameRef}
        className="relative z-10 w-full h-full flex items-center justify-center will-change-transform"
      >
        <img
          ref={mainImgRef}
          src={coverImage}
          alt={`${title} Preview`}
          className="w-full h-full object-contain rounded-xl drop-shadow-2xl transition-transform duration-500 ease-out group-hover/preview:scale-[1.03]"
          loading="lazy"
        />
      </div>

      {/* Subtle Bottom-Right Hover Affordance Pill */}
      <div
        ref={badgeRef}
        className="absolute bottom-4 right-4 z-30 opacity-0 translate-y-1 group-hover/preview:opacity-100 group-hover/preview:translate-y-0 transition-all duration-300 pointer-events-none"
      >
        <span
          className="px-4 py-2 rounded-full font-bold text-xs shadow-xl flex items-center space-x-1.5 text-white"
          style={{ backgroundColor: ctaBg }}
        >
          <span>Open Case Study</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </div>
  );
}
