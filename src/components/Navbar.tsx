import React from 'react';
import { Monitor, Tablet, Smartphone, Download, Zap, Sparkles, Video } from 'lucide-react';
import { ViewportMode, UserProfile } from '../types';

interface NavbarProps {
  viewport: ViewportMode;
  setViewport: (v: ViewportMode) => void;
  credits: number;
  onOpenUpgrade: () => void;
  onOpenAuth: () => void;
  onExportCode: () => void;
  onOpenVideoStudio: () => void;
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
  onOpenVideoStudio,
  user,
  hasCode,
}) => {
  return (
    <header className="h-16 border-b border-slate-800 bg-slate-950/90 backdrop-blur-md px-3 sm:px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Left: Logo */}
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 shrink-0">
          <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
        </div>
        <div className="min-w-0">
          <h1 className="text-xs sm:text-base font-bold text-white tracking-tight truncate">
            Klybot <span className="hidden sm:inline text-indigo-400">Studio</span>
          </h1>
          <p className="text-[11px] text-slate-400 truncate hidden sm:block">AI Web & Video Generator</p>
        </div>
      </div>

      {/* Center: Responsive Viewport Switcher */}
      <div className="hidden md:flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
        <button
          onClick={() => setViewport('desktop')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
            viewport === 'desktop'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-200'
          }`}
          title="Vista Desktop (100%)"
        >
          <Monitor className="w-4 h-4" />
        </button>
        <button
          onClick={() => setViewport('tablet')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
            viewport === 'tablet'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-200'
          }`}
          title="Vista Tablet (768px)"
        >
          <Tablet className="w-4 h-4" />
        </button>
        <button
          onClick={() => setViewport('mobile')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
            viewport === 'mobile'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-200'
          }`}
          title="Vista Mobile (375px)"
        >
          <Smartphone className="w-4 h-4" />
        </button>
      </div>

      {/* Right: Video Studio, Credits, Export, Profile */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Video Studio Button */}
        <button
          onClick={onOpenVideoStudio}
          className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold transition-all shadow-lg shadow-violet-600/25"
          title="Crea Video TikTok 40s"
        >
          <Video className="w-4 h-4" />
          <span className="hidden sm:inline">Video 40s</span>
        </button>

        {/* Credits Counter */}
        <button
          onClick={onOpenUpgrade}
          className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-amber-500/50 text-xs font-semibold text-amber-400 transition-all"
          title="Crediti residui - Clicca per ricaricare"
        >
          <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400" />
          <span>{credits}</span>
        </button>

        {/* Export Code Button */}
        <button
          onClick={onExportCode}
          disabled={!hasCode}
          className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
            hasCode
              ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20'
              : 'bg-slate-900 border border-slate-800 text-slate-600 cursor-not-allowed'
          }`}
          title={hasCode ? 'Esporta codice' : 'Genera prima un progetto'}
        >
          <Download className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">Esporta</span>
        </button>

        {/* Login / Profile button */}
        <button
          onClick={onOpenAuth}
          className="flex items-center gap-2 p-1 pr-2 sm:pr-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all"
        >
          <img
            src={user.avatar}
            alt={user.name}
            className="w-5 h-5 sm:w-6 sm:h-6 rounded-lg object-cover"
          />
          <span className="hidden lg:inline text-xs font-medium text-slate-200 max-w-[100px] truncate">
            {user.name}
          </span>
        </button>
      </div>
    </header>
  );
};
