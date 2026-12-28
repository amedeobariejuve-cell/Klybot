import React, { useState } from 'react';
import { X, Sparkles, Zap, Check, Star, ShieldCheck, ArrowRight, ExternalLink, Mail, Award, CheckCircle } from 'lucide-react';
import { DirectoryTool } from '../data/aiToolsDirectory';
import { UserProfile } from '../types';

interface BoostModalProps {
  isOpen: boolean;
  onClose: () => void;
  credits: number;
  onDeductCredits: (amount: number) => boolean;
  onOpenUpgrade: () => void;
  user: UserProfile;
  tools: DirectoryTool[];
  initialToolId?: string;
  onBoostActivated: (toolId: string, planName: string) => void;
}

interface BoostPackage {
  id: string;
  name: string;
  credits: number;
  price: string;
  duration: string;
  popular?: boolean;
  agency?: boolean;
  badge: string;
  features: string[];
}

const BOOST_PACKAGES: BoostPackage[] = [
  {
    id: 'boost-7d',
    name: 'Boost 7 Giorni',
    credits: 100,
    price: '19€',
    duration: '7 Giorni',
    badge: 'Starter Boost',
    features: [
      '1ª posizione garantita nelle ricerche',
      'Badge dorato ⭐ In Evidenza',
      'Bordo luminoso dorato sulla scheda',
      'Fino a 5x più click e visite',
    ],
  },
  {
    id: 'boost-30d',
    name: 'Pro Top 30 Giorni',
    credits: 300,
    price: '49€',
    duration: '30 Giorni',
    popular: true,
    badge: 'Più Efficace 🔥',
    features: [
      'Top 1 assoluto in tutte le categorie',
      'Priorità massima nella Ricerca AI Chat',
      'Bordo dorato & viola VIP ad alta visibilità',
      'Link diretto al tuo sito sempre in evidenza',
      'Fino a 15x più click garantiti',
    ],
  },
  {
    id: 'boost-agency',
    name: 'Agency Illimitato',
    credits: 600,
    price: '99€/mese',
    duration: 'Mensile',
    agency: true,
    badge: 'Massima Visibilità 👑',
    features: [
      'Top 1 permanente per tutti i tuoi progetti',
      'Nessun limite di ricerche o impression',
      'Badge Esclusivo Klybot Partner',
      'Supporto prioritario WhatsApp / Email',
    ],
  },
];

export const BoostModal: React.FC<BoostModalProps> = ({
  isOpen,
  onClose,
  credits,
  onDeductCredits,
  onOpenUpgrade,
  user,
  tools,
  initialToolId,
  onBoostActivated,
}) => {
  const [selectedToolId, setSelectedToolId] = useState<string>(
    initialToolId || (tools.length > 0 ? tools[0].id : '')
  );
  const [selectedPkg, setSelectedPkg] = useState<BoostPackage>(BOOST_PACKAGES[1]); // Default to Pro 30d
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  React.useEffect(() => {
    if (initialToolId) {
      setSelectedToolId(initialToolId);
    } else if (tools.length > 0 && !selectedToolId) {
      setSelectedToolId(tools[0].id);
    }
  }, [initialToolId, tools]);

  if (!isOpen) return null;

  const targetTool = tools.find((t) => t.id === selectedToolId) || tools[0];

  const handleActivateWithCredits = () => {
    if (!targetTool) return;

    if (credits < selectedPkg.credits) {
      // not enough credits
      return;
    }

    const success = onDeductCredits(selectedPkg.credits);
    if (success) {
      onBoostActivated(targetTool.id, selectedPkg.name);
      setSuccessMsg(`🚀 Fantastico! Il boost per "${targetTool.name}" è ora attivo in 1ª posizione!`);
      setTimeout(() => {
        setSuccessMsg(null);
        onClose();
      }, 2500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-fadeIn overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-slate-900 border border-amber-500/30 rounded-3xl shadow-2xl shadow-amber-500/10 overflow-hidden my-8">
        {/* Glow behind */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl -z-10 pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800 bg-slate-950/80">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-amber-500/20">
              <Sparkles className="w-6 h-6 fill-slate-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-black text-white">
                  🚀 Boost & Abbonamenti Visibilità
                </h2>
                <span className="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded-full font-bold">
                  ⭐ Top 1 Garantito
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Porta il tuo progetto AI in prima posizione nelle ricerche e in cima al catalogo
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-2 rounded-xl hover:bg-slate-800 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {successMsg ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-3xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 mx-auto">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white">{successMsg}</h3>
              <p className="text-xs text-slate-300">Reindirizzamento al catalogo in corso...</p>
            </div>
          ) : (
            <>
              {/* User Balance & Tool Selection Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950/70 border border-slate-800 p-4 rounded-2xl">
                {/* Credit Balance */}
                <div className="flex items-center justify-between sm:justify-start sm:gap-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                      <Zap className="w-5 h-5 fill-amber-400" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Il Tuo Saldo</span>
                      <span className="text-sm sm:text-base font-extrabold text-white">
                        {credits} <span className="text-amber-400 text-xs font-semibold">Crediti AI</span>
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenUpgrade();
                    }}
                    className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition shadow-sm cursor-pointer"
                  >
                    + Ricarica
                  </button>
                </div>

                {/* Tool to Boost */}
                <div className="flex flex-col justify-center">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">
                    Tool da Promuovere in 1ª Posizione:
                  </label>
                  <select
                    value={selectedToolId}
                    onChange={(e) => setSelectedToolId(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white font-semibold focus:outline-none focus:border-amber-500 transition cursor-pointer"
                  >
                    {tools.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name} ({t.category}) {t.isSponsored ? '⭐ Già In Evidenza' : ''}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 3 Boost Packages Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {BOOST_PACKAGES.map((pkg) => {
                  const isSelected = selectedPkg.id === pkg.id;
                  const canAfford = credits >= pkg.credits;

                  return (
                    <div
                      key={pkg.id}
                      onClick={() => setSelectedPkg(pkg)}
                      className={`relative rounded-2xl p-5 border transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'bg-gradient-to-b from-amber-500/15 via-slate-900 to-slate-900 border-amber-500/80 shadow-xl shadow-amber-500/10 ring-1 ring-amber-500/30'
                          : 'bg-slate-950/40 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {pkg.popular && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 text-[10px] font-black uppercase tracking-wider px-3 py-0.5 rounded-full shadow-md">
                          {pkg.badge}
                        </div>
                      )}
                      {pkg.agency && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-[10px] font-black uppercase tracking-wider px-3 py-0.5 rounded-full shadow-md">
                          {pkg.badge}
                        </div>
                      )}

                      <div className="space-y-3">
                        <div className="flex items-center justify-between pt-1">
                          <h4 className="font-bold text-white text-sm">{pkg.name}</h4>
                          <span className="text-[10px] text-slate-400 font-semibold">{pkg.duration}</span>
                        </div>

                        <div>
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-2xl sm:text-3xl font-black text-white">{pkg.credits}</span>
                            <span className="text-xs text-amber-400 font-bold">Crediti</span>
                          </div>
                          <p className="text-[11px] text-slate-400">oppure <strong className="text-white">{pkg.price}</strong> una tantum</p>
                        </div>

                        <div className="pt-2 border-t border-slate-800 space-y-2">
                          {pkg.features.map((feat, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                              <Check className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                              <span className="leading-tight">{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 mt-2">
                        <div
                          className={`w-full py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                            isSelected
                              ? 'bg-amber-500 text-slate-950 font-black'
                              : 'bg-slate-800 text-slate-300 hover:text-white'
                          }`}
                        >
                          {isSelected ? 'Selezionato' : 'Scegli Piano'}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Action Box */}
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                      Riepilogo: <span className="text-amber-400">{selectedPkg.name}</span>
                    </h4>
                    <p className="text-xs text-slate-400">
                      Promuove <strong className="text-white">{targetTool?.name || 'il tuo tool'}</strong> in 1ª posizione per {selectedPkg.duration}.
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="text-xs text-slate-400">Costo Richiesto:</span>
                    <div className="text-base sm:text-lg font-black text-amber-400">
                      {selectedPkg.credits} Crediti <span className="text-xs text-slate-400 font-normal">({selectedPkg.price})</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3 pt-2 border-t border-slate-800">
                  {credits >= selectedPkg.credits ? (
                    <button
                      type="button"
                      onClick={handleActivateWithCredits}
                      className="w-full sm:flex-1 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition shadow-lg shadow-amber-500/20 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 fill-slate-950" /> Attiva Subito con {selectedPkg.credits} Crediti
                    </button>
                  ) : (
                    <div className="w-full flex flex-col sm:flex-row items-center gap-3">
                      <div className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-rose-950/40 border border-rose-500/30 text-rose-300 text-xs font-semibold flex items-center gap-2">
                        <span>Crediti insufficienti ({credits}/{selectedPkg.credits})</span>
                      </div>
                      <a
                        href={`mailto:MultiserviceAi@outlook.com?subject=Richiesta Attivazione Boost - ${encodeURIComponent(selectedPkg.name)}&body=Salve,%0Adesidero attivare il piano di visibilità ${encodeURIComponent(selectedPkg.name)} (${selectedPkg.price}) per il tool "${encodeURIComponent(targetTool?.name || '')}".%0A%0AEmail utente: ${encodeURIComponent(user.email)}`}
                        className="w-full sm:flex-1 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition shadow-lg shadow-indigo-600/30 cursor-pointer"
                      >
                        <Mail className="w-4 h-4" /> Acquista con Fattura / Scrivi a MultiserviceAi@outlook.com
                      </a>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full sm:w-auto px-5 py-3 rounded-xl border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 text-xs font-semibold transition cursor-pointer"
                  >
                    Chiudi
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
