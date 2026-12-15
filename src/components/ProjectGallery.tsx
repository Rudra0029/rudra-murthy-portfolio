'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Project, PROJECTS } from '../data/projects';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import ProjectShowcaseVisual from './ProjectShowcaseVisual';
import { useMagnetic, useSectionReveal } from '../lib/motion';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ProjectGalleryProps {
  onSelectProject: (projectId: string) => void;
}

interface ProjectCardProps {
  project: Project;
  onSelectProject: (projectId: string) => void;
}

function ProjectCard({ project, onSelectProject }: ProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useMagnetic(ctaRef, 4);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const revealEls = card.querySelectorAll('.project-stagger');

        gsap.from(card, {
          y: 38,
          opacity: 0,
          duration: 0.85,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
            once: true,
          },
        });

        gsap.from(revealEls, {
          y: 20,
          opacity: 0,
          duration: 0.65,
          stagger: 0.065,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 82%',
            once: true,
          },
        });
      }, cardRef);

      return () => ctx.revert();
    });

    let cleanupPointer: (() => void) | undefined;
    mm.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
      gsap.set(card, { transformPerspective: 1400 });
      const quickRotY = gsap.quickTo(card, 'rotateY', { duration: 0.45, ease: 'power3.out' });
      const quickRotX = gsap.quickTo(card, 'rotateX', { duration: 0.45, ease: 'power3.out' });

      const handleMove = (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;

        if (spotlightRef.current) {
          spotlightRef.current.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
          spotlightRef.current.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
        }

        quickRotY(relX * 2.2);
        quickRotX(-relY * 1.8);
      };

      const handleLeave = () => {
        gsap.to(card, {
          rotateY: 0,
          rotateX: 0,
          duration: 0.65,
          ease: 'expo.out',
          overwrite: 'auto',
        });
      };

      card.addEventListener('mousemove', handleMove);
      card.addEventListener('mouseleave', handleLeave);

      cleanupPointer = () => {
        card.removeEventListener('mousemove', handleMove);
        card.removeEventListener('mouseleave', handleLeave);
        gsap.set(card, { clearProps: 'rotateX,rotateY,transformPerspective' });
      };
    });

    return () => {
      cleanupPointer?.();
      mm.revert();
    };
  }, []);

  return (
    <article
      ref={cardRef}
      data-cursor="project"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative bg-[rgba(15,25,41,0.76)] backdrop-blur-md border rounded-3xl p-5 sm:p-8 lg:p-12 transition-colors duration-300 shadow-xl overflow-hidden will-change-transform"
      style={{
        borderColor: isHovered ? `${project.accentColor}85` : 'rgba(36, 210, 230, 0.16)',
      }}
    >
      {/* Subtle Pointer Accent Spotlight */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background: `radial-gradient(520px circle at var(--spot-x, 50%) var(--spot-y, 50%), ${project.accentColor}12, transparent 70%)`,
        }}
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Project Metadata & Editorial Info */}
        <div className="lg:col-span-5 space-y-6">
          {/* Index & Category tag */}
          <div className="project-stagger flex flex-wrap items-center gap-3">
            <span
              className={`text-sm sm:text-base font-bold font-mono px-3 py-1 rounded-md border transition-transform duration-300 group-hover:scale-[1.03] ${project.badgeBorder} ${project.badgeText} ${project.badgeBg}`}
            >
              {project.number}
            </span>
            <span className="text-xs sm:text-sm font-mono text-[#8EA4B8] group-hover:text-[#C9D7E4] font-medium tracking-wide transition-colors">
              {project.category}
            </span>
          </div>

          {/* Title & Tagline */}
          <div className="project-stagger space-y-3">
            <h3 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#F1F6FA] group-hover:text-white group-hover:translate-x-1 transition-all duration-300 leading-[1.15] tracking-tight">
              {project.title}
            </h3>
            <p className="text-base sm:text-lg text-[#C9D7E4] leading-relaxed font-normal">
              {project.tagline}
            </p>
          </div>

          {/* Project Highlights / Parameters */}
          <div
            className="project-stagger grid grid-cols-2 gap-4 py-4 border-y transition-colors duration-300"
            style={{ borderColor: isHovered ? `${project.accentColor}40` : 'rgba(36, 210, 230, 0.14)' }}
          >
            <div className="space-y-1">
              <span className="text-xs sm:text-[13px] font-mono uppercase tracking-wider text-[#8EA4B8] font-semibold block">
                My Role
              </span>
              <span className="text-sm sm:text-base font-bold text-[#F1F6FA] block">
                {project.role}
              </span>
              {project.company && (
                <span className="text-xs text-[#8EA4B8] font-mono block">
                  @ {project.company}
                </span>
              )}
            </div>
            <div className="space-y-1">
              <span className="text-xs sm:text-[13px] font-mono uppercase tracking-wider text-[#8EA4B8] font-semibold block">
                Scope &amp; Focus
              </span>
              <span className="text-sm sm:text-base font-bold text-[#F1F6FA] block">
                {project.highlights[0]?.value || 'Product Design'}
              </span>
              <span className="text-xs text-[#8EA4B8] font-mono block">
                {project.highlights[0]?.label || 'Deliverable'}
              </span>
            </div>
          </div>

          {/* Tools Used */}
          <div className="project-stagger space-y-2.5">
            <span className="text-xs sm:text-[13px] font-mono uppercase tracking-wider text-[#8EA4B8] font-semibold block">
              Tools &amp; Methodology
            </span>
            <div className="flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-1.5 rounded-lg bg-[#16243B] border border-[rgba(36,210,230,0.18)] group-hover:border-[rgba(36,210,230,0.34)] text-[#C9D7E4] text-xs sm:text-sm font-medium transition-colors"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons: Project-Specific CTA Color */}
          <div className="project-stagger flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5 pt-2">
            <button
              ref={ctaRef}
              onClick={() => onSelectProject(project.id)}
              className={`group/cta min-h-[44px] px-6 py-3.5 rounded-xl font-bold text-sm sm:text-base flex items-center justify-center space-x-2.5 transition-all shadow-md hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer ${project.ctaHover}`}
              style={{
                backgroundColor: project.ctaBg,
                color: '#ffffff',
              }}
            >
              <span>Explore Case Study</span>
              <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover/cta:translate-x-1" />
            </button>

            <Link
              href={project.caseStudyUrl}
              className="group/url min-h-[44px] px-4 py-3 rounded-xl bg-[#16243B] border border-[rgba(36,210,230,0.2)] hover:border-[#24D2E6] text-[#8EA4B8] hover:text-[#F1F6FA] text-xs sm:text-sm font-mono flex items-center justify-center space-x-1.5 hover:-translate-y-0.5 active:scale-[0.97] transition-all"
            >
              <span>Direct URL</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/url:translate-x-0.5 group-hover/url:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* Right Column: Clean, Unobstructed Project Showcase Mockup */}
        <div className="lg:col-span-7 w-full">
          <ProjectShowcaseVisual
            projectId={project.id}
            coverImage={project.coverImage}
            title={project.title}
            ctaBg={project.ctaBg}
            onOpen={() => onSelectProject(project.id)}
          />
        </div>
      </div>
    </article>
  );
}

export default function ProjectGallery({ onSelectProject }: ProjectGalleryProps) {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  return (
    <section id="work" ref={sectionRef} className="py-16 sm:py-24 lg:py-28 border-t border-[rgba(36,210,230,0.16)] relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12 sm:space-y-16">
        {/* Section Editorial Header */}
        <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8">
          <div className="space-y-3">
            <div data-reveal="eyebrow" className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-[#24D2E6]" />
              <span className="text-xs sm:text-sm font-mono uppercase tracking-widest text-[#24D2E6]">
                SELECTED WORK // AUTHENTIC CASE STUDIES
              </span>
            </div>
            <div className="overflow-hidden">
              <h2
                data-reveal="mask"
                className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F1F6FA]"
              >
                Product Design &amp; Case Studies
              </h2>
            </div>
          </div>

          <p
            data-reveal="item"
            className="text-base sm:text-lg text-[#8EA4B8] max-w-lg leading-relaxed"
          >
            Real case studies from production and concept explorations across healthcare SaaS, AI-driven mobile travel planning, and medical hospital management.
          </p>
          <span data-reveal="divider" aria-hidden="true" className="absolute bottom-0 left-0 right-0 h-px bg-[rgba(36,210,230,0.16)]" />
        </div>

        {/* Project List: Clean Editorial Compositions */}
        <div className="space-y-12 sm:space-y-16">
          {PROJECTS.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelectProject={onSelectProject}
            />
          ))}
        </div>

        {/* Footer Note */}
        <div className="p-8 rounded-2xl border border-dashed border-[rgba(37,99,235,0.3)] bg-[rgba(15,25,41,0.76)] backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#8EA4B8]">
          <div className="space-y-1.5 text-center sm:text-left">
            <span className="px-2.5 py-0.5 rounded bg-[#2563EB]/20 border border-[#3B82F6]/45 text-[#F1F6FA] font-semibold uppercase inline-block">
              Direct Source-Based Case Studies
            </span>
            <p>
              All project documentation and screenshots directly reflect original Figma deliverables and verified portfolio materials.
            </p>
          </div>
          <a
            href="#contact"
            className="min-h-[44px] px-4 py-2.5 inline-flex items-center justify-center rounded-lg bg-[#16243B] border border-[rgba(36,210,230,0.22)] hover:border-[#24D2E6] text-[#F1F6FA] hover:text-[#24D2E6] hover:-translate-y-0.5 active:scale-[0.97] transition-all whitespace-nowrap"
          >
            Inquire About Design Engagements →
          </a>
        </div>
      </div>
    </section>
  );
}
