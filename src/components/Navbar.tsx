import React from 'react';
import { UtensilsCrossed, Shield, User as UserIcon, LogOut, PlusCircle, Award } from 'lucide-react';
import { UserProfile } from '../types';

interface NavbarProps {
  user: UserProfile | null;
  onOpenAuth: () => void;
  onOpenOwnerModal: () => void;
  onOpenMethod: () => void;
  onLogout: () => void;
  onResetFilter: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  user,
  onOpenAuth,
  onOpenOwnerModal,
  onOpenMethod,
  onLogout,
  onResetFilter,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/90 backdrop-blur-md border-b border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={onResetFilter}
          className="flex items-center gap-3 text-left group cursor-pointer"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#1B3B2B] text-[#D4AF37] flex items-center justify-center shadow-md group-hover:scale-105 transition">
            <UtensilsCrossed className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-serif text-xl sm:text-2xl font-bold text-[#1C1B18] tracking-tight">
              Il Migliore <span className="text-[#C85A32]">di Milano</span>
            </h1>
            <p className="text-[11px] font-medium text-[#1B3B2B]/70 tracking-widest uppercase">
              La Sfida dei Quartieri
            </p>
          </div>
        </button>

        {/* Navigation Actions */}
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            onClick={onOpenMethod}
            className="hidden md:flex items-center gap-1.5 text-xs font-semibold text-[#1C1B18] hover:text-[#C85A32] transition py-2 px-3 rounded-lg hover:bg-[#E5E0D8]/40"
          >
            <Award className="w-4 h-4 text-[#D4AF37]" />
            <span>Il Metodo di Giuria</span>
          </button>

          <button
            onClick={onOpenOwnerModal}
            className="flex items-center gap-1.5 bg-[#1B3B2B] hover:bg-[#1B3B2B]/90 text-white font-semibold px-3.5 py-2.5 rounded-xl text-xs sm:text-sm transition shadow-sm cursor-pointer"
          >
            <PlusCircle className="w-4 h-4 text-[#D4AF37]" />
            <span className="hidden sm:inline">Area Ristoratori</span>
            <span className="sm:hidden">Ristoratori</span>
          </button>

          {user ? (
            <div className="flex items-center gap-3 pl-2 border-l border-[#E5E0D8]">
              <div className="hidden lg:block text-right">
                <div className="text-xs font-bold text-[#1C1B18]">{user.name}</div>
                <div className="text-[10px] text-[#1B3B2B]/70">{user.email}</div>
              </div>
              <button
                onClick={onLogout}
                className="p-2 rounded-xl bg-[#E5E0D8]/60 hover:bg-[#E5E0D8] text-[#1C1B18] transition cursor-pointer"
                title="Esci"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-1.5 bg-[#C85A32] hover:bg-[#C85A32]/90 text-white font-semibold px-4 py-2.5 rounded-xl text-xs sm:text-sm transition shadow-sm cursor-pointer"
            >
              <UserIcon className="w-4 h-4" />
              <span>Accedi / Giuria</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
