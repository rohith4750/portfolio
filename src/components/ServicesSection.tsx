import React from 'react';
import { FREELANCE_SERVICES } from '../data/portfolioData';
import { Globe, Smartphone, Monitor, Receipt, CheckCircle2, Wrench } from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Smartphone':
        return <Smartphone className="w-6 h-6 text-emerald-400" />;
      case 'Monitor':
        return <Monitor className="w-6 h-6 text-amber-400" />;
      case 'Receipt':
        return <Receipt className="w-6 h-6 text-purple-400" />;
      default:
        return <Globe className="w-6 h-6 text-cyan-400" />;
    }
  };

  return (
    <section id="services" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-bold">
            <Wrench className="w-3.5 h-3.5" />
            <span>Freelance Development Services</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Custom Client Software Solutions
          </h2>
          
          <p className="text-slate-300 text-sm sm:text-base">
            I help businesses, hotel chains, and catering operations digitize workflows, automate invoicing, and deploy custom software.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {FREELANCE_SERVICES.map((service, index) => (
            <div 
              key={index}
              className="glass-card rounded-2xl p-6 sm:p-8 border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 group-hover:scale-110 transition-transform">
                    {getIcon(service.iconName)}
                  </div>
                  <span className="text-xs font-mono text-cyan-400 font-bold bg-cyan-950/60 px-2.5 py-1 rounded-full border border-cyan-800/50">
                    Service 0{index + 1}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {service.title}
                </h3>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800 space-y-2">
                <span className="text-[11px] uppercase tracking-wider font-bold text-slate-400 block mb-2">What's Included:</span>
                <div className="grid sm:grid-cols-2 gap-2">
                  {service.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
