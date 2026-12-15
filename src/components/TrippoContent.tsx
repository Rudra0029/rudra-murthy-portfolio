'use client';

import React from 'react';
import { ArrowLeft, Compass, Users, MapPin, Sparkles, Smartphone, Layers, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

interface TrippoContentProps {
  onBack?: () => void;
  isStandalonePage?: boolean;
}

export default function TrippoContent({ onBack, isStandalonePage = false }: TrippoContentProps) {
  const applicationScreens = [
    {
      id: 'home',
      name: '01. Home Screen',
      desc: 'Scrollable horizontal category filters, recently viewed destinations card with rating, and fixed bottom navigation.',
      image: '/images/projects/trippo/trippo_screen_home.webp'
    },
    {
      id: 'search',
      name: '02. Search Screen',
      desc: 'Search-first interface allowing instant destination discovery, paired with visually engaging destination cards.',
      image: '/images/projects/trippo/trippo_screen_search.webp'
    },
    {
      id: 'description',
      name: '03. Destination Description',
      desc: 'Interactive timeline preview, seasonal travel insights, social proof reviews, and transparent pricing with bold booking CTA.',
      image: '/images/projects/trippo/trippo_screen_description.webp'
    },
    {
      id: 'journey-map',
      name: '04. Interactive Journey Map',
      desc: 'Visual flow of the trip with daily stops, time-based scheduled activities, place details, and full user customization.',
      image: '/images/projects/trippo/trippo_screen_journey_map.webp'
    },
    {
      id: 'favorites',
      name: '05. Favorites Screen',
      desc: 'Engaging visual cards with trip mood tags (Romantic, Culture, Art) and quick-action "View Plan" button.',
      image: '/images/projects/trippo/trippo_screen_favorites.webp'
    },
    {
      id: 'my-trip',
      name: '06. My Trip Screen',
      desc: 'Date-based timeline, interactive progress map, day-by-day navigation, and embedded travel insights for memorable landmarks.',
      image: '/images/projects/trippo/trippo_screen_my_trip.webp'
    },
    {
      id: 'booking',
      name: '07. Booking Screen',
      desc: 'Clean compact booking overview with simplified flight timings, departure/arrival codes (MMA → PAR), and duration.',
      image: '/images/projects/trippo/trippo_screen_booking.webp'
    },
    {
      id: 'booking-info',
      name: '08. Booking Info Screen',
      desc: 'Destination highlights, smart trip tagging (Most Popular, Most Affordable), and detailed multi-plan comparison cards.',
      image: '/images/projects/trippo/trippo_screen_booking_info.webp'
    },
    {
      id: 'ai-planner',
      name: '09. AI Planner Screen',
      desc: 'Instant itinerary generation from traveler constraints, interactive visual map route plotting, and multi-modal voice/text chat.',
      image: '/images/projects/trippo/trippo_screen_ai_planner.webp'
    },
    {
      id: 'profile',
      name: '10. Profile Screen',
      desc: 'Personalized hub for account preferences, travel history, saved documents, and customer support access.',
      image: '/images/projects/trippo/trippo_screen_profile.webp'
    },
    {
      id: 'onboarding',
      name: '11. Onboarding Screen',
      desc: 'Clean, inviting introductory illustration welcoming travelers and orienting them to AI-powered trip curation.',
      image: '/images/projects/trippo/trippo_screen_onboarding.webp'
    },
    {
      id: 'login',
      name: '12. Log in & Sign up',
      desc: 'Minimalist authentication screens maintaining visual warmth and brand consistency.',
      image: '/images/projects/trippo/trippo_screen_login.webp'
    }
  ];

  return (
    <article className="max-w-5xl mx-auto px-5 sm:px-8 py-8 sm:py-12 text-[#F1F6FA] font-['Poppins',sans-serif] space-y-12 sm:space-y-16 overflow-x-clip">
      {/* Header & Back Navigation */}
      <div className="space-y-6 border-b border-[rgba(36,210,230,0.16)] pb-8">
        {onBack ? (
          <button
            onClick={onBack}
            className="min-h-[44px] inline-flex items-center space-x-2 text-xs font-mono text-[#8EA4B8] hover:text-[#24D2E6] transition-colors group cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>RETURN TO SELECTED WORK</span>
          </button>
        ) : isStandalonePage ? (
          <Link
            href="/#work"
            className="min-h-[44px] inline-flex items-center space-x-2 text-xs font-mono text-[#8EA4B8] hover:text-[#24D2E6] transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>RETURN TO PORTFOLIO</span>
          </Link>
        ) : null}

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded bg-[#155dfc]/15 border border-[#155dfc]/35 text-[#51a2ff] text-xs font-mono font-semibold">
              CASE STUDY // 02
            </span>
            <span className="text-xs font-mono text-[#8EA4B8]">
              Mobile App / UX Research / UI Design / Poppins System
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#F1F6FA] leading-tight">
            Trippo — Trip Planning Application
          </h1>

          <p className="text-base sm:text-xl text-[#8EA4B8] max-w-3xl leading-relaxed">
            A smart, user-centric trip planning application designed to merge AI-powered planning with an interactive travel map, enabling users to effortlessly discover, organize, and navigate their journeys.
          </p>

          {/* Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-[rgba(36,210,230,0.14)] text-xs font-mono">
            <div>
              <span className="text-[#8EA4B8] uppercase block mb-1">My Role</span>
              <span className="text-[#F1F6FA] font-semibold">UI/UX Designer & Researcher</span>
            </div>
            <div>
              <span className="text-[#8EA4B8] uppercase block mb-1">Deliverables</span>
              <span className="text-[#F1F6FA]">12+ Hi-Fi Screens, IA, Research</span>
            </div>
            <div>
              <span className="text-[#8EA4B8] uppercase block mb-1">Methodologies</span>
              <span className="text-[#F1F6FA]">Surveys, Interviews, 5 Competitors</span>
            </div>
            <div>
              <span className="text-[#8EA4B8] uppercase block mb-1">Visual Identity</span>
              <span className="text-[#51a2ff]">Poppins Font • #155DFC Blue</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Visual Mockup from Source PDF */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-mono text-[#8EA4B8]">
          <span>SOURCE ARTIFACT // HERO MOCKUP & APPLICATION SCOPE</span>
          <span className="text-[#51a2ff]">ACTUAL FIGMA ASSET</span>
        </div>
        <div className="rounded-2xl overflow-hidden border border-[rgba(36,210,230,0.18)] bg-[#0F1929] shadow-2xl">
          <img
            src="/images/projects/trippo/trippo_hero.webp"
            alt="Trippo Trip Planning Application Hero Mockup"
            className="w-full h-auto object-cover"
          />
        </div>
      </div>

      {/* 01. Project Overview */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3">
          <span className="text-xs font-mono text-[#51a2ff] border border-[#51a2ff]/30 px-2 py-0.5 rounded">01</span>
          <h2 className="text-2xl font-bold tracking-tight">Project Overview</h2>
        </div>
        <div className="space-y-4">
          <div className="rounded-2xl overflow-hidden border border-[rgba(36,210,230,0.18)] bg-[#0F1929]">
            <img
              src="/images/projects/trippo/trippo_about.webp"
              alt="About Trippo Case Study Overview"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* 02. The Problem: Frustrations & Solutions */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3">
          <span className="text-xs font-mono text-[#51a2ff] border border-[#51a2ff]/30 px-2 py-0.5 rounded">02</span>
          <h2 className="text-2xl font-bold tracking-tight">The Problem & Identified Solutions</h2>
        </div>
        <div className="space-y-6">
          <div className="rounded-2xl overflow-hidden border border-[rgba(36,210,230,0.18)] bg-[#0F1929]">
            <img
              src="/images/projects/trippo/trippo_problems_solutions.webp"
              alt="Trippo User Frustrations and Proposed Solutions"
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="rounded-2xl overflow-hidden border border-[rgba(36,210,230,0.18)] bg-[#0F1929]">
            <img
              src="/images/projects/trippo/trippo_4w_h.webp"
              alt="Trippo 4W + H Breakdown: What, Why, When, Who, How"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* 03. Design Process */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3">
          <span className="text-xs font-mono text-[#51a2ff] border border-[#51a2ff]/30 px-2 py-0.5 rounded">03</span>
          <h2 className="text-2xl font-bold tracking-tight">Design Process (6 Stages)</h2>
        </div>
        <div className="rounded-2xl overflow-hidden border border-[rgba(36,210,230,0.18)] bg-[#0F1929]">
          <img
            src="/images/projects/trippo/trippo_design_process.webp"
            alt="Trippo 6-Stage Design Process: Discover, Empathize, Define, Ideate, Design, Testing"
            className="w-full h-auto object-cover"
          />
        </div>
      </section>

      {/* 04 & 05. User Research & 5-Competitor Analysis */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3">
          <span className="text-xs font-mono text-[#51a2ff] border border-[#51a2ff]/30 px-2 py-0.5 rounded">04 & 05</span>
          <h2 className="text-2xl font-bold tracking-tight">User Research & 5-Competitor Benchmarking</h2>
        </div>
        <div className="space-y-6">
          <div className="rounded-2xl overflow-hidden border border-[rgba(36,210,230,0.18)] bg-[#0F1929]">
            <img
              src="/images/projects/trippo/trippo_competitor_analysis.webp"
              alt="Trippo Competitor Analysis Matrix across Offline Access, Activity Booking, Document Storage, Smart AI"
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="rounded-2xl overflow-hidden border border-[rgba(36,210,230,0.18)] bg-[#0F1929]">
            <img
              src="/images/projects/trippo/trippo_qualitative_research.webp"
              alt="Trippo Qualitative Insights (60%, 75%, 80%) and Traveler Interview Questions"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* 06 & 07. User Insights & Personas */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3">
          <span className="text-xs font-mono text-[#51a2ff] border border-[#51a2ff]/30 px-2 py-0.5 rounded">06 & 07</span>
          <h2 className="text-2xl font-bold tracking-tight">User Insights & Personas</h2>
        </div>
        <div className="rounded-2xl overflow-hidden border border-[rgba(36,210,230,0.18)] bg-[#0F1929]">
          <img
            src="/images/projects/trippo/trippo_user_personas.webp"
            alt="Trippo User Personas: Santhosh (Food Business) and Karan (3D Designer)"
            className="w-full h-auto object-cover"
          />
        </div>
      </section>

      {/* 08. Empathy Mapping */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3">
          <span className="text-xs font-mono text-[#51a2ff] border border-[#51a2ff]/30 px-2 py-0.5 rounded">08</span>
          <h2 className="text-2xl font-bold tracking-tight">Empathy Mapping</h2>
        </div>
        <div className="rounded-2xl overflow-hidden border border-[rgba(36,210,230,0.18)] bg-[#0F1929]">
          <img
            src="/images/projects/trippo/trippo_empathy_mapping.webp"
            alt="Trippo Empathy Mapping: Says, Thinks, Does, Feels Matrix"
            className="w-full h-auto object-cover"
          />
        </div>
      </section>

      {/* 09. User Flow */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3">
          <span className="text-xs font-mono text-[#51a2ff] border border-[#51a2ff]/30 px-2 py-0.5 rounded">09</span>
          <h2 className="text-2xl font-bold tracking-tight">Information Architecture & User Flow</h2>
        </div>
        <div className="rounded-2xl overflow-hidden border border-[rgba(36,210,230,0.18)] bg-[#0F1929]">
          <img
            src="/images/projects/trippo/trippo_user_flow.webp"
            alt="Trippo Complete User Flow Architecture"
            className="w-full h-auto object-cover"
          />
        </div>
      </section>

      {/* 10. Wireframes */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3">
          <span className="text-xs font-mono text-[#51a2ff] border border-[#51a2ff]/30 px-2 py-0.5 rounded">10</span>
          <h2 className="text-2xl font-bold tracking-tight">Mid-Fidelity Wireframes</h2>
        </div>
        <div className="rounded-2xl overflow-hidden border border-[rgba(36,210,230,0.18)] bg-[#0F1929]">
          <img
            src="/images/projects/trippo/trippo_wireframes.webp"
            alt="Trippo Mid-Fidelity Wireframes Collection"
            className="w-full h-auto object-cover"
          />
        </div>
      </section>

      {/* 11. Visual Design System */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3">
          <span className="text-xs font-mono text-[#51a2ff] border border-[#51a2ff]/30 px-2 py-0.5 rounded">11</span>
          <h2 className="text-2xl font-bold tracking-tight">Visual Design System (Color & Poppins Font)</h2>
        </div>
        <div className="rounded-2xl overflow-hidden border border-[rgba(36,210,230,0.18)] bg-[#0F1929]">
          <img
            src="/images/projects/trippo/trippo_design_system.webp"
            alt="Trippo Visual Design System: Poppins Typography Hierarchy and Color Palette"
            className="w-full h-auto object-cover"
          />
        </div>
      </section>

      {/* 12 & 13. High-Fidelity Screens & Key Design Decisions */}
      <section className="space-y-8">
        <div className="flex items-center justify-between border-b border-[rgba(36,210,230,0.16)] pb-4">
          <div className="flex items-center space-x-3">
            <span className="text-xs font-mono text-[#51a2ff] border border-[#51a2ff]/30 px-2 py-0.5 rounded">12 & 13</span>
            <h2 className="text-2xl font-bold tracking-tight">High-Fidelity Application Screens (12+ Views)</h2>
          </div>
          <span className="text-xs font-mono text-[#8EA4B8] hidden sm:inline">POPPINS TYPOGRAPHY</span>
        </div>

        <div className="space-y-8">
          {applicationScreens.map((screen) => (
            <div
              key={screen.id}
              className="rounded-3xl border border-[rgba(36,210,230,0.18)] bg-[#0F1929] overflow-hidden p-6 sm:p-8 space-y-4 shadow-xl"
            >
              <div className="space-y-1">
                <h3 className="text-lg sm:text-xl font-bold text-[#F1F6FA]">{screen.name}</h3>
                <p className="text-xs sm:text-sm text-[#8EA4B8] leading-relaxed">{screen.desc}</p>
              </div>

              <div className="rounded-2xl overflow-hidden border border-[rgba(36,210,230,0.14)] bg-[#070D17]">
                <img
                  src={screen.image}
                  alt={screen.name}
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Key Learnings */}
      <section className="space-y-6 border-t border-[rgba(36,210,230,0.16)] pt-8">
        <div className="flex items-center space-x-3">
          <span className="text-xs font-mono text-[#51a2ff] border border-[#51a2ff]/30 px-2 py-0.5 rounded">14</span>
          <h2 className="text-2xl font-bold tracking-tight">Key Learnings & Reflections</h2>
        </div>
        <div className="rounded-2xl overflow-hidden border border-[rgba(36,210,230,0.18)] bg-[#0F1929]">
          <img
            src="/images/projects/trippo/trippo_takeaways.webp"
            alt="Trippo Learnings: UX Research, Visual Design, Balancing User Needs with Business Objectives"
            className="w-full h-auto object-cover"
          />
        </div>
      </section>
    </article>
  );
}
