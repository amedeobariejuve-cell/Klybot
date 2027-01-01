import React from 'react';
import { UtensilsCrossed, Award } from 'lucide-react';

interface FooterProps {
  onOpenMethod: () => void;
  onOpenOwner: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenMethod, onOpenOwner }) => {
  return (
    <footer className="bg-[#12271C] text-[#FAF9F6] border-t border-[#1B3B2B] py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#D4AF37] text-[#1C1B18] flex items-center justify-center font-bold">
            <UtensilsCrossed className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif text-lg font-bold text-white">Il Migliore di Milano</h3>
            <p className="text-[11px] text-[#FAF9F6]/70 uppercase tracking-widest">La Sfida dei Quartieri</p>
          </div>
        </div>

        <div className="text-center text-xs text-[#FAF9F6]/70 space-y-1">
          <p>© 2027 Il Migliore di Milano. Tutti i diritti riservati.</p>
          <p>Piattaforma indipendente di critica gastronomica e valorizzazione dei quartieri meneghini.</p>
        </div>

        <div className="flex items-center justify-end gap-4 text-xs font-semibold">
          <button onClick={onOpenMethod} className="hover:text-[#D4AF37] transition cursor-pointer">
            Il Metodo
          </button>
          <button onClick={onOpenOwner} className="hover:text-[#D4AF37] transition cursor-pointer">
            Area Ristoratori
          </button>
        </div>
      </div>
    </footer>
  );
};
