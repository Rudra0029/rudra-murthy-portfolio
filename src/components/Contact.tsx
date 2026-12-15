'use client';

import React, { useRef, useState } from 'react';
import { Mail, Copy, ArrowUpRight, Send } from 'lucide-react';
import { useMagnetic, useSectionReveal } from '../lib/motion';

function LinkedInIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const submitBtnRef = useRef<HTMLButtonElement>(null);

  useSectionReveal(sectionRef);
  useMagnetic(submitBtnRef, 4);

  const email = 'Rudramurthy5577@gmail.com';
  const linkedinUrl = 'https://www.linkedin.com/in/rudra-murthy-b1398125a/';
  const behanceUrl = 'https://www.behance.net/rudra-/projects';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.message) return;
    // Launch default mail client with prefilled details
    const subject = encodeURIComponent(`Design Inquiry from ${formData.name || 'Website Visitor'}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setFormSubmitted(true);
  };

  return (
    <section id="contact" ref={sectionRef} className="py-16 sm:py-24 lg:py-28 border-t border-[rgba(36,210,230,0.16)] relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-10 sm:space-y-12">
        {/* Two-Column Editorial Section Header + Horizontal Divider Rule */}
        <div className="space-y-4 pb-8 border-b border-white/10">
          <div data-reveal="eyebrow" className="flex items-center space-x-2 text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-[#24D2E6] shadow-[0_0_8px_rgba(36,210,230,0.65)]" />
            <span className="uppercase tracking-widest text-[#24D2E6]">GET IN TOUCH // INITIATE DIALOGUE</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 lg:items-end">
            <div className="lg:col-span-7 overflow-hidden">
              <h2
                data-reveal="mask"
                className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#F1F6FA]"
              >
                Have an interesting problem to solve?
              </h2>
            </div>

            <div data-reveal="item" className="lg:col-span-5 space-y-2.5">
              <p className="text-sm sm:text-base text-[#8EA4B8] leading-relaxed">
                Open to full-time UI/UX roles, product design collaborations, and select freelance engagements.
              </p>
              <div className="flex items-center space-x-2 text-xs font-mono text-[#24D2E6]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#24D2E6]" />
                <span>Typically responds within 24 hrs</span>
              </div>
            </div>
          </div>
        </div>

        {/* Balanced 12-Column Grid (Equal Height Cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Column: Direct Channels & Profiles Card */}
          <div className="lg:col-span-5 min-w-0">
            <div
              data-reveal="item"
              className="h-full flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-[#0F1929]/80 backdrop-blur-md border border-[#24D2E6]/15 space-y-6"
            >
              <div className="space-y-6">
                {/* Top Group: Direct Email Card Row */}
                <div className="space-y-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#24D2E6] font-bold block">
                    DIRECT EMAIL
                  </span>

                  <div className="p-3 rounded-xl bg-[#070D17]/75 border border-[#24D2E6]/20 flex items-center justify-between gap-2">
                    <div className="flex items-center space-x-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-[#24D2E6]/10 border border-[#24D2E6]/25 flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4 text-[#24D2E6]" />
                      </div>
                      <span className="text-xs font-mono text-[#F1F6FA] truncate">
                        {email}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="min-h-[44px] min-w-[44px] px-2.5 rounded-lg bg-[#16243B] border border-[#24D2E6]/20 hover:border-[#24D2E6]/50 text-[#F1F6FA] active:scale-[0.97] text-[11px] font-mono flex items-center justify-center transition-all cursor-pointer whitespace-nowrap"
                      >
                        {copied ? (
                          <span className="text-[#24D2E6] font-semibold">Copied ✓</span>
                        ) : (
                          <Copy className="w-3.5 h-3.5 text-[#24D2E6]" />
                        )}
                      </button>

                      <a
                        href={`mailto:${email}`}
                        aria-label="Open mail app"
                        className="min-h-[44px] min-w-[44px] rounded-lg bg-[#2563EB] text-[#F1F6FA] border border-[#3B82F6]/45 hover:bg-[#3B82F6] hover:border-[#24D2E6]/70 hover:shadow-[0_0_16px_rgba(36,210,230,0.28)] active:scale-[0.97] flex items-center justify-center transition-all group"
                      >
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Middle Group: Design Networks & Profiles */}
                <div className="pt-5 border-t border-white/10 space-y-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#8EA4B8] block">
                    DESIGN NETWORKS &amp; PROFILES
                  </span>

                  <div className="space-y-2.5">
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[48px] px-4 py-3 rounded-xl bg-[#16243B]/75 border border-[#24D2E6]/15 hover:border-[#24D2E6]/40 hover:bg-[#16243B] hover:-translate-y-0.5 active:scale-[0.99] text-xs font-mono flex items-center justify-between transition-all group"
                    >
                      <div className="flex items-center space-x-3">
                        <LinkedInIcon className="w-4 h-4 text-[#24D2E6] shrink-0" />
                        <span className="text-[#F1F6FA] font-semibold">LinkedIn Profile</span>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#8EA4B8] group-hover:text-[#24D2E6] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </a>

                    <a
                      href={behanceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[48px] px-4 py-3 rounded-xl bg-[#16243B]/75 border border-[#24D2E6]/15 hover:border-[#24D2E6]/40 hover:bg-[#16243B] hover:-translate-y-0.5 active:scale-[0.99] text-xs font-mono flex items-center justify-between transition-all group"
                    >
                      <div className="flex items-center space-x-3">
                        <span className="w-4 h-4 rounded bg-[#2563EB] text-[#F1F6FA] flex items-center justify-center font-bold text-[9px] shrink-0">
                          Bē
                        </span>
                        <span className="text-[#F1F6FA] font-semibold">Behance Portfolio</span>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#8EA4B8] group-hover:text-[#24D2E6] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Bottom Group: Location & Status Footer */}
              <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#8EA4B8]">
                <span>
                  LOCATION: <span className="text-[#F1F6FA]">Tamil Nadu, India</span>
                </span>
                <span className="text-[#24D2E6]">STATUS: Open to Opportunities</span>
              </div>
            </div>
          </div>

          {/* Right Column: Quick Inquiry Form Card */}
          <div className="lg:col-span-7 min-w-0">
            <div
              data-reveal="item"
              className="h-full flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-[#0F1929]/80 backdrop-blur-md border border-[#24D2E6]/15 space-y-6"
            >
              <div className="space-y-1.5">
                <span className="text-xs font-mono uppercase tracking-wider text-[#24D2E6] font-bold block">
                  QUICK INQUIRY FORM
                </span>
                <h3 className="text-xl font-bold text-[#F1F6FA]">Send a Direct Message</h3>
                <p className="text-xs sm:text-sm text-[#8EA4B8]">
                  Share context around your role, product challenge, or timeline below.
                </p>
              </div>

              {formSubmitted ? (
                <div className="p-6 rounded-xl bg-[#16243B] border border-[#24D2E6]/35 text-center space-y-3 my-auto">
                  <div className="w-10 h-10 rounded-full bg-[#19B5C8]/20 text-[#24D2E6] flex items-center justify-center mx-auto">
                    ✓
                  </div>
                  <h4 className="text-base font-bold text-[#F1F6FA]">Ready to Dispatch!</h4>
                  <p className="text-xs text-[#8EA4B8]">
                    Your message has been formatted into your email client. If it did not automatically open, please write directly to <span className="text-[#24D2E6]">{email}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFormSubmitted(false)}
                    className="min-h-[44px] px-4 py-2 rounded-lg bg-[#0F1929] border border-[rgba(36,210,230,0.25)] text-xs font-mono text-[#F1F6FA] hover:border-[#24D2E6]"
                  >
                    Write Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex-1 flex flex-col justify-between space-y-4 text-xs font-sans">
                  <div className="space-y-4">
                    {/* Side-by-Side Name & Email on Desktop/Tablet */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label htmlFor="contact-name" className="text-xs font-mono text-[#8EA4B8] block">
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          placeholder="e.g. Arjun Menon"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#070D17]/80 border border-[rgba(36,210,230,0.2)] focus:border-[#24D2E6] focus:outline-none text-[#F1F6FA] placeholder-[#8EA4B8]/50 transition-colors"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="contact-email" className="text-xs font-mono text-[#8EA4B8] block">
                          Your Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          placeholder="arjun@company.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#070D17]/80 border border-[rgba(36,210,230,0.2)] focus:border-[#24D2E6] focus:outline-none text-[#F1F6FA] placeholder-[#8EA4B8]/50 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-message" className="text-xs font-mono text-[#8EA4B8] block">
                        Message / Scope
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={4}
                        placeholder="Tell me about your product, timeline, or design opportunity..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#070D17]/80 border border-[rgba(36,210,230,0.2)] focus:border-[#24D2E6] focus:outline-none text-[#F1F6FA] placeholder-[#8EA4B8]/50 transition-colors resize-none"
                      />
                    </div>
                  </div>

                  <button
                    ref={submitBtnRef}
                    type="submit"
                    className="w-full min-h-[48px] py-3.5 px-6 rounded-xl bg-[#2563EB] text-[#F1F6FA] font-bold text-xs border border-[#3B82F6]/45 hover:bg-[#3B82F6] hover:border-[#24D2E6]/70 hover:shadow-[0_0_24px_rgba(36,210,230,0.28)] hover:-translate-y-0.5 active:scale-[0.98] transition-all flex items-center justify-center space-x-2 shadow-md shadow-[#2563EB]/25 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message via Email</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
