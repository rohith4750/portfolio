import React, { useState } from 'react';
import { X, ExternalLink, RefreshCw, Shield, Globe, Lock } from 'lucide-react';

interface LiveEmbedModalProps {
  url: string | null;
  title: string | null;
  onClose: () => void;
}

export const LiveEmbedModal: React.FC<LiveEmbedModalProps> = ({ url, title, onClose }) => {
  const [key, setKey] = useState(0);
  const [loading, setLoading] = useState(true);

  if (!url) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-slate-950/85 backdrop-blur-md">
      <div 
        className="relative w-full max-w-6xl h-[85vh] bg-slate-900 rounded-2xl border border-slate-700/80 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Browser Top Window Frame Header */}
        <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between gap-4">
          
          {/* Window Control Buttons */}
          <div className="flex items-center gap-2">
            <button onClick={onClose} className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 transition-colors" />
            <div className="w-3 h-3 rounded-full bg-amber-500" />
            <div className="w-3 h-3 rounded-full bg-emerald-500" />
          </div>

          {/* Browser Address Bar */}
          <div className="flex-1 max-w-xl bg-slate-900 rounded-lg border border-slate-800 px-3 py-1.5 flex items-center gap-2 text-xs font-mono text-slate-300">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-emerald-400 font-bold">https://</span>
            <span className="truncate text-slate-200">{url.replace('https://', '')}</span>
          </div>

          {/* Window Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => { setKey(k => k + 1); setLoading(true); }}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white transition-colors"
              title="Refresh Preview"
            >
              <RefreshCw className="w-4 h-4" />
            </button>

            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold hover:bg-emerald-500/30 transition-all"
            >
              <Globe className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Open Live Tab</span>
              <ExternalLink className="w-3 h-3" />
            </a>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Live Site Preview Title Bar */}
        <div className="bg-slate-950/60 px-4 py-2 border-b border-slate-800 text-xs font-bold text-slate-300 flex items-center justify-between">
          <span>Live Preview: {title}</span>
          <span className="text-slate-400 text-[11px] font-normal">
            Note: Some external sites restrict iframe embedding. Click "Open Live Tab" if preview is blocked.
          </span>
        </div>

        {/* Browser Content Area (IFrame) */}
        <div className="relative flex-1 w-full bg-white">
          {loading && (
            <div className="absolute inset-0 bg-slate-950 flex flex-col items-center justify-center gap-3 text-slate-300">
              <RefreshCw className="w-6 h-6 animate-spin text-cyan-400" />
              <span className="text-xs font-semibold">Loading Live Site ({url})...</span>
            </div>
          )}

          <iframe
            key={key}
            src={url}
            title={title || 'Live Preview'}
            onLoad={() => setLoading(false)}
            className="w-full h-full border-none"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          />
        </div>

      </div>
    </div>
  );
};
