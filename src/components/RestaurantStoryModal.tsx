import React from 'react';
import { DishPost } from '../types';
import { X, MapPin, Award, Utensils, Star, ChefHat } from 'lucide-react';

interface RestaurantStoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  post: DishPost | null;
}

export const RestaurantStoryModal: React.FC<RestaurantStoryModalProps> = ({ isOpen, onClose, post }) => {
  if (!isOpen || !post) return null;

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#141412] border border-white/10 rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[85vh] flex flex-col text-white">
        
        {/* Cover Header */}
        <div className="relative h-48 bg-[#1B3B2B] shrink-0">
          <img src={post.image} alt={post.restaurantName} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141412] via-black/40 to-transparent" />
          
          <button onClick={onClose} className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition cursor-pointer z-10">
            <X className="w-4 h-4" />
          </button>

          <div className="absolute bottom-4 left-6 flex items-center gap-3">
            <img src={post.restaurantAvatar} alt="" className="w-14 h-14 rounded-2xl object-cover border-2 border-[#D4AF37] shadow-lg" />
            <div>
              <span className="bg-[#D4AF37] text-black font-bold text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                📍 {post.neighborhood} • Campione
              </span>
              <h2 className="font-serif text-2xl font-bold mt-1 text-white">{post.restaurantName}</h2>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider flex items-center gap-1.5">
              <ChefHat className="w-4 h-4" /> La Filosofia & Storia del Locale
            </h3>
            <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-light bg-white/5 p-4 rounded-2xl border border-white/10">
              {post.story}
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider flex items-center gap-1.5">
              <Utensils className="w-4 h-4" /> Piatto in Evidenza
            </h3>
            <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center justify-between gap-4">
              <div>
                <h4 className="font-serif font-bold text-white text-base">{post.dishName}</h4>
                <p className="text-xs text-white/60 font-light mt-1">{post.caption}</p>
              </div>
              <span className="font-serif font-bold text-[#D4AF37] text-lg shrink-0">€{post.price}</span>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-white/10 bg-[#0F0F0E] text-center">
          <button onClick={onClose} className="w-full py-3 bg-[#D4AF37] text-black font-bold rounded-xl text-xs hover:bg-[#D4AF37]/90 transition cursor-pointer">
            Chiudi Scheda
          </button>
        </div>

      </div>
    </div>
  );
};
