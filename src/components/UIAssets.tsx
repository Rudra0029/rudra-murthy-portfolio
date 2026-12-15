import React from 'react';

/**
 * DocuFindr High-Fidelity Healthcare SaaS Dashboard Mockup
 * Shows the pre-denial validation engine: missing fields, mismatched dates, HCPCS codes
 */
export function DocuFindrDashboardMockup({ className = '' }: { className?: string }) {
  return (
    <div className={`relative bg-[#0F1929] border border-[rgba(36,210,230,0.18)] rounded-xl overflow-hidden shadow-2xl font-sans text-xs text-[#F1F6FA] ${className}`}>
      {/* Top Figma / App Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#070D17] border-b border-[rgba(36,210,230,0.16)]">
        <div className="flex items-center space-x-2">
          <div className="flex space-x-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#16243B]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#16243B]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#16243B]" />
          </div>
          <span className="text-[11px] font-mono text-[#8EA4B8] ml-2">docufindr.app/claims/pre-denial-audit</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="px-2 py-0.5 rounded bg-[#19B5C8]/15 border border-[#19B5C8]/30 text-[#24D2E6] text-[10px] font-mono font-medium">
            LIVE ENGINE
          </span>
          <span className="text-[#8EA4B8] text-[10px] font-mono">DME Supplier View</span>
        </div>
      </div>

      {/* Main SaaS Window */}
      <div className="p-4 sm:p-6 space-y-4">
        {/* Metric bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 bg-[#16243B] rounded-lg border border-[rgba(36,210,230,0.16)]">
            <div className="text-[10px] uppercase font-mono text-[#8EA4B8]">Claims In Queue</div>
            <div className="text-xl font-bold text-[#F1F6FA] mt-0.5">142</div>
            <div className="text-[10px] text-[#8EA4B8] mt-0.5">Pre-submission stage</div>
          </div>
          <div className="p-3 bg-[#16243B] rounded-lg border border-[#3B82F6]/40">
            <div className="text-[10px] uppercase font-mono text-[#F1F6FA] flex items-center justify-between">
              <span>HCPCS Mismatches</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] animate-ping" />
            </div>
            <div className="text-xl font-bold text-[#F1F6FA] mt-0.5">18</div>
            <div className="text-[10px] text-[#8EA4B8] mt-0.5">Needs code alignment</div>
          </div>
          <div className="p-3 bg-[#16243B] rounded-lg border border-[#ffb020]/30">
            <div className="text-[10px] uppercase font-mono text-[#ffb020]">Missing Fields</div>
            <div className="text-xl font-bold text-[#ffb020] mt-0.5">27</div>
            <div className="text-[10px] text-[#ffb020]/80 mt-0.5">Signatures & Rx dates</div>
          </div>
          <div className="p-3 bg-[#16243B] rounded-lg border border-[#19B5C8]/35">
            <div className="text-[10px] uppercase font-mono text-[#24D2E6]">Ready For Payer</div>
            <div className="text-xl font-bold text-[#24D2E6] mt-0.5">97</div>
            <div className="text-[10px] text-[#24D2E6]/80 mt-0.5">100% verified clean</div>
          </div>
        </div>

        {/* Audit Table Preview */}
        <div className="bg-[#070D17]/75 rounded-lg border border-[rgba(36,210,230,0.18)] overflow-hidden">
          <div className="px-3.5 py-2.5 bg-[#16243B] border-b border-[rgba(36,210,230,0.16)] flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#F1F6FA] uppercase tracking-wider font-mono">
              Pre-Denial Audit Stream
            </span>
            <span className="text-[10px] text-[#8EA4B8] font-mono">Filtered: All DME Categories</span>
          </div>

          <div className="divide-y divide-[rgba(36,210,230,0.12)]">
            {/* Row 1: HCPCS Issue */}
            <div className="p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#16243B]/60 transition-colors">
              <div className="space-y-0.5">
                <div className="flex items-center space-x-2">
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-[#2563EB]/35 text-[#F1F6FA] border border-[#3B82F6]/50">
                    CODE MISMATCH
                  </span>
                  <span className="font-medium text-[#F1F6FA] text-[12px]">Claim #CLM-89241 — Standard Power Wheelchair</span>
                </div>
                <div className="text-[11px] text-[#8EA4B8]">
                  HCPCS billed: <code className="text-[#F1F6FA] bg-[#2563EB]/30 px-1 py-0.5 rounded">K0001</code> | Clinical record specifies motorized tilt: <code className="text-[#24D2E6] bg-[#0F1929] px-1 py-0.5 rounded">K0004</code>
                </div>
              </div>
              <div className="flex items-center space-x-2 self-end sm:self-center">
                <span className="text-[10px] font-mono text-[#8EA4B8]">High Denial Risk</span>
                <span className="px-2.5 py-1 rounded bg-[#19B5C8] text-[#070D17] font-semibold text-[10px] cursor-pointer hover:bg-[#24D2E6]">
                  Resolve Code
                </span>
              </div>
            </div>

            {/* Row 2: Missing Physician Signature */}
            <div className="p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#16243B]/60 transition-colors">
              <div className="space-y-0.5">
                <div className="flex items-center space-x-2">
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-[#ffb020]/15 text-[#ffb020] border border-[#ffb020]/30">
                    MISSING FIELD
                  </span>
                  <span className="font-medium text-[#F1F6FA] text-[12px]">Claim #CLM-89240 — CPAP Therapy System</span>
                </div>
                <div className="text-[11px] text-[#8EA4B8]">
                  Missing Prescribing Physician NPI & Digital Signature on Certificate of Medical Necessity (CMN)
                </div>
              </div>
              <div className="flex items-center space-x-2 self-end sm:self-center">
                <span className="text-[10px] font-mono text-[#ffb020]">Incomplete Doc</span>
                <span className="px-2.5 py-1 rounded bg-[#16243B] text-[#F1F6FA] font-medium text-[10px] hover:bg-[#1D3150]">
                  Request Sig
                </span>
              </div>
            </div>

            {/* Row 3: Mismatched Date */}
            <div className="p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#16243B]/60 transition-colors">
              <div className="space-y-0.5">
                <div className="flex items-center space-x-2">
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-[#ffb020]/15 text-[#ffb020] border border-[#ffb020]/30">
                    DATE CONFLICT
                  </span>
                  <span className="font-medium text-[#F1F6FA] text-[12px]">Claim #CLM-89238 — Oxygen Concentrator 5L</span>
                </div>
                <div className="text-[11px] text-[#8EA4B8]">
                  Delivery Date (11/04) precedes Physician Order Date (11/06) by 2 business days
                </div>
              </div>
              <div className="flex items-center space-x-2 self-end sm:self-center">
                <span className="text-[10px] font-mono text-[#ffb020]">Payer Audit Trigger</span>
                <span className="px-2.5 py-1 rounded bg-[#16243B] text-[#F1F6FA] font-medium text-[10px] hover:bg-[#1D3150]">
                  Align Dates
                </span>
              </div>
            </div>

            {/* Row 4: Clean Verified Claim */}
            <div className="p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#16243B]/60 transition-colors">
              <div className="space-y-0.5">
                <div className="flex items-center space-x-2">
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-[#19B5C8]/15 text-[#24D2E6] border border-[#19B5C8]/30">
                    VALIDATED
                  </span>
                  <span className="font-medium text-[#F1F6FA] text-[12px]">Claim #CLM-89232 — Diabetic Continuous Glucose Monitor</span>
                </div>
                <div className="text-[11px] text-[#8EA4B8]">
                  Prior Auth PA-7719-B linked • All 14 HCPCS policy requirements satisfied
                </div>
              </div>
              <div className="flex items-center space-x-2 self-end sm:self-center">
                <span className="text-[10px] font-mono text-[#24D2E6]">Ready to Batch</span>
                <span className="px-2.5 py-1 rounded bg-[#19B5C8]/15 text-[#24D2E6] border border-[#19B5C8]/30 font-medium text-[10px]">
                  ✓ Verified
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Design System annotation footer */}
        <div className="flex flex-wrap items-center justify-between pt-2 border-t border-[rgba(36,210,230,0.14)] text-[10px] font-mono text-[#8EA4B8]">
          <div className="flex items-center space-x-3">
            <span>Component: ClaimsAuditTable.tsx</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">WCAG AAA Contrast Validated</span>
          </div>
          <div className="flex items-center space-x-2 text-[#24D2E6]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#19B5C8]"></span>
            <span>Design System: DocuFindr Pro v2.4</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Trippo High-Fidelity Mobile App Mockup (Poppins typography, AI trip planning, itineraries)
 */
export function TrippoMobileMockups({ className = '' }: { className?: string }) {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 font-['Poppins',sans-serif] ${className}`}>
      {/* Mobile Screen 1: AI Prompt & Destination Discovery */}
      <div className="bg-[#0F1929] border border-[rgba(36,210,230,0.18)] rounded-3xl p-4 shadow-xl flex flex-col justify-between max-w-sm mx-auto w-full aspect-[9/18]">
        {/* Phone Notch & Status */}
        <div>
          <div className="flex justify-between items-center text-[10px] text-[#8EA4B8] font-medium px-2 pb-3">
            <span>09:41</span>
            <div className="w-16 h-4 bg-[#070D17] rounded-full mx-auto" />
            <span>5G 100%</span>
          </div>

          <div className="space-y-3 mt-2">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#24D2E6] font-semibold">AI Trip Copilot</span>
                <h4 className="text-base font-bold text-[#F1F6FA] leading-tight">Where would you like to escape?</h4>
              </div>
              <div className="w-7 h-7 rounded-full bg-[#16243B] border border-[rgba(36,210,230,0.22)] flex items-center justify-center text-[11px] font-bold text-[#F1F6FA]">
                RM
              </div>
            </div>

            {/* AI Search Prompt Box */}
            <div className="bg-[#16243B] border border-[rgba(36,210,230,0.18)] rounded-2xl p-3 space-y-2">
              <div className="text-[11px] text-[#8EA4B8] flex items-center space-x-1.5">
                <span className="text-[#24D2E6]">✨</span>
                <span>"4 days in Kyoto with tea ceremonies & serene walks"</span>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="px-2 py-0.5 bg-[#070D17] text-[#24D2E6] text-[9px] rounded-full font-medium">
                  #Culinary
                </span>
                <span className="px-2 py-0.5 bg-[#070D17] text-[#F1F6FA] text-[9px] rounded-full font-medium">
                  #SlowTravel
                </span>
                <span className="px-2 py-0.5 bg-[#070D17] text-[#F1F6FA] text-[9px] rounded-full font-medium">
                  #BudgetSmart
                </span>
              </div>
            </div>

            {/* Quick Suggestions Cards */}
            <div className="space-y-2">
              <span className="text-[11px] font-semibold text-[#F1F6FA]">Curated Recommendations</span>
              <div className="bg-[#16243B] border border-[rgba(36,210,230,0.18)] rounded-xl p-2.5 flex items-center space-x-3">
                <div className="w-12 h-12 rounded-lg bg-[#070D17] flex-shrink-0 flex items-center justify-center text-lg">
                  ⛩️
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h5 className="text-[12px] font-bold text-[#F1F6FA] truncate">Kyoto Autumn Odyssey</h5>
                    <span className="text-[10px] text-[#24D2E6] font-semibold">4.9 ★</span>
                  </div>
                  <p className="text-[10px] text-[#8EA4B8] truncate">4 Days • 12 Saved Spots • Transit Mapped</p>
                </div>
              </div>

              <div className="bg-[#16243B] border border-[rgba(36,210,230,0.18)] rounded-xl p-2.5 flex items-center space-x-3">
                <div className="w-12 h-12 rounded-lg bg-[#070D17] flex-shrink-0 flex items-center justify-center text-lg">
                  🏔️
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h5 className="text-[12px] font-bold text-[#F1F6FA] truncate">Swiss Alps Scenic Rail</h5>
                    <span className="text-[10px] text-[#24D2E6] font-semibold">4.8 ★</span>
                  </div>
                  <p className="text-[10px] text-[#8EA4B8] truncate">6 Days • Glacier Express & Zermatt</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA & Tab bar */}
        <div className="pt-2">
          <button className="w-full py-2.5 bg-[#19B5C8] text-[#070D17] font-bold text-[11px] rounded-xl shadow-lg hover:bg-[#24D2E6] transition-all">
            Generate Custom Itinerary
          </button>
        </div>
      </div>

      {/* Mobile Screen 2: Day-by-Day Interactive Itinerary */}
      <div className="bg-[#0F1929] border border-[rgba(36,210,230,0.18)] rounded-3xl p-4 shadow-xl flex flex-col justify-between max-w-sm mx-auto w-full aspect-[9/18]">
        <div>
          <div className="flex justify-between items-center text-[10px] text-[#8EA4B8] font-medium px-2 pb-3">
            <span>09:42</span>
            <div className="w-16 h-4 bg-[#070D17] rounded-full mx-auto" />
            <span>5G 100%</span>
          </div>

          <div className="space-y-3 mt-1">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-[10px] text-[#8EA4B8] font-medium">Kyoto, Japan • Oct 14-18</span>
                <h4 className="text-base font-bold text-[#F1F6FA]">Day 02 Timeline</h4>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-[#16243B] border border-[rgba(36,210,230,0.25)] text-[10px] text-[#24D2E6] font-mono font-medium">
                Offline Ready
              </span>
            </div>

            {/* Timeline Events */}
            <div className="relative pl-4 border-l-2 border-[rgba(36,210,230,0.2)] space-y-3.5 my-2">
              {/* Event 1 */}
              <div className="relative group">
                <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-[#19B5C8] ring-4 ring-[#0F1929]" />
                <span className="text-[9px] font-mono text-[#24D2E6]">09:00 AM — Morning Walk</span>
                <h5 className="text-[11px] font-bold text-[#F1F6FA]">Fushimi Inari Taisha</h5>
                <p className="text-[10px] text-[#8EA4B8]">Beat the crowds at the thousand torii gates. Transit: JR Nara Line.</p>
              </div>

              {/* Event 2 */}
              <div className="relative group">
                <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-[#8EA4B8] ring-4 ring-[#0F1929]" />
                <span className="text-[9px] font-mono text-[#8EA4B8]">12:30 PM — Lunch & Sweets</span>
                <h5 className="text-[11px] font-bold text-[#F1F6FA]">Nishiki Market Culinary Walk</h5>
                <p className="text-[10px] text-[#8EA4B8]">Sample seasonal dango & matcha warabimochi. Confirmed reservation.</p>
              </div>

              {/* Event 3 */}
              <div className="relative group">
                <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-[#8EA4B8] ring-4 ring-[#0F1929]" />
                <span className="text-[9px] font-mono text-[#8EA4B8]">03:15 PM — Traditional Experience</span>
                <h5 className="text-[11px] font-bold text-[#F1F6FA]">Gion Tea Ceremony at Camellia</h5>
                <p className="text-[10px] text-[#8EA4B8]">Hosted by Master Sen. Voucher saved in Booking Vault.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Live Navigation Widget */}
        <div className="bg-[#16243B] border border-[rgba(36,210,230,0.2)] rounded-xl p-2.5 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-7 h-7 rounded-lg bg-[#19B5C8]/20 text-[#24D2E6] flex items-center justify-center font-bold text-[12px]">
              📍
            </div>
            <div>
              <div className="text-[10px] font-bold text-[#F1F6FA]">Next: Fushimi Inari</div>
              <div className="text-[9px] text-[#8EA4B8]">12 min walking distance</div>
            </div>
          </div>
          <span className="px-2 py-1 rounded bg-[#19B5C8] text-[#070D17] text-[9px] font-bold">
            Start Route
          </span>
        </div>
      </div>

      {/* Mobile Screen 3: Unified Booking & Document Vault */}
      <div className="bg-[#0F1929] border border-[rgba(36,210,230,0.18)] rounded-3xl p-4 shadow-xl flex flex-col justify-between max-w-sm mx-auto w-full aspect-[9/18]">
        <div>
          <div className="flex justify-between items-center text-[10px] text-[#8EA4B8] font-medium px-2 pb-3">
            <span>09:43</span>
            <div className="w-16 h-4 bg-[#070D17] rounded-full mx-auto" />
            <span>5G 100%</span>
          </div>

          <div className="space-y-3 mt-1">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#24D2E6] font-semibold">Zero-Friction Access</span>
                <h4 className="text-base font-bold text-[#F1F6FA]">Booking Vault</h4>
              </div>
              <span className="text-[10px] font-mono text-[#8EA4B8]">4 Docs Synced</span>
            </div>

            {/* Digital Boarding Pass Card */}
            <div className="bg-[#16243B] border border-[rgba(36,210,230,0.2)] rounded-xl p-3 space-y-2">
              <div className="flex justify-between items-center text-[10px] font-mono text-[#8EA4B8]">
                <span>ANA AIRWAYS • NH 829</span>
                <span className="text-[#24D2E6]">CONFIRMED</span>
              </div>
              <div className="flex justify-between items-center pt-1">
                <div>
                  <div className="text-lg font-bold text-[#F1F6FA] leading-none">DEL</div>
                  <div className="text-[9px] text-[#8EA4B8]">New Delhi</div>
                </div>
                <div className="text-xs text-[#24D2E6]">✈ ─────── ✈</div>
                <div className="text-right">
                  <div className="text-lg font-bold text-[#F1F6FA] leading-none">HND</div>
                  <div className="text-[9px] text-[#8EA4B8]">Tokyo Haneda</div>
                </div>
              </div>
              <div className="border-t border-dashed border-[rgba(36,210,230,0.2)] pt-2 flex justify-between items-center text-[10px]">
                <span className="font-mono text-[#F1F6FA]">Seat 14A • Gate 42</span>
                <span className="text-[10px] text-[#24D2E6] underline cursor-pointer">View Apple Wallet</span>
              </div>
            </div>

            {/* Hotel Voucher */}
            <div className="bg-[#16243B] border border-[rgba(36,210,230,0.2)] rounded-xl p-3 space-y-1.5">
              <div className="flex justify-between items-center text-[10px] font-mono text-[#8EA4B8]">
                <span>ACCOMMODATION</span>
                <span className="text-[#24D2E6]">PAID IN FULL</span>
              </div>
              <h5 className="text-[12px] font-bold text-[#F1F6FA]">The Celestine Kyoto Gion</h5>
              <p className="text-[10px] text-[#8EA4B8]">Check-in: Oct 14, 15:00 • 4 Nights • Booking #CEL-9481</p>
            </div>
          </div>
        </div>

        {/* Sync Status */}
        <div className="text-center py-2 border-t border-[rgba(36,210,230,0.14)]">
          <span className="text-[9px] font-mono text-[#8EA4B8]">
            ✓ Auto-extracted from Gmail & Apple Wallet • Offline Encrypted
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Trippo UX Research Artifact: Persona & Empathy Mapping
 */
export function TrippoResearchArtifacts() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6 font-sans">
      {/* Persona Card */}
      <div className="bg-[#0F1929] border border-[rgba(36,210,230,0.18)] rounded-xl p-5 space-y-3">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-xl bg-[#16243B] border border-[rgba(36,210,230,0.22)] flex items-center justify-center text-xl">
            🧭
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h4 className="text-sm font-bold text-[#F1F6FA]">Maya S. (28)</h4>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#2563EB]/30 text-[#F1F6FA] border border-[#3B82F6]/45">
                Primary Persona
              </span>
            </div>
            <p className="text-xs text-[#8EA4B8]">Tech Consultant & Spontaneous Solo Traveler</p>
          </div>
        </div>

        <div className="space-y-2 text-xs text-[#C9D7E4] pt-1">
          <p><strong className="text-[#F1F6FA]">Goal:</strong> Wants rich, culturally immersive itineraries without spending 40+ hours researching scattered blogs and spreadsheets.</p>
          <p><strong className="text-[#F1F6FA]">Frustration:</strong> Has 14 open tabs, scattered confirmation emails, and feels stressed when real-world timing disrupts rigid plans.</p>
          <p><strong className="text-[#F1F6FA]">Design Implication:</strong> The AI planner must provide rapid starter blueprints that are effortlessly editable on-the-go with real-time transit awareness.</p>
        </div>
      </div>

      {/* Empathy Map Card */}
      <div className="bg-[#0F1929] border border-[rgba(36,210,230,0.18)] rounded-xl p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-bold text-[#F1F6FA]">Empathy Map Matrix</h4>
          <span className="text-[10px] font-mono text-[#8EA4B8]">5 Competitor Studies & Interviews</span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <div className="p-2.5 bg-[#16243B] rounded-lg border border-[rgba(36,210,230,0.16)]">
            <span className="font-mono text-[#24D2E6] text-[10px] block mb-1">SAYS</span>
            <p className="text-[#8EA4B8]">"I just want one place where my hotel, flight, and tickets are all accessible offline."</p>
          </div>
          <div className="p-2.5 bg-[#16243B] rounded-lg border border-[rgba(36,210,230,0.16)]">
            <span className="font-mono text-[#24D2E6] text-[10px] block mb-1">THINKS</span>
            <p className="text-[#8EA4B8]">"What if I lose internet connection at the train terminal and can't find my QR voucher?"</p>
          </div>
          <div className="p-2.5 bg-[#16243B] rounded-lg border border-[rgba(36,210,230,0.16)]">
            <span className="font-mono text-[#24D2E6] text-[10px] block mb-1">DOES</span>
            <p className="text-[#8EA4B8]">Screenshots confirmation screens, pastes addresses into Apple Notes, switches back and forth.</p>
          </div>
          <div className="p-2.5 bg-[#16243B] rounded-lg border border-[rgba(36,210,230,0.16)]">
            <span className="font-mono text-[#24D2E6] text-[10px] block mb-1">FEELS</span>
            <p className="text-[#8EA4B8]">Overwhelmed by logistics prior to departure; relieved when an app simplifies the daily flow.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
