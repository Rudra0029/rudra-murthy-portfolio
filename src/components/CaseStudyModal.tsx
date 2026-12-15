'use client';

import React, { useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';
import DocuFindrContent from './DocuFindrContent';
import TrippoContent from './TrippoContent';
import HealyticsContent from './HealyticsContent';
import Link from 'next/link';

interface CaseStudyModalProps {
  projectId: string | null;
  onClose: () => void;
}

export default function CaseStudyModal({ projectId, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (projectId) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = 'auto';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [projectId, onClose]);

  if (!projectId) return null;

  const projectTitle =
    projectId === 'docufindr'
      ? 'DocuFindr Case Study'
      : projectId === 'trippo'
      ? 'Trippo Case Study'
      : 'Healytics Case Study';

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#04080F]/85 backdrop-blur-md flex justify-center p-2 sm:p-4 md:p-6 animate-fadeIn">
      <div 
        className="relative w-full max-w-5xl bg-[#070D17] border border-[rgba(36,210,230,0.22)] rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between gap-2 px-4 sm:px-5 py-3 bg-[#0F1929] border-b border-[rgba(36,210,230,0.16)] z-20">
          <div className="flex items-center space-x-2 font-mono text-xs min-w-0">
            <span className="w-2 h-2 rounded-full bg-[#24D2E6] shrink-0" />
            <span className="text-[#F1F6FA] font-semibold uppercase truncate">{projectTitle}</span>
            <span className="text-[#8EA4B8] hidden sm:inline shrink-0">• Esc to exit</span>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <Link
              href={`/case-study/${projectId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-3 py-2 rounded-lg bg-[#16243B] hover:border-[#24D2E6] border border-[rgba(36,210,230,0.18)] text-[#8EA4B8] hover:text-[#24D2E6] text-xs font-mono flex items-center space-x-1.5 transition-colors"
              title="Open in dedicated tab"
            >
              <span>Full Page</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <button
              onClick={onClose}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg bg-[#16243B] hover:border-[#3B82F6] border border-[rgba(36,210,230,0.18)] text-[#8EA4B8] hover:text-[#F1F6FA] transition-colors cursor-pointer"
              aria-label="Close Case Study"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Content Body */}
        <div className="overflow-y-auto p-4 sm:p-8">
          {projectId === 'docufindr' && <DocuFindrContent onBack={onClose} />}
          {projectId === 'trippo' && <TrippoContent onBack={onClose} />}
          {projectId === 'healytics' && <HealyticsContent onBack={onClose} />}
        </div>
      </div>
    </div>
  );
}
