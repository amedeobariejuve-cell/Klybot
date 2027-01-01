import React, { useState } from 'react';
import { DishPost, UserProfile } from '../types';
import { Bookmark, User, LogOut, Utensils, Star, MapPin, Trash2, Edit3, Heart, CheckCircle2, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface ProfileViewProps {
  user: UserProfile | null;
  posts: DishPost[];
  savedIds: string[];
  onOpenAuth: () => void;
  onLogout: () => void;
  onSelectPost: (post: DishPost) => void;
  onDeletePost: (postId: string) => void;
  onUpdateBio: (newBio: string) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  user,
  posts,
  savedIds,
  onOpenAuth,
  onLogout,
  onSelectPost,
  onDeletePost,
  onUpdateBio,
}) => {
  if (!user) {
    return (
      <div className="h-full w-full bg-[#0F0F0E] text-white flex flex-col items-center justify-center p-8 text-center space-y-4 pb-24">
        <div className="w-16 h-16 rounded-3xl bg-white/10 border border-white/20 flex items-center justify-center text-[#D4AF37]">
          <User className="w-8 h-8" />
        </div>
        <h2 className="font-serif text-2xl font-bold">Profilo & Gestione Locale</h2>
        <p className="text-xs text-white/70 max-w-xs">
          Accedi per gestire i tuoi post pubblicati, visualizzare i piatti salvati e aggiornare la storia del locale.
        </p>
        <button
          onClick={onOpenAuth}
          className="px-6 py-3 bg-[#D4AF37] text-black font-bold rounded-xl text-xs hover:bg-[#D4AF37]/90 transition cursor-pointer shadow-lg shadow-[#D4AF37]/30"
        >
          Accedi / Registrati Ora (Google o Email)
        </button>
      </div>
    );
  }

  const [activeSubTab, setActiveSubTab] = useState<'myposts' | 'saved'>('myposts');
  const [isEditingBio, setIsEditingBio] = useState(false);
  const [bioText, setBioText] = useState('Autentica cucina milanese nel cuore di Brera dal 1968.');
  const [deletingPostId, setDeletingPostId] = useState<string | null>(null);

  // Filter posts published by current user
  const myPosts = posts.filter(p => p.restaurantName.toLowerCase().includes(user.name.toLowerCase()) || p.restaurantId);
  const savedPosts = posts.filter(p => savedIds.includes(p.id));

  // Calculate statistics
  const totalLikes = myPosts.reduce((acc, p) => acc + p.likesCount, 0);

  const handleDeleteConfirm = async (post: DishPost) => {
    try {
      if (post.image && post.image.includes('supabase.co')) {
        const urlObj = new URL(post.image);
        const pathParts = urlObj.pathname.split('/restaurant-media/');
        if (pathParts.length > 1) {
          const filePath = pathParts[1];
          await supabase.storage.from('restaurant-media').remove([filePath]);
        }
      }
      await supabase.from('dishes').delete().eq('id', post.id);
    } catch (err) {
      console.warn('Supabase delete cleanup fallback:', err);
    }

    onDeletePost(post.id);
    setDeletingPostId(null);
  };

  return (
    <div className="h-full w-full bg-[#0F0F0E] text-white flex flex-col overflow-y-auto px-4 sm:px-6 py-6 pb-24 space-y-6">
      
      {/* Profile Header */}
      <div className="bg-white/5 border border-white/10 p-6 rounded-3xl space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#C85A32] to-[#D4AF37] text-black font-serif font-black text-2xl flex items-center justify-center shadow-xl">
              {user.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-serif text-lg font-bold text-white">@{user.name.toLowerCase().replace(/\s+/g, '_')}</h2>
                <span className="bg-[#D4AF37] text-black text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Verificato
                </span>
              </div>
              <p className="text-xs text-[#C85A32] font-semibold mt-0.5 flex items-center gap-1">
                <MapPin className="w-3 h-3" /> Brera • Milano
              </p>
            </div>
          </div>
          
          {/* Prominent Logout / Switch Profile Button */}
          <button
            onClick={onLogout}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 text-xs font-bold transition cursor-pointer shadow-sm"
            title="Esci dall'account"
          >
            <LogOut className="w-4 h-4" />
            <span>Esci / Cambia Account</span>
          </button>
        </div>

        {/* Bio */}
        <div className="text-xs text-white/80 font-light bg-black/30 p-3.5 rounded-2xl border border-white/10 flex items-start justify-between gap-2">
          {isEditingBio ? (
            <div className="w-full space-y-2">
              <textarea
                rows={2}
                value={bioText}
                onChange={e => setBioText(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-xl p-2 text-xs text-white focus:outline-none"
              />
              <button
                onClick={() => {
                  onUpdateBio(bioText);
                  setIsEditingBio(false);
                }}
                className="px-4 py-1.5 bg-[#D4AF37] text-black font-bold rounded-lg text-xs"
              >
                Salva Bio
              </button>
            </div>
          ) : (
            <>
              <p>{bioText}</p>
              <button
                onClick={() => setIsEditingBio(true)}
                className="text-[#D4AF37] hover:underline text-[11px] font-semibold shrink-0 flex items-center gap-1"
              >
                <Edit3 className="w-3.5 h-3.5" /> Modifica
              </button>
            </>
          )}
        </div>

        {/* 3-Column Statistics Counters */}
        <div className="grid grid-cols-3 gap-3 text-center pt-2 border-t border-white/10">
          <div className="bg-white/5 p-3 rounded-2xl border border-white/5">
            <div className="font-serif text-xl font-bold text-[#D4AF37]">{myPosts.length}</div>
            <div className="text-[10px] text-white/60 uppercase tracking-wider mt-0.5">Post Pubblicati</div>
          </div>
          <div className="bg-white/5 p-3 rounded-2xl border border-white/5">
            <div className="font-serif text-xl font-bold text-[#D4AF37]">{totalLikes}</div>
            <div className="text-[10px] text-white/60 uppercase tracking-wider mt-0.5">Like Totali</div>
          </div>
          <div className="bg-white/5 p-3 rounded-2xl border border-white/5">
            <div className="font-serif text-xl font-bold text-[#D4AF37]">#1</div>
            <div className="text-[10px] text-white/60 uppercase tracking-wider mt-0.5">Posizione Zona</div>
          </div>
        </div>
      </div>

      {/* Two-Tab Switch */}
      <div className="grid grid-cols-2 bg-white/5 p-1 rounded-2xl border border-white/10">
        <button
          onClick={() => setActiveSubTab('myposts')}
          className={`py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
            activeSubTab === 'myposts' ? 'bg-[#D4AF37] text-black shadow-md' : 'text-white/60 hover:text-white'
          }`}
        >
          I Miei Post ({myPosts.length})
        </button>
        <button
          onClick={() => setActiveSubTab('saved')}
          className={`py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
            activeSubTab === 'saved' ? 'bg-[#D4AF37] text-black shadow-md' : 'text-white/60 hover:text-white'
          }`}
        >
          Piatti Salvati ({savedPosts.length})
        </button>
      </div>

      {/* Tab Content */}
      {activeSubTab === 'myposts' ? (
        <div className="space-y-3">
          {myPosts.length === 0 ? (
            <div className="text-center py-16 bg-white/5 border border-white/10 rounded-2xl p-6 space-y-2">
              <Utensils className="w-8 h-8 text-white/40 mx-auto" />
              <p className="text-xs text-white/60">Non hai ancora pubblicato alcun piatto.</p>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2.5">
              {myPosts.map(post => (
                <div
                  key={post.id}
                  className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 group bg-black shadow-md"
                >
                  <img src={post.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  
                  {/* Like Count Badge */}
                  <div className="absolute bottom-2 left-2 flex items-center gap-1 text-white text-[11px] font-bold drop-shadow">
                    <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                    <span>{post.likesCount}</span>
                  </div>

                  {/* Delete Button */}
                  <button
                    onClick={() => setDeletingPostId(post.id)}
                    className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 hover:bg-rose-600 text-white flex items-center justify-center backdrop-blur-md transition cursor-pointer"
                    title="Elimina Piatto"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>

                  {/* Delete Confirmation Modal Overlay */}
                  {deletingPostId === post.id && (
                    <div className="absolute inset-0 bg-black/90 backdrop-blur-sm p-3 flex flex-col items-center justify-center text-center space-y-2 animate-fadeIn z-20">
                      <p className="text-[11px] text-white font-medium">Vuoi eliminare definitivamente questo piatto?</p>
                      <div className="flex gap-2 w-full pt-1">
                        <button
                          onClick={() => handleDeleteConfirm(post)}
                          className="flex-1 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-lg text-[10px]"
                        >
                          Elimina
                        </button>
                        <button
                          onClick={() => setDeletingPostId(null)}
                          className="flex-1 py-1.5 bg-white/20 hover:bg-white/30 text-white font-bold rounded-lg text-[10px]"
                        >
                          Annulla
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {savedPosts.length === 0 ? (
            <div className="text-center py-16 bg-white/5 border border-white/10 rounded-2xl p-6 space-y-2">
              <Bookmark className="w-8 h-8 text-white/40 mx-auto" />
              <p className="text-xs text-white/60">Nessun piatto salvato nei preferiti.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {savedPosts.map(post => (
                <div
                  key={post.id}
                  onClick={() => onSelectPost(post)}
                  className="relative h-44 rounded-2xl overflow-hidden border border-white/10 group cursor-pointer shadow-md"
                >
                  <img src={post.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[9px] bg-[#C85A32] px-2 py-0.5 rounded-md font-bold uppercase">{post.neighborhood}</span>
                    <h4 className="font-serif font-bold text-xs truncate mt-1">{post.dishName}</h4>
                    <div className="text-[10px] text-[#D4AF37] font-serif font-bold">€{post.price} • {post.restaurantName}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
};
