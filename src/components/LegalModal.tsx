import React from 'react';
import { X, ShieldCheck, FileText } from 'lucide-react';

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'terms' | 'privacy';
}

export const LegalModal: React.FC<LegalModalProps> = ({
  isOpen,
  onClose,
  type,
}) => {
  if (!isOpen) return null;

  const isTerms = type === 'terms';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fadeIn">
      <div className="relative w-full max-w-2xl max-h-[85vh] bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800 bg-slate-950/40 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              {isTerms ? <FileText className="w-5 h-5" /> : <ShieldCheck className="w-5 h-5" />}
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">
                {isTerms ? 'Termini e Condizioni di Servizio' : 'Privacy Policy & GDPR'}
              </h2>
              <p className="text-xs text-slate-400">Klybot - Piattaforma SaaS di Generazione UI con AI</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Scroll Area */}
        <div className="p-6 overflow-y-auto space-y-4 text-sm text-slate-300 leading-relaxed">
          {isTerms ? (
            <>
              <h3 className="text-white font-semibold text-base">1. Accettazione dei Termini</h3>
              <p>
                Utilizzando Klybot ("il Servizio"), l'utente accetta integralmente i presenti Termini e Condizioni. Il servizio è fornito per la generazione di siti web, landing page e interfacce utente tramite intelligenza artificiale.
              </p>

              <h3 className="text-white font-semibold text-base">2. Proprietà del Codice</h3>
              <p>
                Tutto il codice HTML, CSS e JavaScript generato tramite i prompt dell'utente sulla piattaforma Klybot è di proprietà esclusiva dell'utente, che gode di diritti completi di utilizzo, modifica ed esportazione senza alcuna restrizione d'uso commerciale o personale.
              </p>

              <h3 className="text-white font-semibold text-base">3. Gestione dei Crediti</h3>
              <p>
                La generazione e la modifica dei siti web scalano crediti dal saldo dell'account utente. I crediti acquistati non sono rimborsabili e rimangono attivi sul profilo secondo i termini del pacchetto selezionato. Eventuali richieste di crediti extra possono essere indirizzate a MultiserviceAi@outlook.com.
              </p>

              <h3 className="text-white font-semibold text-base">4. Limitazione di Responsabilità</h3>
              <p>
                Klybot utilizza modelli avanzati di intelligenza artificiale per generare codice in tempo reale. Sebbene la qualità sia elevata, l'utente è tenuto a verificare e testare il codice prima di utilizzarlo in ambienti di produzione critici.
              </p>
            </>
          ) : (
            <>
              <h3 className="text-white font-semibold text-base">1. Informativa sul Trattamento dei Dati Personali (GDPR)</h3>
              <p>
                Ai sensi del Regolamento UE 2016/679 (GDPR), Klybot tutela la privacy dei propri utenti. I dati raccolti (nome, indirizzo email e preferenze di account) vengono trattati esclusivamente per l'erogazione del servizio di generazione AI e l'assistenza clienti.
              </p>

              <h3 className="text-white font-semibold text-base">2. Finalità e Conservazione</h3>
              <p>
                I dati personali non vengono ceduti a terzi. Le conversazioni e i prompt inseriti nella chat sono protetti e gestiti con standard di sicurezza elevati. L'utente può richiedere in qualsiasi momento la cancellazione del proprio account e dei dati associati scrivendo a MultiserviceAi@outlook.com.
              </p>

              <h3 className="text-white font-semibold text-base">3. Cookie e LocalStorage</h3>
              <p>
                L'applicazione utilizza il salvataggio locale (LocalStorage) del browser esclusivamente per mantenere lo stato della sessione, le preferenze di visualizzazione e i crediti dell'utente, senza tracciamenti pubblicitari invasivi.
              </p>
            </>
          )}
        </div>

        {/* Footer actions */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/60 flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition shadow-md shadow-indigo-600/30"
          >
            Ho capito
          </button>
        </div>
      </div>
    </div>
  );
};
