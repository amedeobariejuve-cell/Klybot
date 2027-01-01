import React from 'react';
import { X, Award, Star, ShieldCheck, CheckCircle } from 'lucide-react';

interface MethodModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MethodModal: React.FC<MethodModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#FAF9F6] border border-[#E5E0D8] rounded-3xl shadow-2xl overflow-hidden p-8 space-y-6 my-8">
        <button onClick={onClose} className="absolute top-5 right-5 text-gray-400 hover:text-black">
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[#1B3B2B] text-[#D4AF37] flex items-center justify-center mx-auto shadow-md">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-[#1C1B18]">
            Il Metodo di Giuria & La Scala a 40 Punti
          </h3>
          <p className="text-xs text-gray-600">
            Come viene eletto Il Migliore di Milano e il Campione di ciascun quartiere
          </p>
        </div>

        <div className="space-y-4 text-xs sm:text-sm text-gray-700 font-light leading-relaxed">
          <p>
            <strong>Il Migliore di Milano</strong> non si basa su recensioni anonime o algoritmi opachi, ma su una giuria rigorosa composta da appassionati, critici gastronomici e ristoratori che valutano ogni locale su 4 pilastri fondamentali (da 1 a 10 ciascuno):
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="bg-white p-4 rounded-2xl border border-[#E5E0D8] space-y-1">
              <div className="font-bold text-[#1B3B2B] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#C85A32]" /> 1. Storia & Identità (1-10)
              </div>
              <p className="text-xs text-gray-500 font-light">Radici nella tradizione milanese, continuità familiare e autenticità del locale nel quartiere.</p>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#E5E0D8] space-y-1">
              <div className="font-bold text-[#1B3B2B] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#C85A32]" /> 2. Atmosfera & Locale (1-10)
              </div>
              <p className="text-xs text-gray-500 font-light">Accoglienza, design degli interni, comfort e spirito tipico della zona.</p>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#E5E0D8] space-y-1">
              <div className="font-bold text-[#1B3B2B] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#C85A32]" /> 3. Qualità dei Piatti (1-10)
              </div>
              <p className="text-xs text-gray-500 font-light">Materia prima, rispetto delle ricette, esecuzione impeccabile e sapore memorabile.</p>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#E5E0D8] space-y-1">
              <div className="font-bold text-[#1B3B2B] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#C85A32]" /> 4. Conto & Coerenza (1-10)
              </div>
              <p className="text-xs text-gray-500 font-light">Rapporto qualità/prezzo onesto e trasparenza del conto finale.</p>
            </div>
          </div>

          <div className="p-4 bg-[#1B3B2B]/5 rounded-2xl border border-[#1B3B2B]/20 text-xs text-[#1B3B2B] font-medium flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-[#1B3B2B] shrink-0" />
            <span>Ogni utente registrato può votare una sola volta per ciascun ristorante per garantire equità e meritocrazia nella classifica.</span>
          </div>
        </div>

        <div className="text-center pt-2">
          <button
            onClick={onClose}
            className="px-8 py-3 bg-[#1B3B2B] text-white font-bold rounded-xl text-xs hover:bg-[#1B3B2B]/90 transition cursor-pointer"
          >
            Ho Compreso, Inizia Esplorazione
          </button>
        </div>
      </div>
    </div>
  );
};
