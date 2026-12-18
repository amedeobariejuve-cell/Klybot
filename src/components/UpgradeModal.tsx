import React, { useState } from 'react';
import { X, Zap, Check, Sparkles, Mail, ArrowRight } from 'lucide-react';
import { CreditPackage, UserProfile } from '../types';

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddCredits: (amount: number, planName: string) => void;
  user: UserProfile;
}

const PACKAGES: CreditPackage[] = [
  { id: 'starter', name: 'Starter Pack', credits: 25, price: '€9' },
  { id: 'pro', name: 'Pro Studio', credits: 100, price: '€29', popular: true },
  { id: 'unlimited', name: 'Agency Unlimited', credits: 500, price: '€79' },
];

export const UpgradeModal: React.FC<UpgradeModalProps> = ({
  isOpen,
  onClose,
  user,
}) => {
  const [selectedPkg, setSelectedPkg] = useState<CreditPackage | null>(null);

  if (!isOpen) return null;

  const handleSelectPackage = (pkg: CreditPackage) => {
    setSelectedPkg(pkg);
  };

  const handleReset = () => {
    setSelectedPkg(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                Ricarica Crediti AI <Sparkles className="w-4 h-4 text-amber-400" />
              </h2>
              <p className="text-sm text-slate-400">
                Il tuo piano attuale: <span className="text-indigo-400 font-medium">{user.plan}</span>
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              handleReset();
              onClose();
            }}
            className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {selectedPkg ? (
          /* Confirmation Screen */
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mx-auto shadow-lg">
              <Mail className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-white">Pacchetto Selezionato: {selectedPkg.name} ({selectedPkg.credits} Crediti)</h3>
              <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                I pagamenti automatici sono in fase di attivazione. Per richiedere crediti extra o accesso anticipato scrivi a <strong className="text-indigo-400">MultiserviceAi@outlook.com</strong>
              </p>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={handleReset}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-slate-800 text-slate-300 hover:bg-slate-800 text-sm font-medium transition"
              >
                Torna ai piani
              </button>
              <a
                href={`mailto:MultiserviceAi@outlook.com?subject=Richiesta Crediti - ${encodeURIComponent(selectedPkg.name)}&body=Salve,%0Adesidero acquistare il pacchetto ${encodeURIComponent(selectedPkg.name)} (${selectedPkg.credits} crediti al prezzo di ${selectedPkg.price}). Per favore fatemi sapere come procedere con il pagamento.%0A%0AEmail utente: ${encodeURIComponent(user.email)}`}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2"
              >
                Invia Email a MultiserviceAi@outlook.com <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        ) : (
          /* Packages Grid */
          <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`relative rounded-xl p-5 flex flex-col justify-between border transition-all ${
                  pkg.popular
                    ? 'bg-indigo-950/30 border-indigo-500/50 shadow-lg shadow-indigo-500/10 scale-105'
                    : 'bg-slate-950/50 border-slate-800 hover:border-slate-700'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full shadow">
                    Più Popolare
                  </div>
                )}

                <div>
                  <h3 className="text-lg font-semibold text-white">{pkg.name}</h3>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-white">{pkg.price}</span>
                    <span className="text-xs text-slate-400">una tantum</span>
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-800/80 space-y-2.5">
                    <div className="flex items-center gap-2 text-sm text-slate-300">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span className="font-bold text-indigo-300">{pkg.credits} Crediti AI</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-300">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Esportazione HTML illimitata</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-300">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Supporto Prioritario</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleSelectPackage(pkg)}
                  className={`mt-6 w-full py-2.5 px-4 rounded-xl font-medium text-sm transition shadow-md flex items-center justify-center gap-2 ${
                    pkg.popular
                      ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30'
                      : 'bg-slate-800 hover:bg-slate-700 text-white'
                  }`}
                >
                  <Zap className="w-4 h-4" /> Seleziona Piano
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Footer info */}
        <div className="px-6 py-4 bg-slate-950/60 border-t border-slate-800 text-center text-xs text-slate-400">
          Assistenza e supporto crediti attivi via email a MultiserviceAi@outlook.com
        </div>
      </div>
    </div>
  );
};
