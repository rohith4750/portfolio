import React from 'react';
import { ArrowRight, Sparkles, Send, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

export const FreelanceHero: React.FC = () => {
  return (
    <section className="relative pt-20 pb-16 overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-cyan-500/15 via-blue-600/10 to-transparent rounded-full blur-3xl pointer-events-none -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto space-y-6">
          
          {/* Availability Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>Available for Freelance Projects & Custom Business Software</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            I Build Custom <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">Software Systems</span> That Streamline Business Operations
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed">
            Freelance Software Engineer delivering production-ready web apps, mobile apps, offline Windows desktop software, and automated PDF billing engines for catering and hospitality enterprises.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <a
              href="#case-studies"
              className="flex items-center gap-2 px-7 py-4 rounded-xl font-extrabold bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <span>Explore Client Case Studies</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="flex items-center gap-2 px-7 py-4 rounded-xl font-bold glass-panel text-slate-200 hover:text-cyan-300 hover:border-cyan-500/40 transition-all"
            >
              <Send className="w-4 h-4 text-cyan-400" />
              <span>Hire Me for a Project</span>
            </a>
          </div>

          {/* Trust Badges */}
          <div className="pt-8 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto text-left">
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <span className="text-xs font-bold text-cyan-400 block flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" /> End-to-End Build
              </span>
              <span className="text-[11px] text-slate-400">Design, Code & Deployment</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <span className="text-xs font-bold text-emerald-400 block flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-emerald-400" /> High Performance
              </span>
              <span className="text-[11px] text-slate-400">Fast Next.js 14 Architecture</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <span className="text-xs font-bold text-amber-400 block flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" /> Cross-Platform
              </span>
              <span className="text-[11px] text-slate-400">Web, iOS, Android & Windows</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <span className="text-xs font-bold text-purple-400 block flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" /> Live Production
              </span>
              <span className="text-[11px] text-slate-400">Active Live Client Domains</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
