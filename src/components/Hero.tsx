'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import { useMagnetic } from '../lib/motion';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const HEADLINE_WORDS = ['Designing', 'digital', 'experiences', 'that'];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const topBarRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const leftParallaxRef = useRef<HTMLDivElement>(null);
  const rightParallaxRef = useRef<HTMLDivElement>(null);
  const focusCardRef = useRef<HTMLDivElement>(null);
  const statsStripRef = useRef<HTMLDivElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);
  const primaryCtaRef = useRef<HTMLAnchorElement>(null);
  const secondaryCtaRef = useRef<HTMLAnchorElement>(null);

  useMagnetic(primaryCtaRef, 4.5);
  useMagnetic(secondaryCtaRef, 4.5);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const words = section.querySelectorAll('.hero-word');
        const accentWords = section.querySelectorAll('.hero-accent-word');
        const copyItems = section.querySelectorAll('.hero-copy-item');
        const ctaItems = section.querySelectorAll('.hero-cta-item');
        const focusItems = section.querySelectorAll('.hero-focus-pillar');
        const scrollArrow = section.querySelector('.hero-scroll-arrow');

        const introTl = gsap.timeline({ defaults: { ease: 'expo.out' } });

        introTl
          .from(topBarRef.current, {
            y: -12,
            opacity: 0,
            duration: 0.6,
            clearProps: 'transform,opacity',
          })
          .from(
            eyebrowRef.current,
            {
              clipPath: 'inset(0 100% 0 0)',
              opacity: 0,
              x: -10,
              duration: 0.7,
              ease: 'expo.out',
              clearProps: 'clipPath,transform,opacity',
            },
            '-=0.38'
          )
          .from(
            words,
            {
              yPercent: 112,
              opacity: 0,
              duration: 0.88,
              stagger: 0.055,
              ease: 'expo.out',
              clearProps: 'transform,opacity',
            },
            '-=0.48'
          )
          .from(
            accentWords,
            {
              yPercent: 110,
              clipPath: 'inset(0 100% 0 0)',
              opacity: 0,
              duration: 0.92,
              stagger: 0.08,
              ease: 'expo.out',
              clearProps: 'clipPath,transform,opacity',
            },
            '-=0.56'
          )
          .from(
            copyItems,
            {
              y: 22,
              opacity: 0,
              duration: 0.68,
              stagger: 0.1,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            '-=0.52'
          )
          .from(
            ctaItems,
            {
              y: 18,
              opacity: 0,
              duration: 0.64,
              stagger: 0.09,
              ease: 'back.out(1.25)',
              clearProps: 'transform,opacity',
            },
            '-=0.44'
          )
          .from(
            focusCardRef.current,
            {
              x: 28,
              y: 14,
              opacity: 0,
              duration: 0.82,
              ease: 'expo.out',
              clearProps: 'transform,opacity',
            },
            '-=0.78'
          )
          .from(
            focusItems,
            {
              y: 14,
              opacity: 0,
              duration: 0.55,
              stagger: 0.085,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            '-=0.52'
          )
          .from(
            [statsStripRef.current, bottomBarRef.current],
            {
              y: 12,
              opacity: 0,
              duration: 0.58,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            '-=0.38'
          );

        if (scrollArrow) {
          gsap.to(scrollArrow, {
            y: 4,
            duration: 1.5,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          });
        }

        // Restrained scroll-responsive depth scoped strictly within Hero
        const ambientGlow = section.querySelector('.hero-ambient-glow');
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.75,
          },
        });

        scrollTl
          .to(leftParallaxRef.current, { y: -22, ease: 'none' }, 0)
          .to(rightParallaxRef.current, { y: -38, ease: 'none' }, 0);

        if (ambientGlow) {
          scrollTl.to(ambientGlow, { y: -16, scale: 1.05, ease: 'none' }, 0);
        }
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative z-10 min-h-[100dvh] pt-24 pb-8 lg:pt-28 lg:pb-10 bg-transparent flex flex-col justify-center overflow-x-clip"
    >
      {/* Subtle Ambient Glows: Aqua Splash + Diode Blue */}
      <div className="hero-ambient-glow absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[620px] h-[220px] sm:h-[360px] bg-[#19B5C8]/12 blur-[120px] sm:blur-[160px] pointer-events-none rounded-full" />
      <div className="absolute bottom-12 right-4 sm:right-12 w-[220px] sm:w-[340px] h-[220px] sm:h-[340px] bg-[#2563EB]/16 blur-[110px] sm:blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full space-y-5 sm:space-y-6 lg:space-y-6">
        {/* Top Editorial Identity & Status Pill */}
        <div
          ref={topBarRef}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(36,210,230,0.16)] pb-3.5 text-xs font-mono"
        >
          <div className="flex items-center space-x-3">
            <span className="text-[#24D2E6] font-bold tracking-widest uppercase">
              RUDRA MURTHY
            </span>
            <span className="text-[#8EA4B8]/40">/</span>
            <span className="text-[#F1F6FA] font-semibold tracking-wider">
              UI/UX DESIGNER
            </span>
            <span className="hidden sm:inline-block text-[#8EA4B8]/40">/</span>
            <span className="hidden sm:inline-block text-[#8EA4B8]">
              PRODUCT DESIGN &amp; STORYTELLING
            </span>
          </div>

          <div className="flex items-center space-x-3">
            {/* Live Availability Badge */}
            <div className="flex items-center space-x-2 px-3 py-1 rounded-full bg-[rgba(15,25,41,0.76)] backdrop-blur-md border border-[rgba(36,210,230,0.28)] text-[11px] text-[#24D2E6]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#24D2E6] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#19B5C8]" />
              </span>
              <span>Open to relevant opportunities</span>
            </div>

            <div className="hidden lg:flex items-center space-x-1 text-[#8EA4B8]">
              <MapPin className="w-3.5 h-3.5 text-[#3B82F6]" />
              <span>Tamil Nadu, India</span>
            </div>
          </div>
        </div>

        {/* Hero Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          {/* Main Headline & Description */}
          <div ref={leftParallaxRef} className="lg:col-span-7 will-change-transform">
            <div>
              <span
                ref={eyebrowRef}
                className="mb-3 text-xs font-mono uppercase tracking-widest text-[#24D2E6] block"
              >
                CREATIVE DIRECTION &amp; DIGITAL PRODUCT DESIGN
              </span>
              <h1 className="max-w-[17.5ch] text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-black tracking-[-0.03em] text-[#F1F6FA] leading-[1.08]">
                {HEADLINE_WORDS.map((word) => (
                  <span
                    key={word}
                    className="inline-block overflow-hidden align-bottom mr-[0.24em] pt-[0.04em] pb-[0.06em]"
                  >
                    <span className="hero-word inline-block">{word}</span>
                  </span>
                ))}
                <span className="inline-block overflow-hidden align-bottom mr-[0.24em] pt-[0.04em] pb-[0.06em]">
                  <span className="hero-accent-word inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#24D2E6] to-[#3B82F6]">
                    make
                  </span>
                </span>
                <span className="inline-block overflow-hidden align-bottom pt-[0.04em] pb-[0.06em]">
                  <span className="hero-accent-word inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#F1F6FA] to-[#24D2E6]">
                    sense.
                  </span>
                </span>
              </h1>
            </div>

            <p className="hero-copy-item mt-4 text-base lg:text-lg text-[#8EA4B8] font-normal max-w-[54ch] leading-relaxed">
              I&apos;m <strong className="text-[#F1F6FA] font-semibold">Rudra</strong>, a UI/UX Designer crafting thoughtful digital products through research, design and technology.
            </p>

            <p className="hero-copy-item mt-3 text-sm lg:text-[15px] text-[#C9D7E4] max-w-[54ch] leading-relaxed">
              With a background in unscripted television editing and visual storytelling, I approach interface design by understanding human psychology, narrative continuity, and operational workflows. I transform complex healthcare systems and mobile products into intuitive, engaging experiences.
            </p>

            {/* Clear Action CTAs */}
            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <div className="hero-cta-item w-full sm:w-auto">
                <a
                  ref={primaryCtaRef}
                  href="#work"
                  className="w-full sm:w-auto min-h-[46px] sm:min-h-[48px] px-6 py-3 rounded-full bg-[#2563EB] text-[#F1F6FA] font-black text-sm border border-[#3B82F6]/50 hover:bg-[#3B82F6] hover:border-[#24D2E6]/60 hover:-translate-y-0.5 active:scale-[0.97] transition-all flex items-center justify-center space-x-2 shadow-lg shadow-[#2563EB]/25 group"
                >
                  <span>Explore Selected Work</span>
                  <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                </a>
              </div>

              <div className="hero-cta-item w-full sm:w-auto">
                <a
                  ref={secondaryCtaRef}
                  href="#contact"
                  className="w-full sm:w-auto min-h-[46px] sm:min-h-[48px] px-6 py-3 rounded-full bg-[rgba(15,25,41,0.76)] backdrop-blur-md border border-[rgba(36,210,230,0.22)] text-[#F1F6FA] font-semibold text-sm hover:border-[#24D2E6] hover:text-[#24D2E6] hover:bg-[#16243B] hover:-translate-y-0.5 active:scale-[0.97] transition-all flex items-center justify-center space-x-2 group"
                >
                  <span>Let&apos;s Connect</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Discipline Pillars */}
          <div ref={rightParallaxRef} className="lg:col-span-5 space-y-3 will-change-transform">
            <div
              ref={focusCardRef}
              className="p-5 lg:p-6 rounded-2xl bg-[rgba(15,25,41,0.76)] backdrop-blur-md border border-[rgba(36,210,230,0.16)] space-y-4"
            >
              <div className="flex items-center justify-between text-xs font-mono text-[#8EA4B8]">
                <span className="text-[#24D2E6] font-semibold uppercase">DESIGN FOCUS</span>
                <span className="px-2 py-0.5 rounded-full bg-[#2563EB]/20 border border-[#3B82F6]/45 text-[#F1F6FA] text-[10px]">
                  03 CORE AREAS
                </span>
              </div>

              <div className="space-y-3 divide-y divide-[rgba(36,210,230,0.14)] text-xs">
                <div className="hero-focus-pillar pt-2.5 first:pt-0 space-y-1">
                  <div className="flex items-center space-x-2 text-[#F1F6FA] font-bold">
                    <span className="text-[#24D2E6] font-mono">01</span>
                    <span>Healthcare SaaS &amp; Enterprise Workflows</span>
                  </div>
                  <p className="text-[#8EA4B8] leading-relaxed">
                    Prior authorization, pre-denial audits, and hospital analytics.
                  </p>
                </div>

                <div className="hero-focus-pillar pt-2.5 space-y-1">
                  <div className="flex items-center space-x-2 text-[#F1F6FA] font-bold">
                    <span className="text-[#24D2E6] font-mono">02</span>
                    <span>Mobile App Architecture &amp; UX Research</span>
                  </div>
                  <p className="text-[#8EA4B8] leading-relaxed">
                    AI-powered journey planners, travel maps, and offline hubs.
                  </p>
                </div>

                <div className="hero-focus-pillar pt-2.5 space-y-1">
                  <div className="flex items-center space-x-2 text-[#F1F6FA] font-bold">
                    <span className="text-[#24D2E6] font-mono">03</span>
                    <span>Design Systems &amp; Storytelling</span>
                  </div>
                  <p className="text-[#8EA4B8] leading-relaxed">
                    Accessible tokens, ergonomic hierarchies, and narrative flow.
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Stats Pill */}
            <div
              ref={statsStripRef}
              className="px-5 py-2.5 rounded-xl bg-[rgba(15,25,41,0.76)] backdrop-blur-md border border-[rgba(37,99,235,0.25)] flex items-center justify-between text-xs font-mono text-[#8EA4B8]"
            >
              <span className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" />
                <span className="text-[#F1F6FA]">03 Authentic Case Studies</span>
              </span>
              <span className="text-[#8EA4B8]">2024–2026</span>
            </div>
          </div>
        </div>

        {/* Minimal Scroll Indicator */}
        <div
          ref={bottomBarRef}
          className="flex flex-wrap justify-between items-center gap-3 pt-3.5 border-t border-[rgba(36,210,230,0.14)] text-xs font-mono text-[#8EA4B8]"
        >
          <div className="flex items-center space-x-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#19B5C8]" />
            <span>AUTHENTIC CASE STUDIES BELOW</span>
          </div>
          <a
            href="#work"
            className="min-h-[44px] inline-flex items-center space-x-1.5 text-[#8EA4B8] hover:text-[#24D2E6] transition-colors"
          >
            <span>SCROLL TO PROJECTS</span>
            <ArrowDown className="hero-scroll-arrow w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
