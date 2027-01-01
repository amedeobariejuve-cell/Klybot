import React, { useState } from 'react';
import { DishPost, Neighborhood } from '../types';
import { Trophy, Award, Star, MapPin, Flame } from 'lucide-react';

interface RankingsViewProps {
  posts: DishPost[];
}

const NEIGHBORHOODS: Neighborhood[] = [
  'Tutti',
  'Brera',
  'Navigli',
  'Isola',
  'Centro Storico',
  'Porta Romana',
  'Paolo Sarpi',
  'Porta Venezia',
];

export const RankingsView: React.FC<RankingsViewProps> = ({ posts }) => {
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<Neighborhood | string>('Tutti');

  // Aggregate posts by restaurant
  const restaurantMap = new Map<string, {
    name: string;
    neighborhood: string;
    avatar: string;
    score: number;
    dishesCount: number;
    topDish: string;
    image: string;
  }>();

  posts.forEach(p => {
    const key = p.restaurantName;
    const current = restaurantMap.get(key) || {
      name: p.restaurantName,
      neighborhood: p.neighborhood,
      avatar: p.restaurantAvatar,
      score: 0,
      dishesCount: 0,
      topDish: p.dishName,
      image: p.image,
    };
    current.score += p.score;
    current.dishesCount += 1;
    restaurantMap.set(key, current);
  });

  const restaurantsList = Array.from(restaurantMap.values());

  const filtered = selectedNeighborhood === 'Tutti'
    ? restaurantsList
    : restaurantsList.filter(r => r.neighborhood.toLowerCase() === selectedNeighborhood.toLowerCase());

  const sortedRankings = [...filtered].sort((a, b) => b.score - a.score);

  return (
    <div className="h-full w-full bg-[#0F0F0E] text-white flex flex-col overflow-y-auto px-4 py-6 pb-24">
      
      {/* Header */}
      <div className="text-center space-y-2 mb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-bold uppercase tracking-wider">
          <Trophy className="w-3.5 h-3.5" /> Classifica Ufficiale in Tempo Reale
        </div>
        <h1 className="font-serif text-3xl font-bold">I Campioni di Milano</h1>
        <p className="text-xs text-white/60">Punteggi calcolati in base a interazioni, like e salvataggi della giuria</p>
      </div>

      {/* Neighborhood Filter */}
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-4 mb-4">
        {NEIGHBORHOODS.map(n => {
          const isSelected = selectedNeighborhood === n;
          return (
            <button
              key={n}
              onClick={() => setSelectedNeighborhood(n)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                isSelected
                  ? 'bg-[#D4AF37] text-black font-bold shadow-md shadow-[#D4AF37]/30'
                  : 'bg-white/10 text-white/80 hover:bg-white/20'
              }`}
            >
              {n}
            </button>
          );
        })}
      </div>

      {/* Rankings List */}
      <div className="space-y-3">
        {sortedRankings.length === 0 ? (
          <div className="text-center py-16 text-white/50 text-xs">
            Nessun ristorante in classifica per questa zona.
          </div>
        ) : (
          sortedRankings.map((r, idx) => {
            const rank = idx + 1;
            return (
              <div
                key={r.name}
                className={`flex items-center justify-between p-4 rounded-2xl border transition ${
                  rank === 1 ? 'bg-gradient-to-r from-[#1B3B2B]/60 to-[#14281E]/60 border-[#D4AF37]/60 shadow-xl' :
                  rank === 2 ? 'bg-white/10 border-white/20' :
                  rank === 3 ? 'bg-white/5 border-white/10' :
                  'bg-white/5 border-white/5'
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className={`w-8 h-8 rounded-xl flex items-center justify-center font-serif font-black text-xs shrink-0 ${
                    rank === 1 ? 'bg-[#D4AF37] text-black shadow-md' :
                    rank === 2 ? 'bg-gray-300 text-black' :
                    rank === 3 ? 'bg-amber-700 text-white' :
                    'bg-white/10 text-white'
                  }`}>
                    #{rank}
                  </span>

                  <img src={r.avatar} alt="" className="w-12 h-12 rounded-xl object-cover shrink-0 border border-white/20" />

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-serif font-bold text-sm text-white truncate">{r.name}</h3>
                      {rank === 1 && (
                        <span className="bg-[#D4AF37] text-black text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider shrink-0">
                          🏆 Campione
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-white/60 mt-0.5">
                      <span className="flex items-center gap-1 text-[#C85A32] font-semibold">
                        <MapPin className="w-3 h-3" /> {r.neighborhood}
                      </span>
                      <span>•</span>
                      <span>{r.dishesCount} piatti in gara</span>
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0 pl-3">
                  <div className="font-serif text-lg font-black text-[#D4AF37] flex items-center justify-end gap-1">
                    <Flame className="w-4 h-4 fill-[#D4AF37]" />
                    <span>{r.score}</span>
                  </div>
                  <div className="text-[10px] text-white/40 uppercase tracking-widest">Punti Giuria</div>
                </div>
              </div>
            );
          })
        )}
      </div>

    </div>
  );
};
