'use client';

import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProjectGallery from '../components/ProjectGallery';
import About from '../components/About';
import Philosophy from '../components/Philosophy';
import Skills from '../components/Skills';
import ExperienceTimeline from '../components/ExperienceTimeline';
import CreativeToolkit from '../components/CreativeToolkit';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import CaseStudyModal from '../components/CaseStudyModal';
import ScrollToTop from '../components/ScrollToTop';

export default function Home() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-transparent text-[#F1F6FA] selection:bg-[#19B5C8] selection:text-[#070D17] relative z-10 overflow-x-clip font-sans">
      {/* Global Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="relative z-10 bg-transparent">
        <Hero />
        <ProjectGallery onSelectProject={(id) => setSelectedProjectId(id)} />
        <About />
        <Philosophy />
        <Skills />
        <ExperienceTimeline />
        <CreativeToolkit />
        <Contact />
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Floating Scroll-to-Top Control */}
      <ScrollToTop />

      {/* In-Context Interactive Case Study Modal */}
      <CaseStudyModal
        projectId={selectedProjectId}
        onClose={() => setSelectedProjectId(null)}
      />
    </div>
  );
}
