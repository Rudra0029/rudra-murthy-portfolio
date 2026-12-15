'use client';

import React, { useState, useEffect } from 'react';
import { Layers, MousePointer2, Move, Sliders, Maximize2, ShieldCheck, Eye, Sparkles } from 'lucide-react';

interface SelectedNodeInfo {
  name: string;
  type: string;
  dimensions: string;
  layout: string;
  fill: string;
  stroke: string;
  radius: string;
  typography: string;
}

export default function InteractiveDesignCanvas() {
  const [activeTab, setActiveTab] = useState<'hifi' | 'wireframe' | 'tokens' | 'tokens_flow'>('hifi');
  const [coordinates, setCoordinates] = useState({ x: 428, y: 196 });
  const [selectedNode, setSelectedNode] = useState<SelectedNodeInfo>({
    name: 'Primary_CTA_Container',
    type: 'Auto-Layout Frame',
    dimensions: 'w: 240px × h: 56px',
    layout: 'Flex / Gap: 12px / Hug',
    fill: '#19B5C8 (Aqua Splash)',
    stroke: '1px solid rgba(36,210,230,0.4)',
    radius: '12px',
    typography: 'Plus Jakarta Sans Bold 14px'
  });
  const [gridVisible, setGridVisible] = useState(true);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(e.clientX - rect.left);
    const y = Math.round(e.clientY - rect.top);
    setCoordinates({ x, y });
  };

  const selectNode = (name: string, info: Partial<SelectedNodeInfo>) => {
    setSelectedNode({
      name,
      type: info.type || 'Component Frame',
      dimensions: info.dimensions || 'w: Auto × h: Auto',
      layout: info.layout || 'Flex-Col / Padding: 16px',
      fill: info.fill || '#0F1929',
      stroke: info.stroke || '1px rgba(36,210,230,0.16)',
      radius: info.radius || '8px',
      typography: info.typography || 'Inter Medium 13px'
    });
  };

  return (
    <div 
      className="relative w-full rounded-2xl bg-[#070D17] border border-[rgba(36,210,230,0.2)] shadow-2xl overflow-hidden select-none font-sans"
      onMouseMove={handleMouseMove}
    >
      {/* Figma-Inspired Canvas Header Toolbar */}
      <div className="flex flex-wrap items-center justify-between px-3.5 py-2.5 bg-[#0F1929] border-b border-[rgba(36,210,230,0.16)] text-xs">
        <div className="flex items-center space-x-3">
          {/* Breadcrumb layer */}
          <div className="flex items-center space-x-1.5 text-[#8EA4B8] font-mono text-[11px]">
            <span className="text-[#24D2E6] font-semibold">rudra.design</span>
            <span>/</span>
            <span className="text-[#F1F6FA] font-medium">Digital Product Canvas</span>
            <span>/</span>
            <span className="px-1.5 py-0.5 rounded bg-[#16243B] text-[10px] text-[#C9D7E4]">v4.6.0</span>
          </div>
        </div>

        {/* View Switchers */}
        <div className="flex items-center space-x-1 bg-[#070D17] p-1 rounded-lg border border-[rgba(36,210,230,0.18)] my-1 sm:my-0">
          <button
            onClick={() => setActiveTab('hifi')}
            className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
              activeTab === 'hifi'
                ? 'bg-[#16243B] text-[#24D2E6] shadow'
                : 'text-[#8EA4B8] hover:text-[#F1F6FA]'
            }`}
          >
            Hi-Fi Interface
          </button>
          <button
            onClick={() => setActiveTab('wireframe')}
            className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
              activeTab === 'wireframe'
                ? 'bg-[#16243B] text-[#24D2E6] shadow'
                : 'text-[#8EA4B8] hover:text-[#F1F6FA]'
            }`}
          >
            Wireframe Specs
          </button>
          <button
            onClick={() => setActiveTab('tokens')}
            className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
              activeTab === 'tokens'
                ? 'bg-[#16243B] text-[#24D2E6] shadow'
                : 'text-[#8EA4B8] hover:text-[#F1F6FA]'
            }`}
          >
            Design Tokens
          </button>
        </div>

        {/* Grid toggle & Live coordinates */}
        <div className="hidden lg:flex items-center space-x-3 text-[11px] font-mono text-[#8EA4B8]">
          <button
            onClick={() => setGridVisible(!gridVisible)}
            className={`px-2 py-0.5 rounded border text-[10px] transition-colors ${
              gridVisible
                ? 'border-[#19B5C8]/40 text-[#24D2E6] bg-[#19B5C8]/10'
                : 'border-[rgba(36,210,230,0.16)] text-[#8EA4B8]'
            }`}
          >
            {gridVisible ? 'Grid: ON' : 'Grid: OFF'}
          </button>
          <div className="text-[#8EA4B8]">
            X: <span className="text-[#24D2E6]">{coordinates.x}</span> Y:{' '}
            <span className="text-[#24D2E6]">{coordinates.y}</span>
          </div>
        </div>
      </div>

      {/* Main Canvas Area */}
      <div className="relative min-h-[420px] sm:min-h-[460px] p-4 sm:p-6 bg-[#070D17] overflow-hidden flex flex-col justify-between">
        {/* Subtle Architectural Grid Pattern */}
        {gridVisible && (
          <div 
            className="absolute inset-0 pointer-events-none opacity-25"
            style={{
              backgroundImage: 'linear-gradient(to right, rgba(36,210,230,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(36,210,230,0.14) 1px, transparent 1px)',
              backgroundSize: '24px 24px'
            }}
          />
        )}

        {/* Floating Design Studio Cursor Tag */}
        <div 
          className="absolute z-30 pointer-events-none hidden sm:flex items-center space-x-1.5 transition-all duration-75"
          style={{ 
            left: `${Math.min(Math.max(coordinates.x - 10, 20), 480)}px`, 
            top: `${Math.min(Math.max(coordinates.y - 10, 20), 380)}px` 
          }}
        >
          <MousePointer2 className="w-4 h-4 text-[#24D2E6] fill-[#19B5C8] filter drop-shadow" />
          <span className="px-2 py-0.5 rounded bg-[#19B5C8] text-[#070D17] font-mono text-[9px] font-bold shadow-md">
            Rudra (Designer)
          </span>
        </div>

        {/* View Mode 1: High-Fidelity Interactive Layout */}
        {activeTab === 'hifi' && (
          <div className="relative z-10 space-y-4">
            {/* Top Simulated App Navigation Element with selection box */}
            <div 
              onClick={() => selectNode('App_Navigation_Bar', {
                type: 'Header Shell',
                dimensions: 'w: 100% × h: 64px',
                layout: 'Flex / Space-Between / Hug',
                fill: '#0F1929 (75% Blur)',
                stroke: '1px rgba(36,210,230,0.16)',
                radius: '14px',
                typography: 'Plus Jakarta Sans 12px'
              })}
              className="relative group p-3 sm:p-4 rounded-xl bg-[#0F1929]/90 border border-[rgba(36,210,230,0.2)] cursor-pointer hover:border-[#24D2E6] transition-all"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-[#19B5C8] text-[#070D17] flex items-center justify-center font-bold text-xs">
                    RM
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#F1F6FA] flex items-center space-x-1.5">
                      <span>DocuFindr Pre-Denial Core</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#19B5C8]"></span>
                    </div>
                    <div className="text-[10px] text-[#8EA4B8] font-mono">DME Provider & Specialty Clinic Platform</div>
                  </div>
                </div>

                <div className="hidden sm:flex items-center space-x-2">
                  <span className="px-2 py-1 rounded bg-[#16243B] text-[#8EA4B8] text-[11px] font-mono">
                    Prior Auth Engine
                  </span>
                  <span className="px-2 py-1 rounded bg-[#19B5C8]/15 border border-[#19B5C8]/30 text-[#24D2E6] text-[11px] font-mono font-medium">
                    Audit Clean
                  </span>
                </div>
              </div>

              {/* Hover selection bounding box */}
              <div className="absolute -top-2.5 right-3 text-[9px] font-mono bg-[#19B5C8] text-[#070D17] px-1.5 py-0.2 rounded opacity-0 group-hover:opacity-100 transition-opacity font-bold">
                w: Auto × h: 64
              </div>
            </div>

            {/* Middle Product Cards Simulation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {/* Card 1: Healthcare Rule Engine */}
              <div 
                onClick={() => selectNode('HCPCS_Validation_Card', {
                  name: 'HCPCS_Validation_Card',
                  type: 'Interactive Audit Module',
                  dimensions: 'w: 50% × h: 180px',
                  layout: 'Vertical Auto-Layout / 16px Padding',
                  fill: '#0F1929',
                  stroke: '1px solid rgba(36,210,230,0.16)',
                  radius: '12px',
                  typography: 'Inter Bold 14px / Body 12px'
                })}
                className="group relative p-4 rounded-xl bg-[#0F1929] border border-[rgba(36,210,230,0.18)] hover:border-[#24D2E6] transition-all cursor-pointer space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-[#F1F6FA] bg-[#2563EB]/35 px-2 py-0.5 rounded border border-[#3B82F6]/50">
                    Flagged: 3 Inconsistencies
                  </span>
                  <span className="text-[10px] font-mono text-[#8EA4B8]">Audit: Batch #904</span>
                </div>
                <h4 className="text-xs font-bold text-[#F1F6FA] group-hover:text-[#24D2E6] transition-colors">
                  Missing Field & Date Conflict Prevention
                </h4>
                <p className="text-[11px] text-[#8EA4B8] line-clamp-2">
                  Proactively flags missing Certificate of Medical Necessity (CMN) physician signatures and prescription date drift before billing.
                </p>
                <div className="pt-2 flex items-center justify-between border-t border-[rgba(36,210,230,0.14)] text-[10px] font-mono">
                  <span className="text-[#8EA4B8]">Target: DME Suppliers</span>
                  <span className="text-[#24D2E6]">Inline Fix Available →</span>
                </div>

                {/* Selection boundary tag */}
                <div className="absolute -bottom-2 right-2 text-[9px] font-mono bg-[#16243B] text-[#8EA4B8] px-1.5 rounded border border-[rgba(36,210,230,0.2)] opacity-0 group-hover:opacity-100 transition-opacity">
                  Auto-Layout: Col (12)
                </div>
              </div>

              {/* Card 2: Trippo AI Itinerary Engine */}
              <div 
                onClick={() => selectNode('Trippo_AI_Planner_Card', {
                  name: 'Trippo_AI_Planner_Card',
                  type: 'Mobile Responsive Container',
                  dimensions: 'w: 50% × h: 180px',
                  layout: 'Vertical Auto-Layout / 16px Padding',
                  fill: '#0F1929',
                  stroke: '1px solid rgba(36,210,230,0.16)',
                  radius: '12px',
                  typography: 'Poppins Semibold 14px / Body 11px'
                })}
                className="group relative p-4 rounded-xl bg-[#0F1929] border border-[rgba(36,210,230,0.18)] hover:border-[#24D2E6] transition-all cursor-pointer space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-[#24D2E6] bg-[#19B5C8]/15 px-2 py-0.5 rounded border border-[#19B5C8]/30">
                    Trippo AI Architecture
                  </span>
                  <span className="text-[10px] font-mono text-[#8EA4B8]">12+ Hi-Fi Views</span>
                </div>
                <h4 className="text-xs font-bold text-[#F1F6FA] group-hover:text-[#24D2E6] transition-colors font-['Poppins',sans-serif]">
                  AI Journey Planning & Unified Itinerary
                </h4>
                <p className="text-[11px] text-[#8EA4B8] line-clamp-2">
                  Consolidates fragmented flight passes, hotel confirmations, and day-by-day transit navigation into one offline-first mobile vault.
                </p>
                <div className="pt-2 flex items-center justify-between border-t border-[rgba(36,210,230,0.14)] text-[10px] font-mono">
                  <span className="text-[#8EA4B8]">Design System: Poppins</span>
                  <span className="text-[#24D2E6]">Interactive Prototype →</span>
                </div>

                {/* Selection boundary tag */}
                <div className="absolute -bottom-2 right-2 text-[9px] font-mono bg-[#16243B] text-[#8EA4B8] px-1.5 rounded border border-[rgba(36,210,230,0.2)] opacity-0 group-hover:opacity-100 transition-opacity">
                  Auto-Layout: Col (12)
                </div>
              </div>
            </div>
          </div>
        )}

        {/* View Mode 2: Wireframe & Blueprint Specs */}
        {activeTab === 'wireframe' && (
          <div className="relative z-10 space-y-4 font-mono text-xs">
            <div className="p-4 rounded-xl border border-dashed border-[#19B5C8]/50 bg-[#0F1929] space-y-3">
              <div className="flex items-center justify-between text-[#24D2E6] text-[11px]">
                <span>FRAME: ARCHITECTURE_WIREFRAME_V2</span>
                <span>LAYOUT: 12-COL EDITORIAL GRID</span>
              </div>
              
              <div className="grid grid-cols-3 gap-2">
                <div className="h-16 border border-dashed border-[rgba(36,210,230,0.28)] rounded flex items-center justify-center text-[#8EA4B8] text-[10px]">
                  [ RESEARCH & DISCOVERY ]
                </div>
                <div className="h-16 border border-dashed border-[rgba(36,210,230,0.28)] rounded flex items-center justify-center text-[#8EA4B8] text-[10px]">
                  [ IA & USER FLOWS ]
                </div>
                <div className="h-16 border border-dashed border-[#24D2E6] bg-[#19B5C8]/10 rounded flex items-center justify-center text-[#24D2E6] text-[10px] font-semibold">
                  [ PROTOTYPE & TEST ]
                </div>
              </div>

              <div className="p-3 bg-[#070D17] rounded border border-[rgba(36,210,230,0.16)] text-[#8EA4B8] text-[11px] space-y-1">
                <div>• User Interview Synthesis: 5 Competitors Benchmarked (Wanderlog, TripIt, Roadtrippers)</div>
                <div>• Information Architecture: Dual-track navigation for DME Suppliers & Specialty Clinics</div>
                <div>• Accessibility Baseline: WCAG 2.1 AA Contrast Ratios (Minimum 4.5:1 text, 3:1 controls)</div>
              </div>
            </div>
          </div>
        )}

        {/* View Mode 3: Design Tokens & Palette */}
        {activeTab === 'tokens' && (
          <div className="relative z-10 space-y-4 font-mono text-xs">
            <div className="p-4 rounded-xl bg-[#0F1929] border border-[rgba(36,210,230,0.18)] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[#F1F6FA] font-bold text-xs">Core Design Tokens</span>
                <span className="text-[#24D2E6] text-[11px]">Rudra Design System</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="p-2.5 rounded bg-[#070D17] border border-[rgba(36,210,230,0.18)]">
                  <div className="w-full h-8 rounded bg-[#070D17] border border-[rgba(36,210,230,0.28)] mb-1.5" />
                  <div className="text-[#F1F6FA] font-bold text-[10px]">bg-primary</div>
                  <div className="text-[#8EA4B8] text-[9px]">#070D17</div>
                </div>
                <div className="p-2.5 rounded bg-[#0F1929] border border-[rgba(36,210,230,0.18)]">
                  <div className="w-full h-8 rounded bg-[#0F1929] border border-[rgba(36,210,230,0.28)] mb-1.5" />
                  <div className="text-[#F1F6FA] font-bold text-[10px]">bg-surface</div>
                  <div className="text-[#8EA4B8] text-[9px]">#0F1929</div>
                </div>
                <div className="p-2.5 rounded bg-[#16243B] border border-[rgba(36,210,230,0.18)]">
                  <div className="w-full h-8 rounded bg-[#19B5C8] mb-1.5" />
                  <div className="text-[#24D2E6] font-bold text-[10px]">aqua-splash</div>
                  <div className="text-[#8EA4B8] text-[9px]">#19B5C8</div>
                </div>
                <div className="p-2.5 rounded bg-[#16243B] border border-[rgba(37,99,235,0.35)]">
                  <div className="w-full h-8 rounded bg-[#2563EB] mb-1.5" />
                  <div className="text-[#F1F6FA] font-bold text-[10px]">diode-blue</div>
                  <div className="text-[#8EA4B8] text-[9px]">#2563EB</div>
                </div>
              </div>

              <div className="pt-2 border-t border-[rgba(36,210,230,0.14)] flex justify-between text-[10px] text-[#8EA4B8]">
                <span>Typography: Plus Jakarta Sans / Poppins / Mono</span>
                <span>Radius Tokens: 8px / 12px / 20px / 999px</span>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Property Inspector Drawer (Interactive Figma Style) */}
        <div className="relative z-10 mt-4 p-3 bg-[#0F1929] rounded-xl border border-[rgba(36,210,230,0.18)] flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-[#19B5C8]"></span>
            <span className="text-[#8EA4B8]">Selected Layer:</span>
            <span className="text-[#F1F6FA] font-bold">{selectedNode.name}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[#8EA4B8] text-[10px]">
            <div>Dimensions: <span className="text-[#C9D7E4]">{selectedNode.dimensions}</span></div>
            <div>Fill: <span className="text-[#C9D7E4]">{selectedNode.fill}</span></div>
            <div>Radius: <span className="text-[#C9D7E4]">{selectedNode.radius}</span></div>
            <div className="hidden sm:inline">Type: <span className="text-[#24D2E6]">{selectedNode.type}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
