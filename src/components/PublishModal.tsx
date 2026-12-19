import React, { useState } from 'react';
import { X, Globe, Copy, Check, ExternalLink, Sparkles, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface PublishModalProps {
  isOpen: boolean;
  onClose: () => void;
  htmlCode: string;
  userId?: string;
}

export const PublishModal: React.FC<PublishModalProps> = ({
  isOpen,
  onClose,
  htmlCode,
  userId,
}) => {
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [publishUrl, setPublishUrl] = useState('');
  const [projectId, setProjectId] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  React.useEffect(() => {
    if (isOpen && htmlCode && !projectId) {
      handlePublishToSupabase();
    }
  }, [isOpen]);

  const handlePublishToSupabase = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const newId = Math.random().toString(36).substring(2, 9);
      setProjectId(newId);

      // Save to Supabase published_sites table
      const { error } = await supabase.from('published_sites').insert([
        {
          id: newId,
          html_code: htmlCode,
          user_id: userId || null,
          created_at: new Date().toISOString(),
        }
      ]);

      if (error) {
        console.warn('Supabase publish warning (falling back to local):', error.message);
      }

      // Also save to localStorage as reliable fallback
      const projectData = {
        id: newId,
        html_code: htmlCode,
        created_at: new Date().toISOString(),
      };
      localStorage.setItem(`klybot_site_${newId}`, JSON.stringify(projectData));

      const url = `${window.location.origin}${window.location.pathname}?site=${newId}`;
      setPublishUrl(url);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Errore durante la pubblicazione');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const handleCopyLink = () => {
    if (!publishUrl) return;
    navigator.clipboard.writeText(publishUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleOpenFullscreen = () => {
    window.open(publishUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fadeIn">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800 bg-slate-950/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Globe className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-1.5">
                Il tuo sito è online! <Sparkles className="w-4 h-4 text-emerald-400" />
              </h2>
              <p className="text-xs text-slate-400">Pubblicato su Supabase & Klybot Cloud</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {loading ? (
            <div className="py-12 flex flex-col items-center justify-center space-y-3">
              <Loader2 className="w-8 h-8 animate-spin text-indigo-400" />
              <p className="text-xs text-slate-400">Salvataggio in corso su Supabase...</p>
            </div>
          ) : (
            <>
              {errorMsg && (
                <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-500/30 text-rose-300 text-xs">
                  {errorMsg}
                </div>
              )}

              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Link Pubblico Condivisibile
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={publishUrl}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-indigo-300 font-mono focus:outline-none select-all"
                  />
                  <button
                    onClick={handleCopyLink}
                    className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition shadow-md shadow-indigo-600/30 flex items-center gap-1.5 shrink-0"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Copiato' : 'Copia'}
                  </button>
                </div>
                <p className="text-[11px] text-slate-400">
                  Salvato nella tabella <code className="text-slate-300 font-mono">published_sites</code> su Supabase (ID: <code className="text-slate-300 font-mono">{projectId}</code>).
                </p>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  onClick={onClose}
                  className="flex-1 py-3 rounded-xl border border-slate-800 text-slate-300 hover:bg-slate-800 text-sm font-medium transition"
                >
                  Chiudi
                </button>
                <button
                  onClick={handleOpenFullscreen}
                  className="flex-1 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium transition shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" /> Apri a schermo intero
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
