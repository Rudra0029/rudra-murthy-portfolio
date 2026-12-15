'use client';

import React, { useRef } from 'react';
import { Layers, Sparkles, Terminal, PenTool, Image as ImageIcon } from 'lucide-react';
import { useSectionReveal } from '../lib/motion';

export default function CreativeToolkit() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  const tools = [
    {
      name: 'Figma',
      category: 'Primary Interface Tool',
      tag: 'UI/UX Design & Prototyping',
      desc: 'Variables, auto-layout architecture, design tokens, interactive component states, and responsive design systems.',
      icon: Layers,
      highlight: 'Design Systems & Specs'
    },
    {
      name: 'Adobe Illustrator',
      category: 'Vector Graphics',
      tag: 'Iconography & Brand Identity',
      desc: 'Precision bezier curve drafting, custom vector icons, marketing infographics, and editorial asset creation.',
      icon: PenTool,
      highlight: 'Scalable Vectors & Identity'
    },
    {
      name: 'Adobe Photoshop',
      category: 'Digital Imaging',
      tag: 'Asset Post-Production',
      desc: 'Advanced raster manipulation, color grading, texture treatment, and high-fidelity product mockup compositing.',
      icon: ImageIcon,
      highlight: 'Editorial Visuals & Textures'
    },
    {
      name: 'Replit',
      category: 'Rapid Prototyping',
      tag: 'Code-Level Validation',
      desc: 'Spinning up live interactive code sandboxes to test real-world component ergonomics and responsive constraints.',
      icon: Terminal,
      highlight: 'Interactive Sandboxing'
    },
    {
      name: 'AI-Assisted Creative Tools',
      category: 'AI Acceleration',
      tag: 'Prompt Engineering & Ideation',
      desc: 'Leveraging AI intelligence for synthetic user research, copy drafting, edge-case generation, and rapid conceptualization.',
      icon: Sparkles,
      highlight: 'Discovery & Synthesis Velocity'
    }
  ];

  return (
    <section id="toolkit" ref={sectionRef} className="py-16 sm:py-24 lg:py-28 border-t border-[rgba(36,210,230,0.16)] relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12 sm:space-y-16">
        {/* Section Header */}
        <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8">
          <div className="space-y-3">
            <div data-reveal="eyebrow" className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-[#24D2E6]" />
              <span className="text-xs font-mono uppercase tracking-widest text-[#24D2E6]">
                CREATIVE TOOLKIT // SOFTWARE &amp; WORKFLOWS
              </span>
            </div>
            <div className="overflow-hidden">
              <h2
                data-reveal="mask"
                className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F1F6FA]"
              >
                Tools of the Craft
              </h2>
            </div>
          </div>

          <p data-reveal="item" className="text-sm sm:text-base text-[#8EA4B8] max-w-md leading-relaxed">
            The specialized toolset I rely on every day to transform ambiguous user problems into tested, shippable digital products.
          </p>
          <span data-reveal="divider" aria-hidden="true" className="absolute bottom-0 left-0 right-0 h-px bg-[rgba(36,210,230,0.16)]" />
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => {
            const Icon = tool.icon;

            return (
              <div key={tool.name} data-reveal="item" className="h-full">
                <div
                  className="group h-full p-7 rounded-3xl bg-[rgba(15,25,41,0.76)] backdrop-blur-md border border-[rgba(36,210,230,0.16)] hover:border-[#24D2E6] hover:bg-[#16243B]/90 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-xl bg-[#16243B] border border-[rgba(36,210,230,0.22)] flex items-center justify-center text-[#24D2E6] group-hover:scale-105 transition-transform">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#F1F6FA] px-2.5 py-1 rounded bg-[#2563EB]/20 border border-[#3B82F6]/40">
                        {tool.highlight}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <div className="text-[11px] font-mono text-[#24D2E6]">{tool.category}</div>
                      <h3 className="text-xl font-bold text-[#F1F6FA]">{tool.name}</h3>
                      <div className="text-xs font-medium text-[#8EA4B8]">{tool.tag}</div>
                    </div>

                    <p className="text-xs text-[#C9D7E4] leading-relaxed pt-1">
                      {tool.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[rgba(36,210,230,0.14)] flex items-center justify-between text-[11px] font-mono text-[#8EA4B8]">
                    <span>Daily Production Stack</span>
                    <span className="text-[#24D2E6]">Active Workflow</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
