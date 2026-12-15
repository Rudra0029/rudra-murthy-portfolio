'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { prefersReducedMotion, useMagnetic } from '../lib/motion';

const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'Work', href: '#work', id: 'work' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Philosophy', href: '#philosophy', id: 'philosophy' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const navCtaRef = useRef<HTMLAnchorElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useMagnetic(navCtaRef, 3.5);

  // Smooth GSAP open/close transitions for the mobile drawer overlay
  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (mobileMenuOpen) {
        const items = drawer.querySelectorAll('.mobile-nav-item');
        gsap.fromTo(
          drawer,
          { autoAlpha: 0, y: -10 },
          { autoAlpha: 1, y: 0, duration: 0.34, ease: 'expo.out', overwrite: 'auto' }
        );
        gsap.fromTo(
          items,
          { opacity: 0, x: -10 },
          { opacity: 1, x: 0, duration: 0.32, stagger: 0.035, ease: 'power3.out', overwrite: 'auto' }
        );
      } else {
        gsap.to(drawer, {
          autoAlpha: 0,
          y: -8,
          duration: 0.22,
          ease: 'power2.in',
          overwrite: 'auto',
        });
      }
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(drawer, {
        autoAlpha: mobileMenuOpen ? 1 : 0,
        y: 0,
      });
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      mm.revert();
    };
  }, [mobileMenuOpen]);

  const updatePillPosition = useCallback((sectionId: string) => {
    const activeEl = linkRefs.current[sectionId];
    const container = navRef.current;
    if (!activeEl || !container) return;

    setPillStyle({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      opacity: 1,
    });
  }, []);

  // Subtle navigation entrance on mount
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from(header, {
          y: -14,
          opacity: 0,
          duration: 0.65,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
        });
      }, headerRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  // Scroll spy + active indicator position sync
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const scrollPosition = window.scrollY + 200;
      for (const { id } of NAV_LINKS) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    updatePillPosition(activeSection);
    const onResize = () => updatePillPosition(activeSection);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeSection, updatePillPosition]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      setActiveSection(id);
      setMobileMenuOpen(false);
      target.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start',
      });
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#070D17]/85 backdrop-blur-md border-b border-[rgba(36,210,230,0.16)] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-3">
        {/* Brand Name & Role Indicator */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="flex items-center space-x-3 group"
        >
          <div className="w-8 h-8 rounded-lg bg-[#0F1929] border border-[rgba(36,210,230,0.24)] flex items-center justify-center font-bold text-xs text-[#24D2E6] group-hover:border-[#24D2E6] group-hover:scale-105 transition-all">
            RM
          </div>
          <div className="whitespace-nowrap">
            <span className="font-extrabold text-sm sm:text-base tracking-tight text-[#F1F6FA] group-hover:text-[#24D2E6] transition-colors">
              Rudra Murthy
            </span>
            <div className="flex items-center space-x-1.5 text-[10px] font-mono text-[#8EA4B8]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#24D2E6] animate-pulse" />
              <span>UI/UX Designer</span>
            </div>
          </div>
        </a>

        {/* Desktop Navigation Links with Smooth Gliding Active Indicator */}
        <nav
          ref={navRef}
          aria-label="Primary navigation"
          className="hidden md:flex relative items-center md:space-x-0 lg:space-x-1 bg-[rgba(15,25,41,0.76)] backdrop-blur-md border border-[rgba(36,210,230,0.16)] md:px-2 lg:px-3 py-1.5 rounded-full shadow-inner"
        >
          {/* Gliding active pill highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1.5 bottom-1.5 rounded-full bg-[#16243B] shadow-sm transition-all duration-300 ease-out"
            style={{
              left: `${pillStyle.left}px`,
              width: `${pillStyle.width}px`,
              opacity: pillStyle.opacity,
            }}
          >
            <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-3 h-[2px] rounded-full bg-[#24D2E6]" />
          </span>

          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                ref={(el) => {
                  linkRefs.current[link.id] = el;
                }}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`relative z-10 md:px-2 lg:px-3 py-1 text-[11px] lg:text-xs font-medium rounded-full transition-colors duration-200 whitespace-nowrap ${
                  isActive
                    ? 'text-[#24D2E6] font-semibold'
                    : 'text-[#8EA4B8] hover:text-[#F1F6FA]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Availability Pill & Contact CTA */}
        <div className="hidden sm:flex items-center space-x-3">
          <div className="hidden lg:flex px-2.5 py-1 rounded-full bg-[rgba(15,25,41,0.76)] border border-[rgba(37,99,235,0.25)] items-center space-x-1.5 text-[10px] font-mono text-[#8EA4B8]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" />
            <span>Tamil Nadu, IN</span>
          </div>

          <a
            ref={navCtaRef}
            href="#contact"
            onClick={(e) => handleNavClick(e, 'contact')}
            className="group px-3.5 py-1.5 rounded-full bg-[#2563EB] text-[#F1F6FA] text-xs font-bold border border-[#3B82F6]/40 hover:bg-[#3B82F6] hover:border-[#24D2E6]/60 hover:-translate-y-0.5 active:scale-[0.96] transition-all flex items-center space-x-1 shadow-sm shadow-[#2563EB]/25 whitespace-nowrap shrink-0"
          >
            <span>Let&apos;s Connect</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-[#0F1929] border border-[rgba(36,210,230,0.16)] text-[#8EA4B8] hover:text-[#F1F6FA] hover:border-[#24D2E6] active:scale-95 transition-all"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Menu (Always mounted for smooth GSAP open/close) */}
      <div
        ref={drawerRef}
        aria-hidden={!mobileMenuOpen}
        style={{ opacity: 0, visibility: 'hidden' }}
        className={`md:hidden absolute inset-x-0 top-full bg-[#070D17]/95 backdrop-blur-xl border-b border-[rgba(36,210,230,0.18)] px-5 py-6 space-y-4 shadow-2xl ${
          mobileMenuOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <div className="flex items-center justify-between pb-3 border-b border-[rgba(36,210,230,0.14)] text-xs font-mono text-[#8EA4B8]">
          <span>NAVIGATION</span>
          <span className="text-[#24D2E6] flex items-center space-x-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#19B5C8]" />
            <span>Available for Work</span>
          </span>
        </div>

        <div className="flex flex-col space-y-1.5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={(e) => handleNavClick(e, link.id)}
              className={`mobile-nav-item min-h-[44px] px-3.5 rounded-xl text-sm font-medium flex items-center justify-between transition-colors ${
                activeSection === link.id
                  ? 'bg-[#0F1929] text-[#24D2E6] font-bold border border-[rgba(36,210,230,0.22)]'
                  : 'text-[#8EA4B8] hover:text-[#F1F6FA] hover:bg-[#0F1929]/50'
              }`}
            >
              <span>{link.label}</span>
              {activeSection === link.id && (
                <span className="w-1.5 h-1.5 rounded-full bg-[#24D2E6]" />
              )}
            </a>
          ))}
        </div>

        <div className="pt-2 border-t border-[rgba(36,210,230,0.14)]">
          <a
            href="#contact"
            tabIndex={mobileMenuOpen ? 0 : -1}
            onClick={(e) => handleNavClick(e, 'contact')}
            className="mobile-nav-item min-h-[44px] w-full px-4 rounded-xl bg-[#2563EB] text-[#F1F6FA] text-xs font-bold hover:bg-[#3B82F6] active:scale-[0.98] transition-all flex items-center justify-center space-x-1.5"
          >
            <span>Let&apos;s Connect</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
}
