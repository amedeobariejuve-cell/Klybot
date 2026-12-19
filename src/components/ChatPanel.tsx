import React, { useState, useRef, useEffect } from 'react';
import { Send, Image as ImageIcon, Sparkles, Layout, Briefcase, ShoppingBag, X, Bot, User, Loader2 } from 'lucide-react';
import { ChatMessage } from '../types';

interface ChatPanelProps {
  messages: ChatMessage[];
  onSendMessage: (prompt: string, image?: { data: string; mime_type: string }) => void;
  isLoading: boolean;
}

const QUICK_PROMPTS = [
  {
    title: 'Landing page SaaS',
    icon: Layout,
    prompt: 'Crea una landing page SaaS moderna e futuristica per una piattaforma AI di analisi dati, con sezione eroi, metriche impressionanti, griglia di funzionalità con icone, testimonianze clienti e sezione prezzi.',
  },
  {
    title: 'Portfolio creativo',
    icon: Briefcase,
    prompt: 'Crea un portfolio creativo minimalista e di lusso per un UX/UI Designer senior, con galleria di progetti interattiva, sezione biografia, competenze tecniche e form di contatto elegante.',
  },
  {
    title: 'Dashboard e-commerce',
    icon: ShoppingBag,
    prompt: 'Crea una dashboard e-commerce moderna in tema scuro per un negozio di sneaker di lusso, con statistiche vendite in tempo reale, tabella ordini recenti, grafici e gestione prodotti.',
  },
];

export const ChatPanel: React.FC<ChatPanelProps> = ({
  messages,
  onSendMessage,
  isLoading,
}) => {
  const [input, setInput] = useState('');
  const [attachedImage, setAttachedImage] = useState<{ data: string; mime_type: string; preview: string } | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if ((!input.trim() && !attachedImage) || isLoading) return;

    onSendMessage(
      input.trim() || 'Genera o modifica il sito in base all\'immagine allegata.',
      attachedImage ? { data: attachedImage.data, mime_type: attachedImage.mime_type } : undefined
    );
    setInput('');
    setAttachedImage(null);
  };

  const handleQuickPrompt = (promptText: string) => {
    setInput(promptText);
    textInputRef.current?.focus();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const base64String = (reader.result as string).split(',')[1];
      setAttachedImage({
        data: base64String,
        mime_type: file.type,
        preview: reader.result as string,
      });
    };
    reader.readAsDataURL(file);
  };

  return (
    <aside className="w-full lg:w-[32%] xl:w-[30%] h-full flex flex-col bg-slate-900/90 border-r border-slate-800 relative z-20">
      {/* Panel Header */}
      <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/40">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <h2 className="text-sm font-semibold text-white">Generatore AI & Chat</h2>
        </div>
        <span className="text-xs text-slate-400 font-mono">Modello: Gemini</span>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-6">
            <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shadow-xl">
              <Sparkles className="w-7 h-7 animate-pulse" />
            </div>
            <div className="space-y-2">
              <h3 className="text-base font-bold text-white">Cosa vuoi creare oggi?</h3>
              <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
                Scrivi una descrizione dettagliata del sito web o dell'interfaccia UI che desideri generare in tempo reale.
              </p>
            </div>

            {/* Quick Prompts */}
            <div className="w-full space-y-2.5 pt-2">
              <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider text-left">
                Prompt Rapidi Consigliati
              </div>
              {QUICK_PROMPTS.map((qp, idx) => {
                const Icon = qp.icon;
                return (
                  <button
                    key={idx}
                    onClick={() => handleQuickPrompt(qp.prompt)}
                    disabled={isLoading}
                    className="w-full text-left p-3 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-indigo-500/50 hover:bg-slate-800/80 transition flex items-center gap-3 group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:scale-105 transition">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold text-white group-hover:text-indigo-300 transition">
                        {qp.title}
                      </div>
                      <div className="text-[11px] text-slate-400 leading-relaxed">
                        {qp.prompt}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 text-sm ${
                msg.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.role === 'assistant' && (
                <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white shrink-0 mt-0.5 shadow-md">
                  <Bot className="w-4 h-4" />
                </div>
              )}
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-indigo-600 text-white rounded-br-xs shadow-md shadow-indigo-600/20'
                    : 'bg-slate-950/80 border border-slate-800 text-slate-200 rounded-bl-xs'
                }`}
              >
                {msg.image && (
                  <div className="mb-2 rounded-lg overflow-hidden border border-slate-700 max-h-40">
                    <img src={`data:image/png;base64,${msg.image}`} alt="Allegato" className="w-full h-full object-cover" />
                  </div>
                )}
                <div className="whitespace-pre-wrap text-xs sm:text-sm">{msg.text}</div>
                <div
                  className={`text-[10px] mt-1 text-right ${
                    msg.role === 'user' ? 'text-indigo-200' : 'text-slate-400'
                  }`}
                >
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
              {msg.role === 'user' && (
                <div className="w-7 h-7 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 shrink-0 mt-0.5">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))
        )}

        {isLoading && (
          <div className="flex gap-3 justify-start items-center animate-pulse">
            <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white shrink-0 shadow-md">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl px-4 py-3 text-slate-400 text-xs flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-indigo-400" />
              <span>Gemini sta progettando e generando il codice HTML/Tailwind...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form Area */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/60">
        {attachedImage && (
          <div className="mb-3 relative inline-block">
            <img src={attachedImage.preview} alt="Anteprima allegato" className="w-16 h-16 rounded-xl object-cover border border-indigo-500/50 shadow" />
            <button
              onClick={() => setAttachedImage(null)}
              className="absolute -top-2 -right-2 bg-rose-600 text-white rounded-full p-1 hover:bg-rose-500 shadow"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        )}

        <form onSubmit={handleSend} className="relative flex items-center">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="absolute left-3 text-slate-400 hover:text-white transition p-1.5 rounded-lg hover:bg-slate-800"
            title="Allega screenshot o wireframe di riferimento"
          >
            <ImageIcon className="w-4 h-4" />
          </button>
          <input
            ref={textInputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onFocus={() => {
              setTimeout(() => {
                textInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }, 300);
            }}
            placeholder="Scrivi una modifica o un nuovo prompt..."
            disabled={isLoading}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-11 pr-12 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-indigo-500 transition placeholder:text-slate-500 disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={(!input.trim() && !attachedImage) || isLoading}
            className="absolute right-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-600 text-white p-2 rounded-lg transition shadow-md shadow-indigo-600/30 disabled:shadow-none cursor-pointer disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
        <div className="mt-2 text-[10px] text-slate-400 text-center flex items-center justify-center gap-1">
          <span>Ogni generazione o modifica scala <strong className="text-amber-400">1 credito</strong></span>
        </div>
      </div>
    </aside>
  );
};
