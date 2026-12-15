'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowLeft, CheckCircle2, AlertTriangle, Layers, Sparkles, ShieldAlert, Cpu } from 'lucide-react';
import Link from 'next/link';

interface DocuFindrContentProps {
  onBack?: () => void;
  isStandalonePage?: boolean;
}

export default function DocuFindrContent({ onBack, isStandalonePage = false }: DocuFindrContentProps) {
  return (
    <article className="max-w-5xl mx-auto px-5 sm:px-8 py-8 sm:py-12 text-[#F1F6FA] font-sans space-y-12 sm:space-y-16 overflow-x-clip">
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
              CASE STUDY // 01
            </span>
            <span className="text-xs font-mono text-[#8EA4B8]">
              Healthcare SaaS / Web Product Design / AI-Assisted Design
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#F1F6FA] leading-tight">
            DocuFindr — AI-Assisted Pre-Denial Validation Platform
          </h1>

          <p className="text-base sm:text-xl text-[#8EA4B8] max-w-3xl leading-relaxed">
            Designing an AI-assisted pre-denial validation and healthcare automation platform for providers, streamlining document management and prior authorization.
          </p>

          {/* Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-[rgba(36,210,230,0.14)] text-xs font-mono">
            <div>
              <span className="text-[#8EA4B8] uppercase block mb-1">My Role</span>
              <span className="text-[#F1F6FA] font-semibold">UI/UX Designer</span>
            </div>
            <div>
              <span className="text-[#8EA4B8] uppercase block mb-1">Company</span>
              <span className="text-[#F1F6FA] font-semibold">10Decoders</span>
            </div>
            <div>
              <span className="text-[#8EA4B8] uppercase block mb-1">Target Audiences</span>
              <span className="text-[#F1F6FA]">DME Suppliers & Clinics</span>
            </div>
            <div>
              <span className="text-[#8EA4B8] uppercase block mb-1">Tools & Workflow</span>
              <span className="text-[#60a5fa]">Figma, Replit AI, ChatGPT</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Visual from Source PDF */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-mono text-[#8EA4B8]">
          <span>SOURCE ARTIFACT // HERO MOCKUP & BRAND OVERVIEW</span>
          <span className="text-[#60a5fa]">ACTUAL FIGMA ASSET</span>
        </div>
        <div className="rounded-2xl overflow-hidden border border-[rgba(36,210,230,0.18)] bg-[#0F1929] shadow-2xl">
          <img
            src="/images/projects/docufindr/docufindr_hero_mockup.webp"
            alt="DocuFindr AI-Assisted Pre-Denial Validation Platform Hero Mockup"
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-[#C9D7E4] leading-relaxed">
          <div className="md:col-span-2 space-y-4">
            <p>
              DocuFindr is a cloud-based healthcare automation ecosystem built to bridge the gap between healthcare providers and complex administrative requirements. In healthcare billing, claims frequently face severe re-filing delays due to missing clinical documentation, mismatched service dates, and incorrect coding.
            </p>
            <p>
              During my engagement at <strong className="text-[#F1F6FA]">10Decoders</strong>, I served as UI/UX Designer, focusing on restructuring the public homepage experience, clarifying the product value proposition, establishing audience-specific entry pathways, and utilizing an AI-assisted design workflow in Figma and Replit AI.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#0F1929] border border-[rgba(36,210,230,0.16)] space-y-3 text-xs">
            <span className="font-mono uppercase text-[#60a5fa] font-bold block">
              Core Project Focus
            </span>
            <ul className="space-y-2 text-[#8EA4B8]">
              <li className="flex items-start space-x-2">
                <span className="text-[#60a5fa] mt-0.5">✓</span>
                <span>Clarifying the value proposition from jargon</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-[#60a5fa] mt-0.5">✓</span>
                <span>Audience bifurcation: DME Suppliers vs Clinics</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-[#60a5fa] mt-0.5">✓</span>
                <span>Simplifying Prior Authorization workflows</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-[#60a5fa] mt-0.5">✓</span>
                <span>Responsive prototyping in Replit AI</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 02. About DocuFindr */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3">
          <span className="text-xs font-mono text-[#60a5fa] border border-[#60a5fa]/30 px-2 py-0.5 rounded">02</span>
          <h2 className="text-2xl font-bold tracking-tight">About DocuFindr</h2>
        </div>
        <div className="space-y-4">
          <p className="text-sm text-[#C9D7E4] leading-relaxed">
            DocuFindr simplifies document management, prior authorizations, and data validation to ensure patients receive essential care faster. The ecosystem serves three key stakeholder groups:
          </p>
          <div className="rounded-2xl overflow-hidden border border-[rgba(36,210,230,0.18)] bg-[#0F1929]">
            <img
              src="/images/projects/docufindr/docufindr_audiences.webp"
              alt="DocuFindr Audiences: DME Suppliers, Specialty Clinics, Operations"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* 03. My Role and Contributions & Evolution Disclosure */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3">
          <span className="text-xs font-mono text-[#60a5fa] border border-[#60a5fa]/30 px-2 py-0.5 rounded">03</span>
          <h2 className="text-2xl font-bold tracking-tight">My Role & Authentic Scope of Work</h2>
        </div>

        {/* Important Attribution Disclosure Card */}
        <div className="p-4 rounded-xl bg-[#0F1929] border border-[#2563eb]/40 text-xs text-[#93c5fd] flex items-start space-x-3">
          <ShieldAlert className="w-5 h-5 flex-shrink-0 text-[#60a5fa] mt-0.5" />
          <div className="space-y-1">
            <strong className="block font-semibold text-[#F1F6FA]">Project Evolution & Authenticity Disclosure</strong>
            <p>
              This case study showcases the specific UX/UI design work completed during my involvement at 10Decoders. The platform continued to evolve after my contribution. I do not represent the entire operational product as an independent solo build, nor do I display fictional live production statistics.
            </p>
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden border border-[rgba(36,210,230,0.18)] bg-[#0F1929]">
          <img
            src="/images/projects/docufindr/docufindr_contributions.webp"
            alt="DocuFindr Project Contributions: Existing Assets vs My Core Work"
            className="w-full h-auto object-cover"
          />
        </div>
      </section>

      {/* 04 & 05. Existing Experience & Design Challenges */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3">
          <span className="text-xs font-mono text-[#60a5fa] border border-[#60a5fa]/30 px-2 py-0.5 rounded">04 & 05</span>
          <h2 className="text-2xl font-bold tracking-tight">Where the Experience Needed Improvement</h2>
        </div>
        <p className="text-sm text-[#C9D7E4] leading-relaxed">
          Through internal reviews and analysis, we identified four critical friction points across the legacy presentation:
        </p>
        <div className="rounded-2xl overflow-hidden border border-[rgba(36,210,230,0.18)] bg-[#0F1929]">
          <img
            src="/images/projects/docufindr/docufindr_problems.webp"
            alt="Where Experience Needed Improvement: Unclear Value, Lack of Audience Focus, Complex Solutions, Weak Hierarchy"
            className="w-full h-auto object-cover"
          />
        </div>
      </section>

      {/* 06. Homepage Information Architecture */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3">
          <span className="text-xs font-mono text-[#60a5fa] border border-[#60a5fa]/30 px-2 py-0.5 rounded">06</span>
          <h2 className="text-2xl font-bold tracking-tight">Homepage Information Architecture (8 Stages)</h2>
        </div>
        <div className="space-y-4">
          <p className="text-sm text-[#C9D7E4] leading-relaxed">
            I restructured the homepage into an 8-stage logical progression designed to build credibility, explain the mechanism, and route users into tailored conversion funnels:
          </p>
          <div className="rounded-2xl overflow-hidden border border-[rgba(36,210,230,0.18)] bg-[#0F1929]">
            <img
              src="/images/projects/docufindr/docufindr_ia_diagram.webp"
              alt="DocuFindr Homepage Information Architecture: Hero, Value Prop, Benefits, Features, How it Works, Who We Serve, Solutions, CTA"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* 07 & 08. AI-Assisted Design Workflow */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3">
          <span className="text-xs font-mono text-[#60a5fa] border border-[#60a5fa]/30 px-2 py-0.5 rounded">07 & 08</span>
          <h2 className="text-2xl font-bold tracking-tight">AI-Assisted Design Workflow</h2>
        </div>
        <div className="space-y-4">
          <p className="text-sm text-[#C9D7E4] leading-relaxed">
            How AI tools and design decisions worked together throughout the project to deliver an exceptional, data-driven experience:
          </p>
          <div className="rounded-2xl overflow-hidden border border-[rgba(36,210,230,0.18)] bg-[#0F1929]">
            <img
              src="/images/projects/docufindr/docufindr_ai_workflow.webp"
              alt="AI-Assisted Design Workflow: Foundation, Design Exploration, Design Decisions, Design & Iteration, Final Product in Replit AI"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* 09. Final Design Showcase */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3">
          <span className="text-xs font-mono text-[#60a5fa] border border-[#60a5fa]/30 px-2 py-0.5 rounded">09</span>
          <h2 className="text-2xl font-bold tracking-tight">Final Design Showcase</h2>
        </div>
        <div className="space-y-4">
          <p className="text-sm text-[#C9D7E4] leading-relaxed">
            The final visual interface incorporates responsive layout modules, clear healthcare workflow diagrams, and audience-tailored feature sets:
          </p>
          <div className="rounded-2xl overflow-hidden border border-[rgba(36,210,230,0.18)] bg-[#0F1929] shadow-2xl">
            <img
              src="/images/projects/docufindr/docufindr_final_screens.webp"
              alt="DocuFindr Final Screen Designs: AI Automation for Healthcare Workflows and Order Validation"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* 10. Key Takeaways */}
      <section className="space-y-6 border-t border-[rgba(36,210,230,0.16)] pt-8">
        <div className="flex items-center space-x-3">
          <span className="text-xs font-mono text-[#60a5fa] border border-[#60a5fa]/30 px-2 py-0.5 rounded">10</span>
          <h2 className="text-2xl font-bold tracking-tight">Key Takeaways</h2>
        </div>
        <div className="space-y-6">
          <div className="rounded-2xl overflow-hidden border border-[rgba(36,210,230,0.18)] bg-[#0F1929]">
            <img
              src="/images/projects/docufindr/docufindr_takeaways.webp"
              alt="DocuFindr Key Takeaways: AI-Assisted Design, IA, Healthcare SaaS Design, Product Thinking, Design Thinking"
              className="w-full h-auto object-cover"
            />
          </div>

          <blockquote className="p-6 rounded-2xl bg-[#0F1929] border-l-4 border-[#24D2E6] text-sm text-[#F1F6FA] italic font-medium leading-relaxed">
            "This project strengthened my ability to combine AI-assisted workflows, information architecture, and product thinking to create clear, scalable, and user-centered healthcare experiences."
            <span className="block not-italic text-xs font-mono text-[#60a5fa] mt-2 font-bold">— Rudra Murthy, UI/UX Designer</span>
          </blockquote>
        </div>
      </section>
    </article>
  );
}
