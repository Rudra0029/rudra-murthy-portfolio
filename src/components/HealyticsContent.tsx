'use client';

import React from 'react';
import { ArrowLeft, Activity, Users, Calendar, BarChart3, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

interface HealyticsContentProps {
  onBack?: () => void;
  isStandalonePage?: boolean;
}

export default function HealyticsContent({ onBack, isStandalonePage = false }: HealyticsContentProps) {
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
            <span className="px-2.5 py-1 rounded bg-[#2563eb]/15 border border-[#2563eb]/35 text-[#60a5fa] text-xs font-mono font-semibold">
              CASE STUDY // 03
            </span>
            <span className="text-xs font-mono text-[#8EA4B8]">
              Healthcare Dashboard / Web UI Design / Poppins Typography
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#F1F6FA] leading-tight">
            Healytics — Medical Dashboard
          </h1>

          <p className="text-base sm:text-xl text-[#8EA4B8] max-w-3xl leading-relaxed">
            A clean, data-focused hospital management dashboard concept designed to help doctors, administrators and staff monitor key hospital metrics in one place.
          </p>

          {/* Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-[rgba(36,210,230,0.14)] text-xs font-mono">
            <div>
              <span className="text-[#8EA4B8] uppercase block mb-1">My Role</span>
              <span className="text-[#F1F6FA] font-semibold">UI/UX Designer</span>
            </div>
            <div>
              <span className="text-[#8EA4B8] uppercase block mb-1">Deliverable</span>
              <span className="text-[#F1F6FA]">Web Dashboard & Style Guide</span>
            </div>
            <div>
              <span className="text-[#8EA4B8] uppercase block mb-1">Design System</span>
              <span className="text-[#60a5fa]">Poppins • #2563EB Palette</span>
            </div>
            <div>
              <span className="text-[#8EA4B8] uppercase block mb-1">Focus</span>
              <span className="text-[#F1F6FA]">Data Hierarchy & Scheduling</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Visual Mockup from Source PDF */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-mono text-[#8EA4B8]">
          <span>SOURCE ARTIFACT // STUDIO DISPLAY DASHBOARD PERSPECTIVE</span>
          <span className="text-[#60a5fa]">ACTUAL DESIGN ASSET</span>
        </div>
        <div className="rounded-2xl overflow-hidden border border-[rgba(36,210,230,0.18)] bg-[#0F1929] shadow-2xl">
          <img
            src="/images/projects/healytics/healytics_hero_mockup.webp"
            alt="Healytics Medical Dashboard Desktop Mockup"
            className="w-full h-auto object-cover"
          />
        </div>
      </div>

      {/* 01. Project Overview */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3">
          <span className="text-xs font-mono text-[#60a5fa] border border-[#60a5fa]/30 px-2 py-0.5 rounded">01</span>
          <h2 className="text-2xl font-bold tracking-tight">Project Overview</h2>
        </div>
        <div className="rounded-2xl overflow-hidden border border-[rgba(36,210,230,0.18)] bg-[#0F1929]">
          <img
            src="/images/projects/healytics/healytics_overview.webp"
            alt="Healytics Overview: Hospital Staff Challenges and Value Proposition"
            className="w-full h-auto object-cover"
          />
        </div>
      </section>

      {/* 02. The Problem */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3">
          <span className="text-xs font-mono text-[#60a5fa] border border-[#60a5fa]/30 px-2 py-0.5 rounded">02</span>
          <h2 className="text-2xl font-bold tracking-tight">The Problem</h2>
        </div>
        <div className="p-6 sm:p-8 rounded-2xl bg-[#0F1929] border border-[rgba(36,210,230,0.18)] space-y-4 text-sm text-[#C9D7E4] leading-relaxed">
          <blockquote className="text-base sm:text-lg text-[#F1F6FA] font-medium italic border-l-4 border-[#24D2E6] pl-4">
            “Hospital staff often face difficulty managing patient details, appointments, and reports through multiple disconnected systems.”
          </blockquote>
          <p>
            In clinical environments, doctors and administrative teams juggle patient intake records, physician availability schedules, daily consultations, and diagnostic reports. Navigating multiple tabs or clunky legacy software creates administrative drag and slows down patient scheduling.
          </p>
        </div>
      </section>

      {/* 03. Product Objective */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3">
          <span className="text-xs font-mono text-[#60a5fa] border border-[#60a5fa]/30 px-2 py-0.5 rounded">03</span>
          <h2 className="text-2xl font-bold tracking-tight">Product Objective</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div className="p-5 rounded-xl bg-[#0F1929] border border-[rgba(36,210,230,0.18)] space-y-2">
            <span className="text-[#60a5fa] font-bold block uppercase">What is Healytics?</span>
            <p className="text-[#C9D7E4] leading-relaxed">
              A hospital management dashboard designed to help doctors, administrators, and staff monitor key hospital metrics in real time.
            </p>
          </div>
          <div className="p-5 rounded-xl bg-[#0F1929] border border-[rgba(36,210,230,0.18)] space-y-2">
            <span className="text-[#4b9b6e] font-bold block uppercase">Core Design Solution</span>
            <p className="text-[#C9D7E4] leading-relaxed">
              Designed a clean, data-focused interface to streamline patient management and scheduling in one unified view.
            </p>
          </div>
        </div>
      </section>

      {/* 04 & 05. Visual Identity, Typography and Colour System */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3">
          <span className="text-xs font-mono text-[#60a5fa] border border-[#60a5fa]/30 px-2 py-0.5 rounded">04 & 05</span>
          <h2 className="text-2xl font-bold tracking-tight">Visual Identity & Style Guide</h2>
        </div>
        <div className="space-y-4">
          <p className="text-sm text-[#C9D7E4] leading-relaxed">
            The design system is anchored in geometric <strong className="text-[#F1F6FA]">Poppins</strong> typography and an intentional healthcare palette balancing trust, positive status, and alertness:
          </p>
          <div className="rounded-2xl overflow-hidden border border-[rgba(36,210,230,0.18)] bg-[#0F1929]">
            <img
              src="/images/projects/healytics/healytics_style_guide.webp"
              alt="Healytics Style Guide: Poppins Typography, #2563EB Primary Blue, #4B9B6E Green, #CD5C5C Alert Red, #6F6F6F Dark Gray"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* 06 & 07. Dashboard Interface & Key Interface Elements */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3">
          <span className="text-xs font-mono text-[#60a5fa] border border-[#60a5fa]/30 px-2 py-0.5 rounded">06 & 07</span>
          <h2 className="text-2xl font-bold tracking-tight">Dashboard Interface & Key Elements</h2>
        </div>
        <div className="space-y-4">
          <p className="text-sm text-[#C9D7E4] leading-relaxed">
            The full-width desktop dashboard organizes high-priority metrics into a scannable grid: key metric counters at the top, comparative patient statistics in the center, and a live appointment calendar with patient details on the right:
          </p>
          <div className="rounded-2xl overflow-hidden border border-[rgba(36,210,230,0.18)] bg-[#0F1929] shadow-2xl">
            <img
              src="/images/projects/healytics/healytics_dashboard_main.webp"
              alt="Healytics Medical Dashboard: Dr. Vikram, Total Patients, Appointments, Doctors on Duty, Patient Statistics, Live Appointment Queue"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* 08. Design Decisions */}
      <section className="space-y-6 border-t border-[rgba(36,210,230,0.16)] pt-8">
        <div className="flex items-center space-x-3">
          <span className="text-xs font-mono text-[#60a5fa] border border-[#60a5fa]/30 px-2 py-0.5 rounded">08</span>
          <h2 className="text-2xl font-bold tracking-tight">Key Design Decisions</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-sans">
          <div className="p-5 rounded-2xl bg-[#0F1929] border border-[rgba(36,210,230,0.18)] space-y-2">
            <h4 className="font-bold text-[#F1F6FA] text-sm flex items-center space-x-2">
              <span className="text-[#2563eb]">✦</span>
              <span>1. Single-Screen Scannability</span>
            </h4>
            <p className="text-[#8EA4B8] leading-relaxed">
              Placed all mission-critical data—total patients, scheduled surgeries, upcoming consults—above the fold to eliminate unnecessary scrolling during rapid clinical consultations.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#0F1929] border border-[rgba(36,210,230,0.18)] space-y-2">
            <h4 className="font-bold text-[#F1F6FA] text-sm flex items-center space-x-2">
              <span className="text-[#4b9b6e]">✦</span>
              <span>2. High-Contrast Status Colors</span>
            </h4>
            <p className="text-[#8EA4B8] leading-relaxed">
              Utilized #2563EB for primary brand trust, #4B9B6E for positive patient flow updates, and #CD5C5C strictly for urgent appointment alerts and surgical schedules.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#0F1929] border border-[rgba(36,210,230,0.18)] space-y-2">
            <h4 className="font-bold text-[#F1F6FA] text-sm flex items-center space-x-2">
              <span className="text-[#60a5fa]">✦</span>
              <span>3. Poppins Typography Hierarchy</span>
            </h4>
            <p className="text-[#8EA4B8] leading-relaxed">
              Strictly budgeted font sizes (36px heading, 18px title, 14px body, 12px sub-body) to maintain clear visual cadence between patient names, room numbers, and clinical times.
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}
