import React from 'react';
import { ExternalLink, Globe, Send, Code2, Sun, Moon } from 'lucide-react';

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenEmbed: (url: string, title: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ darkMode, setDarkMode, onOpenEmbed }) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          
          {/* Brand & Title */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white font-black text-lg shadow-lg shadow-cyan-500/25 group-hover:scale-105 transition-transform">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-white tracking-tight flex items-center gap-2">
                <span>Freelance Software Engineer</span>
              </h1>
              <p className="text-xs text-cyan-400 font-semibold">
                Custom Web, Mobile & Desktop Solutions for Businesses
              </p>
            </div>
          </a>

          {/* Navigation & Live Client Site Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            
            {/* SKC Catering Live Badge */}
            <button
              onClick={() => onOpenEmbed('https://www.skccaterers.in/', 'SKC Catering Management System')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 hover:border-cyan-400 text-slate-200 text-xs font-semibold transition-all group"
            >
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              <span>skccaterers.in</span>
              <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-cyan-400" />
            </button>

            {/* Hotel Retinue Live Badge */}
            <button
              onClick={() => onOpenEmbed('https://hoteltheretinue.in/', 'Hotel The Retinue Management')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 hover:border-emerald-400 text-slate-200 text-xs font-semibold transition-all group"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-400" />
              <span>hoteltheretinue.in</span>
              <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-emerald-400" />
            </button>

            {/* Raga Arts Live Badge */}
            <button
              onClick={() => onOpenEmbed('https://www.ragaart.space/', 'Raga Arts E-Commerce Platform')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 hover:border-amber-400 text-slate-200 text-xs font-semibold transition-all group"
            >
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              <span>ragaart.space</span>
              <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-amber-400" />
            </button>

            {/* Hire Me CTA */}
            <a
              href="#contact"
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-bold shadow-md hover:scale-105 transition-all"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Start a Project</span>
            </a>

            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

          </div>

        </div>
      </div>
    </header>
  );
};
