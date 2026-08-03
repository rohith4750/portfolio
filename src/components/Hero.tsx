import React from 'react';
import { ArrowRight, Sparkles, Smartphone, Monitor, Database, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onOpenResumeModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResumeModal }) => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      
      {/* Dynamic Ambient Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-cyan-500/15 via-blue-600/10 to-indigo-500/0 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse-slow"></div>
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Left Hero Content */}
          <div className="flex-1 text-center lg:text-left space-y-6">
            
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Full-Stack & Mobile Developer | Production-Ready Showcase</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Architecting <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">Enterprise Catering</span> & Hospitality Systems
            </h1>

            {/* Overview Bio */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl font-normal leading-relaxed mx-auto lg:mx-0">
              End-to-end engineer behind production-grade management platforms: automated billing engines, bilingual (English & Telugu) menus, 24-hour room tariff calculators, 18% GST compliance, real-time analytics, and cross-platform desktop/mobile apps.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#projects"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white shadow-xl shadow-cyan-500/20 hover:shadow-cyan-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <span>Explore Showcase</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenResumeModal}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold glass-panel text-slate-200 hover:text-cyan-300 hover:border-cyan-500/40 hover:bg-slate-900/60 transition-all"
              >
                <span>Copy Resume Highlights</span>
              </button>
            </div>

            {/* Quick Specs Badges */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0">
              <div>
                <span className="text-2xl sm:text-3xl font-black text-cyan-400">3</span>
                <p className="text-xs text-slate-400 font-medium mt-1">Enterprise Systems</p>
              </div>
              <div>
                <span className="text-2xl sm:text-3xl font-black text-emerald-400">100%</span>
                <p className="text-xs text-slate-400 font-medium mt-1">Full-Stack Coverage</p>
              </div>
              <div>
                <span className="text-2xl sm:text-3xl font-black text-amber-400">Web/App</span>
                <p className="text-xs text-slate-400 font-medium mt-1">Cross-Platform</p>
              </div>
            </div>

          </div>

          {/* Right Floating Stack Visual */}
          <div className="flex-1 w-full max-w-lg lg:max-w-none">
            <div className="relative glass-card rounded-3xl p-6 sm:p-8 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none"></div>

              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                </div>
                <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 px-3 py-1 rounded-full border border-cyan-800/50">
                  architecture_overview.ts
                </span>
              </div>

              <div className="space-y-4 pt-5">
                
                {/* Card 1 */}
                <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between group hover:border-cyan-500/40 transition-all">
                  <div className="flex items-center gap-3.5">
                    <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400">
                      <Monitor className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-100">Next.js 14 & Electron Desktop</h4>
                      <p className="text-xs text-slate-400">Automated PDF Invoicing & Bilingual Menu Engine</p>
                    </div>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                </div>

                {/* Card 2 */}
                <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between group hover:border-cyan-500/40 transition-all">
                  <div className="flex items-center gap-3.5">
                    <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400">
                      <Smartphone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-100">React Native Expo Mobile</h4>
                      <p className="text-xs text-slate-400">Redux Toolkit, Async Offline Caching & GPS</p>
                    </div>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                </div>

                {/* Card 3 */}
                <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between group hover:border-cyan-500/40 transition-all">
                  <div className="flex items-center gap-3.5">
                    <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400">
                      <Database className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-100">Prisma ORM & PostgreSQL</h4>
                      <p className="text-xs text-slate-400">24h Tariff Calc, 18% GST & Recharts Analytics</p>
                    </div>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                </div>

                <div className="pt-2 flex items-center justify-between text-xs text-slate-400 px-1">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" /> Production Audited
                  </span>
                  <span className="text-cyan-400 font-semibold">Neon DB & Supabase Cloud</span>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
