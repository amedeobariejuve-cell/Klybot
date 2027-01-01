import React from 'react';
import { Award, MapPin, Star, Sparkles } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#1B3B2B] to-[#12271C] text-[#FAF9F6] py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      {/* Background Subtle Pattern Overlay */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="max-w-5xl mx-auto text-center relative z-10 space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-semibold tracking-wider uppercase">
          <Sparkles className="w-3.5 h-3.5" /> Edizione Ufficiale Milano 2027
        </div>

        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1]">
          Chi è davvero <br />
          <span className="text-[#D4AF37] italic">Il Migliore di Milano?</span>
        </h1>

        <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#FAF9F6]/80 font-light leading-relaxed">
          La sfida gastronomica definitiva tra i quartieri meneghini. Ogni zona elegge il proprio campione attraverso il giudizio unito di appassionati e critici.
        </p>

        {/* Highlights / Stats */}
        <div className="grid grid-cols-3 gap-3 sm:gap-6 max-w-2xl mx-auto pt-6 border-t border-[#FAF9F6]/15">
          <div className="space-y-1">
            <div className="font-serif text-2xl sm:text-3xl font-bold text-[#D4AF37]">9</div>
            <div className="text-[11px] sm:text-xs text-[#FAF9F6]/70 uppercase tracking-wider">Quartieri in Gara</div>
          </div>
          <div className="space-y-1 border-x border-[#FAF9F6]/15 px-2">
            <div className="font-serif text-2xl sm:text-3xl font-bold text-[#D4AF37]">40 pt</div>
            <div className="text-[11px] sm:text-xs text-[#FAF9F6]/70 uppercase tracking-wider">Scala di Valutazione</div>
          </div>
          <div className="space-y-1">
            <div className="font-serif text-2xl sm:text-3xl font-bold text-[#D4AF37]">100%</div>
            <div className="text-[11px] sm:text-xs text-[#FAF9F6]/70 uppercase tracking-wider">Trasparenza Giuria</div>
          </div>
        </div>
      </div>
    </section>
  );
};
