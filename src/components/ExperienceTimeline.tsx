'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Film, ChevronRight } from 'lucide-react';
import { useSectionReveal } from '../lib/motion';

export default function ExperienceTimeline() {
  const [activeExp, setActiveExp] = useState<number>(0);
  const sectionRef = useRef<HTMLElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const hasInteractedRef = useRef(false);

  useSectionReveal(sectionRef);

  useEffect(() => {
    if (!hasInteractedRef.current || !detailRef.current) {
      hasInteractedRef.current = true;
      return;
    }

    const detail = detailRef.current;
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          detail,
          { opacity: 0.35, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.42,
            ease: 'expo.out',
            clearProps: 'transform,opacity',
          }
        );
      }, detailRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [activeExp]);

  const experiences = [
    {
      company: '10 DECODERS',
      role: 'UI/UX Designer',
      period: 'February 2026 – June 2026',
      badge: 'Product Design',
      summary:
        'Designed responsive web interfaces and marketing landing pages for AI-powered SaaS products, establishing component systems and conducting user research.',
      responsibilities: [
        'Designed responsive web interfaces and high-converting landing pages for AI-powered products.',
        'Translated complex business specifications into user-centered layouts and interactive wireframes.',
        'Conducted UX research, user journey mapping, and comprehensive competitor benchmarking.',
        'Built, maintained, and documented reusable UI components and Figma design systems.',
        'Leveraged AI-assisted tools for rapid ideation, synthetic content drafting, and interactive prototyping.'
      ],
      skills: ['Figma', 'UI/UX', 'AI Prototyping', 'Design Systems', 'Responsive Web']
    },
    {
      company: 'BIGG BOSS TAMIL — VIJAY TELEVISION / ENDEMOL SHINE INDIA',
      role: 'Story Editor',
      period: 'August 2023 – January 2024 & August 2024 – January 2025',
      badge: 'Narrative & Human Observation',
      summary:
        'Analyzed hundreds of hours of raw unscripted footage to construct compelling shot-level story timelines under high-pressure same-day broadcast deadlines.',
      responsibilities: [
        'Tracked multi-contestant storylines and interpersonal arcs in a 24/7 unscripted live broadcast environment.',
        'Built granular shot-level story timelines from dozens of simultaneous camera feeds.',
        'Cross-checked final edits against raw source footage for absolute narrative continuity and emotional authenticity.',
        'Collaborated with directors, senior editors, and showrunners under rigid same-day national television broadcast deadlines.'
      ],
      designConnection: {
        title: 'How Unscripted Television Shaped My UX Mindset',
        points: [
          {
            label: 'Observation & Empathy',
            text: 'Analyzing unscripted human behavior taught me to detect unspoken hesitations, micro-reactions, and friction points—the exact same observational reflex required in usability testing.'
          },
          {
            label: 'Narrative Continuity & Flow',
            text: 'In video editing, jarring cuts confuse the viewer; in UI, disjointed user flows confuse the user. Every screen transition must feel natural and predictable.'
          },
          {
            label: 'Ruthless Prioritization',
            text: 'Condensing 24 hours of chaotic footage into a 60-minute daily episode mirrors pruning overwhelming feature requests into an intuitive, minimal user journey.'
          }
        ]
      },
      skills: ['Storytelling', 'Continuity', 'Audience Journeys', 'Attention to Detail', 'Broadcast Deadlines']
    },
    {
      company: 'MOMJUNCTION',
      role: 'Graphic Designer Intern',
      period: 'March 2023 – May 2023',
      badge: 'Visual Design & Editorial',
      summary:
        'Translated content briefs into engaging infographic posters and visual social media assets adhering to strict brand guidelines.',
      responsibilities: [
        'Designed educational infographic posters and high-engagement digital content for parenting audiences.',
        'Utilized Adobe Illustrator and Photoshop to create custom vector illustrations and typographic layouts.',
        'Translated complex parental health and developmental briefs into glanceable, visually digestible infographics.',
        'Maintained brand consistency across typography, color palettes, and visual hierarchy standards.'
      ],
      skills: ['Adobe Illustrator', 'Adobe Photoshop', 'Infographics', 'Brand Consistency']
    }
  ];

  return (
    <section id="experience" ref={sectionRef} className="py-16 sm:py-24 lg:py-28 border-t border-[rgba(36,210,230,0.16)] relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12 sm:space-y-16">
        {/* Section Header */}
        <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8">
          <div className="space-y-3">
            <div data-reveal="eyebrow" className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-[#24D2E6]" />
              <span className="text-xs font-mono uppercase tracking-widest text-[#24D2E6]">
                PROFESSIONAL EXPERIENCE // TIMELINE
              </span>
            </div>
            <div className="overflow-hidden">
              <h2
                data-reveal="mask"
                className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F1F6FA]"
              >
                Work History &amp; Narrative Roots
              </h2>
            </div>
          </div>

          <p data-reveal="item" className="text-sm sm:text-base text-[#8EA4B8] max-w-md leading-relaxed">
            From unscripted television story editing to AI-powered SaaS product design—how diverse storytelling experience elevates digital product craft.
          </p>
          <span data-reveal="divider" aria-hidden="true" className="absolute bottom-0 left-0 right-0 h-px bg-[rgba(36,210,230,0.16)]" />
        </div>

        {/* Interactive Vertical Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Timeline Navigation Buttons */}
          <div className="lg:col-span-5 space-y-3">
            {experiences.map((exp, index) => {
              const isActive = activeExp === index;

              return (
                <div key={exp.company} data-reveal="item">
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveExp(index)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveExp(index);
                      }
                    }}
                    className={`p-5 rounded-2xl backdrop-blur-md border transition-all duration-300 cursor-pointer flex flex-col space-y-2 hover:-translate-y-0.5 active:scale-[0.99] ${
                      isActive
                        ? 'bg-[#16243B]/90 border-[#24D2E6] shadow-lg shadow-[#19B5C8]/12'
                        : 'bg-[rgba(15,25,41,0.76)] border-[rgba(36,210,230,0.16)] hover:border-[rgba(36,210,230,0.36)]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                      <span className="text-[#24D2E6] font-semibold">{exp.period}</span>
                      <span className="px-2 py-0.5 rounded bg-[#2563EB]/20 border border-[#3B82F6]/40 text-[#F1F6FA] text-[10px]">
                        {exp.badge}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-[#F1F6FA] break-words">{exp.company}</h3>
                    <div className="text-xs text-[#8EA4B8] font-medium">{exp.role}</div>

                    <div className="pt-2 flex items-center justify-between text-xs text-[#24D2E6] font-mono">
                      <span>{isActive ? 'Active Breakdown' : 'Click to inspect'}</span>
                      <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${isActive ? 'rotate-90' : ''}`} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Deep-Dive Experience Details Card */}
          <div
            ref={detailRef}
            data-reveal="item"
            className="lg:col-span-7 bg-[rgba(15,25,41,0.76)] backdrop-blur-md border border-[rgba(36,210,230,0.18)] rounded-3xl p-6 sm:p-8 space-y-6"
          >
            <div className="space-y-2 border-b border-[rgba(36,210,230,0.14)] pb-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="text-[#24D2E6] font-semibold">{experiences[activeExp].period}</span>
                <span className="px-2.5 py-1 rounded bg-[#2563EB]/20 border border-[#3B82F6]/45 text-[#F1F6FA] text-[11px]">
                  {experiences[activeExp].badge}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold text-[#F1F6FA] break-words">
                {experiences[activeExp].company}
              </h3>
              <div className="text-sm font-semibold text-[#24D2E6]">
                {experiences[activeExp].role}
              </div>

              <p className="text-sm text-[#C9D7E4] pt-1 leading-relaxed">
                {experiences[activeExp].summary}
              </p>
            </div>

            {/* Responsibilities List */}
            <div className="space-y-3">
              <span className="text-xs font-mono uppercase text-[#8EA4B8] block">
                Key Responsibilities & Deliverables
              </span>
              <ul className="space-y-2 text-xs text-[#C9D7E4]">
                {experiences[activeExp].responsibilities.map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-2.5">
                    <span className="text-[#24D2E6] mt-0.5">✦</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Special Section: The Bigg Boss Storytelling to Product Design Connection */}
            {experiences[activeExp].designConnection && (
              <div className="p-5 rounded-2xl bg-[#16243B]/75 border border-[rgba(37,99,235,0.28)] space-y-4">
                <div className="flex items-center space-x-2 text-xs font-mono font-bold">
                  <Film className="w-4 h-4 text-[#3B82F6]" />
                  <span className="text-[#24D2E6]">{experiences[activeExp].designConnection.title}</span>
                </div>

                <div className="space-y-3 text-xs">
                  {experiences[activeExp].designConnection.points.map((pt) => (
                    <div key={pt.label} className="space-y-1">
                      <strong className="text-[#F1F6FA] block">{pt.label}:</strong>
                      <p className="text-[#8EA4B8] leading-relaxed">{pt.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Skills & Tools used */}
            <div className="pt-2">
              <span className="text-[10px] font-mono uppercase text-[#8EA4B8] block mb-2">
                Applied Skills
              </span>
              <div className="flex flex-wrap gap-2">
                {experiences[activeExp].skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-md bg-[#16243B] border border-[rgba(36,210,230,0.18)] text-xs font-mono text-[#C9D7E4]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
