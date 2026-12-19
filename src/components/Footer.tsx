import React from 'react';

interface FooterProps {
  onOpenLegal: (type: 'terms' | 'privacy') => void;
  onOpenContact: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenLegal,
  onOpenContact,
}) => {
  return (
    <footer className="hidden md:flex h-10 bg-slate-950 border-t border-slate-900 px-4 sm:px-6 items-center justify-between text-[11px] text-slate-400 shrink-0 select-none z-30">
      <div>
        © 2026 Klybot - Tutti i diritti riservati
      </div>
      <div className="flex items-center gap-4 sm:gap-6">
        <button
          onClick={() => onOpenLegal('terms')}
          className="hover:text-white transition"
        >
          Termini e Condizioni
        </button>
        <button
          onClick={() => onOpenLegal('privacy')}
          className="hover:text-white transition"
        >
          Privacy Policy
        </button>
        <button
          onClick={onOpenContact}
          className="hover:text-white transition"
        >
          Contatti & Supporto
        </button>
      </div>
    </footer>
  );
};
