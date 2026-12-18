import React, { useState } from 'react';
import { Copy, Check, Code, Download } from 'lucide-react';

interface SourceCodePanelProps {
  htmlCode: string;
  onExportCode: () => void;
}

export const SourceCodePanel: React.FC<SourceCodePanelProps> = ({
  htmlCode,
  onExportCode,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!htmlCode) return;
    navigator.clipboard.writeText(htmlCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = htmlCode ? htmlCode.split('\n') : ['<!-- Nessun codice generato. Chiedi all\'AI di creare un sito nella chat. -->'];

  return (
    <div className="w-full h-full flex flex-col bg-slate-950 overflow-hidden relative">
      {/* Top Bar inside Code View */}
      <div className="h-12 border-b border-slate-800/80 bg-slate-900/60 backdrop-blur px-4 flex items-center justify-between z-10 shrink-0">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Code className="w-4 h-4 text-indigo-400" />
          <span>Codice Sorgente HTML Completo</span>
          <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-[10px] uppercase font-mono">
            index.html
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            disabled={!htmlCode}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition disabled:opacity-50"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copiato!' : 'Copia Codice'}
          </button>
          <button
            onClick={onExportCode}
            disabled={!htmlCode}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition disabled:opacity-50 shadow-sm"
          >
            <Download className="w-3.5 h-3.5" /> Esporta .html
          </button>
        </div>
      </div>

      {/* Code Editor Window */}
      <div className="flex-1 overflow-auto bg-slate-950 p-4 font-mono text-xs sm:text-sm flex">
        {/* Line numbers */}
        <div className="select-none pr-4 text-right text-slate-600 border-r border-slate-800/60 mr-4 font-mono text-xs leading-relaxed">
          {lines.map((_, idx) => (
            <div key={idx}>{idx + 1}</div>
          ))}
        </div>

        {/* Code content */}
        <pre className="flex-1 text-slate-200 overflow-x-auto leading-relaxed">
          <code>{htmlCode || '<!-- Genera un sito web tramite la chat per visualizzare il codice sorgente -->'}</code>
        </pre>
      </div>
    </div>
  );
};
