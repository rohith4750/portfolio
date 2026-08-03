import React, { useEffect } from 'react';
import { Project } from '../types/portfolio';
import { X, CheckCircle2, Copy, Check, Cpu, Database, Server, Smartphone, Monitor, Wrench, Sparkles, Globe, ExternalLink } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [copied, setCopied] = React.useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-fadeIn">
      
      {/* Modal Container */}
      <div 
        className="relative w-full max-w-4xl glass-card rounded-3xl overflow-hidden border border-slate-700/80 my-8 shadow-2xl shadow-cyan-950/50"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header Banner */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-slate-900">
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent"></div>

          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-950/80 hover:bg-slate-900 text-slate-300 hover:text-white border border-slate-700 transition-all z-10"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Banner Overlay Info */}
          <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 text-xs font-semibold mb-2">
                {project.categoryLabel}
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                {project.title}
              </h2>
              <p className="text-sm font-medium text-slate-300 mt-1">{project.subtitle}</p>
            </div>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/25 hover:scale-105 transition-all text-xs sm:text-sm whitespace-nowrap"
              >
                <Globe className="w-4 h-4" />
                <span>Visit Live Production Site</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8 max-h-[70vh] overflow-y-auto">
          
          {/* Overview */}
          <div>
            <h3 className="text-lg font-bold text-slate-100 mb-2 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-cyan-400" />
              <span>Project Overview</span>
            </h3>
            <p className="text-slate-300 leading-relaxed text-sm sm:text-base bg-slate-900/60 p-4 rounded-xl border border-slate-800">
              {project.overview}
            </p>
          </div>

          {/* Key Features List */}
          <div>
            <h3 className="text-lg font-bold text-slate-100 mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span>Core Engineering Features</span>
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {project.keyFeatures.map((feat, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-900/80 border border-slate-800/80 hover:border-slate-700 transition-all">
                  <h4 className="text-sm font-bold text-cyan-300 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                    {feat.title}
                  </h4>
                  <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Stack Breakdown */}
          <div>
            <h3 className="text-lg font-bold text-slate-100 mb-4 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-amber-400" />
              <span>Full Technology Architecture</span>
            </h3>

            <div className="grid sm:grid-cols-2 gap-4">
              {project.techStack.frontend && (
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 mb-2">
                    <Monitor className="w-4 h-4" /> Frontend & UI Layer
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.frontend.map((item, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-md bg-slate-950 text-slate-300 text-xs border border-slate-800">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {project.techStack.backend && (
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="flex items-center gap-2 text-xs font-bold text-blue-400 mb-2">
                    <Server className="w-4 h-4" /> Backend API & Server
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.backend.map((item, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-md bg-slate-950 text-slate-300 text-xs border border-slate-800">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {project.techStack.mobile && (
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 mb-2">
                    <Smartphone className="w-4 h-4" /> Mobile Framework
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.mobile.map((item, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-md bg-slate-950 text-slate-300 text-xs border border-slate-800">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {project.techStack.database && (
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="flex items-center gap-2 text-xs font-bold text-purple-400 mb-2">
                    <Database className="w-4 h-4" /> Database & Storage
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.database.map((item, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-md bg-slate-950 text-slate-300 text-xs border border-slate-800">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {project.techStack.utilities && (
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 sm:col-span-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-400 mb-2">
                    <Wrench className="w-4 h-4" /> Integration & PDF Utilities
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.utilities.map((item, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-md bg-slate-950 text-slate-300 text-xs border border-slate-800">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Client Business Outcome */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/40 border border-cyan-500/30">
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block mb-1">
              Business Outcome & Deliverables
            </span>
            <p className="text-xs sm:text-sm text-slate-200 bg-slate-950/80 p-3 rounded-xl border border-slate-800 leading-relaxed">
              {project.clientOutcome}
            </p>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-6 border-t border-slate-800 bg-slate-950/60 flex items-center justify-between">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span>{project.liveUrl}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          ) : (
            <div></div>
          )}

          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl text-sm font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
          >
            Close Deep-Dive
          </button>
        </div>

      </div>

    </div>
  );
};
