import React from 'react';
import { ArrowUp, Code2, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-xs">
              <Code2 className="w-4 h-4" />
            </div>
            <span className="text-xs text-slate-400">
              © {new Date().getFullYear()} Enterprise Portfolio Suite. Built with React, Next.js & TypeScript.
            </span>
          </div>

          <div className="flex items-center gap-6">
            <a href="#projects" className="text-xs font-medium text-slate-400 hover:text-cyan-400 transition-colors">
              Projects
            </a>
            <a href="#tech-stack" className="text-xs font-medium text-slate-400 hover:text-cyan-400 transition-colors">
              Architecture
            </a>
            <a href="#contact" className="text-xs font-medium text-slate-400 hover:text-cyan-400 transition-colors">
              Contact
            </a>

            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl glass-panel text-slate-400 hover:text-cyan-400 transition-colors"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
};
