import React, { useRef, useEffect } from 'react';
import { RefreshCw, ExternalLink, Sparkles, Monitor, Tablet, Smartphone, Globe } from 'lucide-react';
import { ViewportMode } from '../types';

interface PreviewPanelProps {
  htmlCode: string;
  viewport: ViewportMode;
  setViewport: (v: ViewportMode) => void;
  onPublish: () => void;
  hasCode: boolean;
}

export const PreviewPanel: React.FC<PreviewPanelProps> = ({
  htmlCode,
  viewport,
  setViewport,
  onPublish,
  hasCode,
}) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (iframeRef.current) {
      const doc = iframeRef.current.contentDocument;
      if (doc) {
        doc.open();
        doc.write(htmlCode || `
          <!doctype html>
          <html lang="it" class="dark">
            <head>
              <meta charset="UTF-8" />
              <meta name="viewport" content="width=device-width, initial-scale=1.0" />
              <script src="https://cdn.tailwindcss.com"></script>
            </head>
            <body class="bg-slate-950 text-slate-100 flex items-center justify-center min-h-screen m-0">
              <div class="text-center p-8 space-y-4 max-w-md">
                <div class="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mx-auto">
                  <svg class="w-8 h-8 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                </div>
                <h2 class="text-xl font-bold text-white">Nessuna anteprima disponibile</h2>
                <p class="text-sm text-slate-400">Scrivi un prompt nella chat a sinistra per generare il tuo primo sito web con l'intelligenza artificiale.</p>
              </div>
            </body>
          </html>
        `);
        doc.close();
      }
    }
  }, [htmlCode]);

  const handleRefresh = () => {
    if (iframeRef.current) {
      iframeRef.current.srcdoc = htmlCode;
    }
  };

  const handleOpenExternal = () => {
    const blob = new Blob([htmlCode], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
  };

  // Determine container width style based on viewport
  const getViewportContainerStyle = () => {
    switch (viewport) {
      case 'tablet':
        return 'w-[768px] h-[90%] rounded-2xl border-4 border-slate-700 shadow-2xl';
      case 'mobile':
        return 'w-[375px] h-[85%] rounded-3xl border-8 border-slate-800 shadow-2xl';
      case 'desktop':
      default:
        return 'w-full h-full rounded-none border-0';
    }
  };

  return (
    <div className="w-full h-full flex flex-col bg-slate-950 overflow-hidden relative">
      {/* Top Bar inside Preview */}
      <div className="h-12 border-b border-slate-800/80 bg-slate-900/60 backdrop-blur px-4 flex items-center justify-between z-10 shrink-0">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          <span>Anteprima Live in tempo reale</span>
          <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-[10px] uppercase font-mono">
            {viewport}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Quick Viewport switcher for mobile users */}
          <div className="flex md:hidden items-center bg-slate-950 border border-slate-800 rounded-lg p-0.5">
            <button
              onClick={() => setViewport('desktop')}
              className={`p-1.5 rounded ${viewport === 'desktop' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
              title="Desktop"
            >
              <Monitor className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setViewport('tablet')}
              className={`p-1.5 rounded ${viewport === 'tablet' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
              title="Tablet"
            >
              <Tablet className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setViewport('mobile')}
              className={`p-1.5 rounded ${viewport === 'mobile' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
              title="Mobile"
            >
              <Smartphone className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={handleRefresh}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
            title="Aggiorna anteprima"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          {/* Pubblica Link button */}
          <button
            onClick={onPublish}
            disabled={!hasCode}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium transition shadow-sm shadow-emerald-600/30 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            title="Pubblica link condivisibile"
          >
            <Globe className="w-3.5 h-3.5" /> Pubblica Link
          </button>

          <button
            onClick={handleOpenExternal}
            disabled={!hasCode}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/30 text-indigo-300 text-xs font-medium transition disabled:opacity-50"
            title="Apri in nuova scheda"
          >
            <ExternalLink className="w-3.5 h-3.5" /> Apri
          </button>
        </div>
      </div>

      {/* Frame wrapper container */}
      <div className="flex-1 bg-slate-900/40 flex items-center justify-center p-0 md:p-4 overflow-hidden relative">
        <div className={`transition-all duration-300 bg-white overflow-hidden flex flex-col ${getViewportContainerStyle()}`}>
          <iframe
            ref={iframeRef}
            title="Anteprima Sito Web AI"
            className="w-full h-full flex-1 border-0 bg-white"
            sandbox="allow-scripts allow-modals allow-forms allow-same-origin"
          />
        </div>
      </div>
    </div>
  );
};
