import React from 'react';
import { Monitor, Tablet, Smartphone, Download, Zap, User, Sparkles } from 'lucide-react';
import { ViewportMode, UserProfile } from '../types';

interface NavbarProps {
  viewport: ViewportMode;
  setViewport: (v: ViewportMode) => void;
  credits: number;
  onOpenUpgrade: () => void;
  onOpenAuth: () => void;
  onExportCode: () => void;
  user: UserProfile;
  hasCode: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  viewport,
  setViewport,
  credits,
  onOpenUpgrade,
  onOpenAuth,
  onExportCode,
  user,
  hasCode,
}) => {
  return (
    <header className="h-16 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md px-3 sm:px-6 flex items-center justify-between sticky top-0 z-40 select-none">
      {/* Left: Logo */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-600/30 shrink-0">
          <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
        </div>
        <div className="min-w-0">
          <h1 className="text-xs sm:text-base font-bold text-white tracking-tight flex items-center gap-1 truncate">
            AI WebStudio <span className="hidden md:inline text-[10px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded-full font-mono">v2.5</span>
          </h1>
          <p className="text-[11px] text-slate-400 hidden sm:block">Generatore AI di Siti & UI</p>
        </div>
      </div>

      {/* Center: Responsive Viewport Switcher */}
      <div className="hidden md:flex items-center bg-slate-900 border border-slate-800 rounded-xl p-1 shadow-inner">
        <button
          onClick={() => setViewport('desktop')}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
            viewport === 'desktop'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
          title="Vista Desktop (100%)"
        >
          <Monitor className="w-4 h-4" /> Desktop
        </button>
        <button
          onClick={() => setViewport('tablet')}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
            viewport === 'tablet'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
          title="Vista Tablet (768px)"
        >
          <Tablet className="w-4 h-4" /> Tablet
        </button>
        <button
          onClick={() => setViewport('mobile')}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
            viewport === 'mobile'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
          title="Vista Mobile (375px)"
        >
          <Smartphone className="w-4 h-4" /> Mobile
        </button>
      </div>

      {/* Right: Credits, Export, Profile */}
      <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
        {/* Credits Counter */}
        <button
          onClick={onOpenUpgrade}
          className="flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/30 hover:border-amber-500/60 px-2.5 sm:px-3.5 py-1.5 rounded-xl text-amber-300 text-xs font-semibold transition group shadow-sm"
          title="Crediti residui - Clicca per ricaricare"
        >
          <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 fill-amber-400 group-hover:scale-110 transition-transform" />
          <span><span className="hidden xs:inline">Crediti:</span> <strong className="text-white font-bold">{credits}</strong></span>
          <span className="hidden md:inline bg-amber-400/20 text-amber-300 text-[10px] px-1.5 py-0.2 rounded ml-1">+ Ricarica</span>
        </button>

        {/* Export Code Button */}
        <button
          onClick={onExportCode}
          disabled={!hasCode}
          className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 rounded-xl text-xs font-medium transition shadow-sm ${
            hasCode
              ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30 cursor-pointer'
              : 'bg-slate-900 border border-slate-800 text-slate-500 cursor-not-allowed opacity-60'
          }`}
          title={hasCode ? "Esporta codice HTML" : "Genera prima un sito per esportare"}
        >
          <Download className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">Esporta Codice (.html)</span>
        </button>

        {/* Login / Profile button */}
        <button
          onClick={onOpenAuth}
          className="flex items-center gap-2 bg-slate-900 border border-slate-800 hover:border-slate-700 p-1 sm:px-3 sm:py-1.5 rounded-xl text-slate-200 text-xs font-medium transition"
        >
          <img
            src={user.avatar}
            alt={user.name}
            className="w-5 h-5 sm:w-6 sm:h-6 rounded-full object-cover border border-indigo-500/40"
          />
          <span className="hidden lg:inline">{user.name}</span>
        </button>
      </div>
    </header>
  );
};
