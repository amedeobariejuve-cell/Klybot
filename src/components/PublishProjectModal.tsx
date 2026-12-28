import React, { useState } from 'react';
import { X, Sparkles, Globe, Tag, DollarSign, FileText, Wrench, MessageSquare, Image as ImageIcon, CheckCircle, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { DirectoryTool, saveStoredUserTool } from '../data/aiToolsDirectory';
import { UserProfile } from '../types';

interface PublishProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  userId: string | null;
  onToolPublished: (newTool: DirectoryTool) => void;
  onOpenBoost: (tool: DirectoryTool) => void;
}

const CATEGORIES = [
  'Video & Cinema',
  'Avatar & UGC',
  'Voce & Audio',
  'Siti & App',
  'Immagini & Design',
  'E-commerce & Foto',
  'Presentazioni & Slide',
  'Musica',
  'Coding & Agenti',
  'Tool Emergenti',
];

const DEFAULT_IMAGES = [
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80',
];

export const PublishProjectModal: React.FC<PublishProjectModalProps> = ({
  isOpen,
  onClose,
  user,
  userId,
  onToolPublished,
  onOpenBoost,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    url: '',
    category: 'Siti & App',
    pricingPlan: 'freemium' as 'free' | 'freemium' | 'paid',
    imageUrl: '',
    description: '',
    utility: '',
    samplePrompt: '',
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [publishedTool, setPublishedTool] = useState<DirectoryTool | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.url.trim() || !formData.description.trim()) {
      setErrorMsg('Compila tutti i campi obbligatori (Nome, Link URL, Descrizione).');
      return;
    }

    setLoading(true);
    setErrorMsg(null);

    try {
      const toolId = `tool-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
      const assignedImage = formData.imageUrl.trim() || DEFAULT_IMAGES[Math.floor(Math.random() * DEFAULT_IMAGES.length)];

      const newTool: DirectoryTool = {
        id: toolId,
        name: formData.name.trim(),
        category: formData.category,
        badge: formData.pricingPlan === 'free' ? 'Gratuito' : formData.pricingPlan === 'paid' ? 'A Pagamento' : 'Freemium',
        isEmerging: true,
        isFree: formData.pricingPlan === 'free',
        pricingPlan: formData.pricingPlan,
        isSponsored: false,
        imageUrl: assignedImage,
        affiliateUrl: formData.url.trim().startsWith('http') ? formData.url.trim() : `https://${formData.url.trim()}`,
        rating: 5.0,
        description: {
          it: formData.description.trim(),
          en: formData.description.trim(),
          es: formData.description.trim(),
          fr: formData.description.trim(),
          de: formData.description.trim(),
          pt: formData.description.trim(),
          ar: formData.description.trim(),
          zh: formData.description.trim(),
          ja: formData.description.trim(),
          hi: formData.description.trim(),
          ru: formData.description.trim(),
        },
        utility: {
          it: formData.utility.trim() || 'Strumento AI per velocizzare flussi di lavoro creativi e produttivi.',
          en: formData.utility.trim() || 'AI tool to speed up creative and productive workflows.',
          es: formData.utility.trim() || 'Herramienta de IA para acelerar flujos de trabajo.',
          fr: formData.utility.trim() || 'Outil IA pour accélérer les flux de travail créatifs.',
          de: formData.utility.trim() || 'KI-Tool zur Beschleunigung von Arbeitsabläufen.',
          pt: formData.utility.trim() || 'Ferramenta de IA para acelerar fluxos de trabalho.',
          ar: formData.utility.trim() || 'أداة الذكاء الاصطناعي لتسريع العمل.',
          zh: formData.utility.trim() || '用于提高生产力的AI工具。',
          ja: formData.utility.trim() || 'ワークフローを加速するAIツール。',
          hi: formData.utility.trim() || 'कार्यप्रवाह को गति देने के लिए AI टूल।',
          ru: formData.utility.trim() || 'ИИ-инструмент для ускорения работы.',
        },
        samplePrompt: {
          it: formData.samplePrompt.trim() || `Genera con ${formData.name.trim()} un risultato di alta qualità in stile moderno`,
          en: formData.samplePrompt.trim() || `Generate a high-quality modern result using ${formData.name.trim()}`,
          es: formData.samplePrompt.trim() || `Genera un resultado de alta calidad con ${formData.name.trim()}`,
          fr: formData.samplePrompt.trim() || `Générez un résultat de haute qualité avec ${formData.name.trim()}`,
          de: formData.samplePrompt.trim() || `Erstellen Sie ein hochwertiges modernes Ergebnis mit ${formData.name.trim()}`,
          pt: formData.samplePrompt.trim() || `Gere um resultado de alta qualidade com ${formData.name.trim()}`,
          ar: formData.samplePrompt.trim() || `قم بتوليد نتيجة عالية الجودة باستخدام ${formData.name.trim()}`,
          zh: formData.samplePrompt.trim() || `使用 ${formData.name.trim()} 生成高质量结果`,
          ja: formData.samplePrompt.trim() || `${formData.name.trim()} を使用して高品質な結果を生成`,
          hi: formData.samplePrompt.trim() || `${formData.name.trim()} का उपयोग करके उच्च गुणवत्ता उत्पन्न करें`,
          ru: formData.samplePrompt.trim() || `Создайте высококачественный результат с помощью ${formData.name.trim()}`,
        },
        keywords: [
          formData.name.toLowerCase().trim(),
          formData.category.toLowerCase(),
          formData.pricingPlan,
          ...formData.description.toLowerCase().split(/\W+/).filter(w => w.length >= 3),
        ],
        submittedBy: user.email || 'Utente Registrato',
      };

      // 1. Save to Supabase user_tools (anti-blocco: wrapped in try/catch)
      try {
        await supabase.from('user_tools').insert([
          {
            id: newTool.id,
            name: newTool.name,
            category: newTool.category,
            pricing_plan: newTool.pricingPlan,
            url: newTool.affiliateUrl,
            description: formData.description.trim(),
            utility: formData.utility.trim(),
            sample_prompt: formData.samplePrompt.trim(),
            user_id: userId || null,
            created_at: new Date().toISOString(),
          }
        ]);
      } catch (err: any) {
        console.warn('Supabase user_tools fallback to localStorage:', err?.message);
      }

      // 2. Save in localStorage as reliable fallback anti-blocco
      saveStoredUserTool(newTool);

      // 3. Inform parent component
      onToolPublished(newTool);
      setPublishedTool(newTool);
    } catch (err: any) {
      console.error('Publish error:', err);
      setErrorMsg(err.message || 'Errore durante la pubblicazione del tool.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setPublishedTool(null);
    setFormData({
      name: '',
      url: '',
      category: 'Siti & App',
      pricingPlan: 'freemium',
      imageUrl: '',
      description: '',
      utility: '',
      samplePrompt: '',
    });
    setErrorMsg(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fadeIn overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                Pubblica il Tuo Progetto AI
              </h2>
              <p className="text-xs text-slate-400">
                Mostra il tuo tool a migliaia di creatori su Klybot AI Hub
              </p>
            </div>
          </div>
          <button
            onClick={handleReset}
            className="text-slate-400 hover:text-white p-2 rounded-xl hover:bg-slate-800 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {publishedTool ? (
          /* Success Screen */
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-3xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto shadow-xl shadow-emerald-500/10">
              <CheckCircle className="w-8 h-8" />
            </div>

            <div className="space-y-2 max-w-md mx-auto">
              <h3 className="text-2xl font-black text-white">
                Progetto Pubblicato con Successo! 🎉
              </h3>
              <p className="text-sm text-slate-300">
                <strong className="text-white">{publishedTool.name}</strong> è ora attivo nel catalogo e rintracciabile all'istante tramite la ricerca AI.
              </p>
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={handleReset}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-sm transition shadow-lg shadow-emerald-600/30 cursor-pointer"
              >
                Chiudi e visualizza nel catalogo 🚀
              </button>
            </div>
          </div>
        ) : (
          /* Publication Form */
          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
            {errorMsg && (
              <div className="p-3.5 rounded-2xl bg-rose-950/50 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Tool Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-indigo-400" /> Nome Tool / Progetto *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Es. Kling AI, AudioPro, FastWeb..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-indigo-500 transition"
                />
              </div>

              {/* Official Link / URL */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-indigo-400" /> Link Ufficiale / URL *
                </label>
                <input
                  type="text"
                  required
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  placeholder="https://mio-tool.ai oppure https://..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-indigo-500 transition"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Category */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> Categoria / Modalità
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-indigo-500 transition"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Pricing Plan */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <DollarSign className="w-3.5 h-3.5 text-indigo-400" /> Piano di Prezzo
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, pricingPlan: 'free' })}
                    className={`py-2 rounded-xl text-xs font-bold transition cursor-pointer border ${
                      formData.pricingPlan === 'free'
                        ? 'bg-emerald-600 text-white border-emerald-500 shadow-md shadow-emerald-600/20'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                    }`}
                  >
                    🎁 Gratuito
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, pricingPlan: 'freemium' })}
                    className={`py-2 rounded-xl text-xs font-bold transition cursor-pointer border ${
                      formData.pricingPlan === 'freemium'
                        ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/20'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                    }`}
                  >
                    ⚡ Freemium
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, pricingPlan: 'paid' })}
                    className={`py-2 rounded-xl text-xs font-bold transition cursor-pointer border ${
                      formData.pricingPlan === 'paid'
                        ? 'bg-purple-600 text-white border-purple-500 shadow-md shadow-purple-600/20'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                    }`}
                  >
                    💎 A Pagamento
                  </button>
                </div>
              </div>
            </div>

            {/* Image URL (Optional) */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <ImageIcon className="w-3.5 h-3.5 text-indigo-400" /> URL Immagine / Logo (opzionale)
                </span>
                <span className="text-[10px] text-slate-500">Se vuoto, useremo una grafica premium</span>
              </label>
              <input
                type="text"
                value={formData.imageUrl}
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                placeholder="https://... (lascia vuoto per assegnazione automatica)"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-indigo-500 transition"
              />
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-indigo-400" /> Descrizione Dettagliata *
              </label>
              <textarea
                required
                rows={2}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Cosa fa il tuo strumento AI, punti di forza e a chi si rivolge..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-indigo-500 transition resize-none"
              />
            </div>

            {/* Utility */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Wrench className="w-3.5 h-3.5 text-indigo-400" /> Utilità Pratica (a cosa serve nel concreto)
              </label>
              <input
                type="text"
                value={formData.utility}
                onChange={(e) => setFormData({ ...formData, utility: e.target.value })}
                placeholder="Es. Perfetto per creare spot TikTok, clonare voci realistiche, generare mockup..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-indigo-500 transition"
              />
            </div>

            {/* Sample Prompt */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-indigo-400" /> Prompt Consigliato / Pronto da Copiare
              </label>
              <input
                type="text"
                value={formData.samplePrompt}
                onChange={(e) => setFormData({ ...formData, samplePrompt: e.target.value })}
                placeholder="Es. Video 4k di una modella in passerella al tramonto..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-indigo-500 transition"
              />
            </div>

            {/* Actions */}
            <div className="pt-3 flex items-center gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="flex-1 py-3 rounded-xl border border-slate-800 text-slate-300 hover:bg-slate-800 text-xs sm:text-sm font-semibold transition cursor-pointer"
              >
                Annulla
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition shadow-lg shadow-emerald-600/30 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Pubblicazione in corso...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" /> Pubblica Progetto Ora
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
