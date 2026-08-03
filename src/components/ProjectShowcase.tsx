import React from 'react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { Project } from '../types/portfolio';
import { ExternalLink, Globe, Monitor, Smartphone, Building2, ShoppingBag, Layers, ChevronRight, CheckCircle2, Award } from 'lucide-react';

interface ProjectShowcaseProps {
  onOpenEmbed: (url: string, title: string) => void;
  onOpenDetailModal: (project: Project) => void;
}

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({ onOpenEmbed, onOpenDetailModal }) => {

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'mobile':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
            <Smartphone className="w-3.5 h-3.5" /> Mobile App (iOS & Android)
          </span>
        );
      case 'hospitality':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold">
            <Building2 className="w-3.5 h-3.5" /> Hospitality Management Platform
          </span>
        );
      case 'ecommerce':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-bold">
            <ShoppingBag className="w-3.5 h-3.5" /> E-Commerce & Retail Suite
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold">
            <Monitor className="w-3.5 h-3.5" /> Web & Desktop Application
          </span>
        );
    }
  };

  return (
    <section id="case-studies" className="py-16 space-y-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="border-b border-slate-800 pb-8 space-y-2">
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider">
            <Layers className="w-4 h-4" /> Client Case Studies & Production Systems
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Real Client Applications & Results
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl">
            Explore live production software platforms built for real enterprise clients. Test live websites directly or interact with in-app previews.
          </p>
        </div>

        {/* Case Studies List */}
        <div className="space-y-12 pt-6">
          {PROJECTS_DATA.map((project, index) => (
            <div 
              key={project.id}
              className="glass-card rounded-3xl overflow-hidden border border-slate-800 hover:border-slate-700 transition-all p-6 sm:p-8 space-y-6"
            >
              
              {/* Top Row: Client Name + Title + Live Site Links */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-cyan-400 font-bold px-2.5 py-0.5 rounded-md bg-cyan-950/80 border border-cyan-800/60">
                      Client Project 0{index + 1}
                    </span>
                    {getCategoryBadge(project.category)}
                  </div>
                  
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-cyan-400">
                    Client: {project.clientName} | {project.subtitle}
                  </p>
                </div>

                {/* Live Site Action Buttons */}
                {project.liveUrl && (
                  <div className="flex flex-wrap items-center gap-3">
                    
                    {/* Interactive Live Embed Modal Button */}
                    <button
                      onClick={() => onOpenEmbed(project.liveUrl!, project.title)}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold bg-slate-900 border border-slate-700 hover:border-cyan-400 text-cyan-300 text-xs shadow-md hover:scale-105 transition-all"
                    >
                      <Globe className="w-4 h-4 text-cyan-400 animate-pulse" />
                      <span>Interactive Live Preview</span>
                    </button>

                    {/* Open Live Site in New Tab */}
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-xs shadow-lg hover:scale-105 transition-all"
                    >
                      <span>Visit Live Site</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                  </div>
                )}
              </div>

              {/* Main Content Layout: Image + Overview & Deliverables */}
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                
                {/* Left Screenshot Banner */}
                <div 
                  onClick={() => onOpenDetailModal(project)}
                  className="lg:col-span-5 relative group rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 cursor-pointer"
                >
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-64 lg:h-72 object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80"></div>
                  
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-bold text-white bg-slate-950/80 backdrop-blur-md px-3 py-2 rounded-xl border border-slate-800">
                    <span>View Architecture Specs</span>
                    <ChevronRight className="w-4 h-4 text-cyan-400 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                {/* Right Overview & Client Deliverables */}
                <div className="lg:col-span-7 space-y-6">
                  
                  {/* Overview */}
                  <div>
                    <h4 className="text-sm font-bold text-slate-200 mb-1.5">Project Overview</h4>
                    <p className="text-sm text-slate-300 leading-relaxed bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                      {project.overview}
                    </p>
                  </div>

                  {/* Deliverables Provided */}
                  <div>
                    <h4 className="text-sm font-bold text-slate-200 mb-2">Deliverables Provided to Client</h4>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {project.deliverables.map((del, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-300 bg-slate-950/60 p-2.5 rounded-lg border border-slate-850">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{del}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack Pills */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Technologies Delivered</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.frontend?.map((t, i) => (
                        <span key={i} className="px-2.5 py-1 rounded-md bg-slate-900 text-slate-300 text-xs border border-slate-800 font-medium">
                          {t}
                        </span>
                      ))}
                      {project.techStack.backend?.map((t, i) => (
                        <span key={`b-${i}`} className="px-2.5 py-1 rounded-md bg-slate-900 text-cyan-300 text-xs border border-slate-800 font-medium">
                          {t}
                        </span>
                      ))}
                      {project.techStack.mobile?.map((t, i) => (
                        <span key={`m-${i}`} className="px-2.5 py-1 rounded-md bg-slate-900 text-emerald-300 text-xs border border-slate-800 font-medium">
                          {t}
                        </span>
                      ))}
                      {project.techStack.database?.map((t, i) => (
                        <span key={`d-${i}`} className="px-2.5 py-1 rounded-md bg-slate-900 text-purple-300 text-xs border border-slate-800 font-medium">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

              </div>

              {/* Bottom Client Business Outcome */}
              <div className="pt-4 border-t border-slate-800/80 bg-gradient-to-r from-slate-950 via-slate-900 to-cyan-950/40 p-4 rounded-2xl border border-cyan-500/20 flex items-start gap-3">
                <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 shrink-0 mt-0.5">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block">Business Impact & Client Outcome</span>
                  <p className="text-xs sm:text-sm text-slate-200 mt-1 leading-relaxed">
                    {project.clientOutcome}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
