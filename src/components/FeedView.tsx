import React, { useState } from 'react';
import { DishPost, Neighborhood } from '../types';
import { Heart, MessageSquare, Bookmark, MapPin, Award, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { CommentsDrawer } from './CommentsDrawer';
import { RestaurantStoryModal } from './RestaurantStoryModal';

interface FeedViewProps {
  posts: DishPost[];
  onLike: (postId: string) => void;
  onSave: (postId: string) => void;
  onAddComment: (postId: string, text: string) => void;
  userSavedIds: string[];
  userLikedIds: string[];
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

export const FeedView: React.FC<FeedViewProps> = ({
  posts,
  onLike,
  onSave,
  onAddComment,
  userSavedIds,
  userLikedIds,
}) => {
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<Neighborhood | string>('Tutti');
  const [activeCommentsPostId, setActiveCommentsPostId] = useState<string | null>(null);
  const [activeStoryPost, setActiveStoryPost] = useState<DishPost | null>(null);
  const [expandedCaptionId, setExpandedCaptionId] = useState<string | null>(null);

  const filteredPosts = selectedNeighborhood === 'Tutti'
    ? posts
    : posts.filter(p => p.neighborhood.toLowerCase() === selectedNeighborhood.toLowerCase());

  return (
    <div className="relative h-full w-full bg-[#0F0F0E] text-white flex flex-col overflow-hidden">
      
      {/* Top Neighborhood Horizontal Filter Bar */}
      <div className="absolute top-0 left-0 right-0 z-20 bg-gradient-to-b from-black/90 via-black/60 to-transparent pt-4 pb-3 px-3">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1">
          {NEIGHBORHOODS.map(n => {
            const isSelected = selectedNeighborhood === n;
            return (
              <button
                key={n}
                onClick={() => setSelectedNeighborhood(n)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                  isSelected
                    ? 'bg-[#D4AF37] text-black font-bold shadow-lg shadow-[#D4AF37]/30'
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                {n}
              </button>
            );
          })}
        </div>
      </div>

      {/* Vertical TikTok Feed Scroll Container */}
      <div className="flex-1 overflow-y-auto snap-y snap-mandatory scrollbar-none pt-16 pb-20">
        {filteredPosts.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-3">
            <div className="text-3xl">🍽️</div>
            <h3 className="font-serif text-lg font-bold text-white">Nessun piatto in questa zona</h3>
            <p className="text-xs text-white/60">Sii il primo a pubblicare un piatto per {selectedNeighborhood}!</p>
          </div>
        ) : (
          filteredPosts.map(post => {
            const isLiked = userLikedIds.includes(post.id);
            const isSaved = userSavedIds.includes(post.id);
            const isExpanded = expandedCaptionId === post.id;
            const activeComments = post.comments || [];

            return (
              <div
                key={post.id}
                className="relative h-[calc(100dvh-7rem)] w-full snap-start flex flex-col justify-end overflow-hidden bg-black"
              >
                {/* Background Dish Image with Ken Burns Zoom Effect */}
                <div className="absolute inset-0 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.dishName}
                    className="w-full h-full object-cover animate-[kenBurns_15s_ease-in-out_infinite_alternate]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/40" />
                </div>

                {/* Top Badge: Neighborhood & Rank */}
                <div className="absolute top-20 left-4 z-10">
                  <div className="inline-flex items-center gap-1.5 bg-black/60 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-full text-xs font-bold text-[#D4AF37] shadow-lg">
                    <MapPin className="w-3.5 h-3.5 text-[#C85A32]" />
                    <span>{post.neighborhood}</span>
                    <span className="text-white/40">•</span>
                    <span className="text-white">#{post.rankInZone} in Zona</span>
                  </div>
                </div>

                {/* Right Sidebar Social Actions */}
                <div className="absolute right-3 bottom-24 z-20 flex flex-col items-center gap-5">
                  {/* Restaurant Avatar */}
                  <button
                    onClick={() => setActiveStoryPost(post)}
                    className="relative w-12 h-12 rounded-full border-2 border-[#D4AF37] overflow-hidden shadow-xl hover:scale-110 transition cursor-pointer"
                  >
                    <img src={post.restaurantAvatar} alt="" className="w-full h-full object-cover" />
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-[#C85A32] text-white text-[9px] font-bold px-1 rounded-full">
                      Info
                    </span>
                  </button>

                  {/* Like Button */}
                  <button
                    onClick={() => onLike(post.id)}
                    className="flex flex-col items-center gap-1 group cursor-pointer"
                  >
                    <div className={`w-11 h-11 rounded-full flex items-center justify-center backdrop-blur-md transition group-hover:scale-110 ${
                      isLiked ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/50' : 'bg-black/40 text-white border border-white/20'
                    }`}>
                      <Heart className={`w-6 h-6 ${isLiked ? 'fill-white' : ''}`} />
                    </div>
                    <span className="text-xs font-bold text-white drop-shadow">{post.likesCount}</span>
                  </button>

                  {/* Comments Button */}
                  <button
                    onClick={() => setActiveCommentsPostId(post.id)}
                    className="flex flex-col items-center gap-1 group cursor-pointer"
                  >
                    <div className="w-11 h-11 rounded-full bg-black/40 border border-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:scale-110 transition">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-white drop-shadow">{activeComments.length}</span>
                  </button>

                  {/* Save Bookmark */}
                  <button
                    onClick={() => onSave(post.id)}
                    className="flex flex-col items-center gap-1 group cursor-pointer"
                  >
                    <div className={`w-11 h-11 rounded-full flex items-center justify-center backdrop-blur-md transition group-hover:scale-110 ${
                      isSaved ? 'bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/50' : 'bg-black/40 text-white border border-white/20'
                    }`}>
                      <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-black' : ''}`} />
                    </div>
                    <span className="text-xs font-bold text-white drop-shadow">{post.savesCount}</span>
                  </button>
                </div>

                {/* Bottom Left Overlay */}
                <div className="relative z-10 p-5 pb-6 space-y-2 max-w-[calc(100%-4rem)]">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActiveStoryPost(post)}
                      className="font-bold text-sm text-white hover:underline flex items-center gap-1.5 cursor-pointer text-left drop-shadow"
                    >
                      <span>@{post.restaurantName.toLowerCase().replace(/\s+/g, '_')}</span>
                      <CheckCircle className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37]" />
                    </button>
                  </div>

                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="font-serif text-xl font-extrabold text-white drop-shadow-md">
                      {post.dishName}
                    </h2>
                    <span className="font-serif text-lg font-bold text-[#D4AF37] shrink-0 drop-shadow">
                      €{post.price}
                    </span>
                  </div>

                  <div className="text-xs text-white/90 font-light drop-shadow leading-relaxed">
                    <p className={isExpanded ? '' : 'line-clamp-2'}>
                      {post.caption}
                    </p>
                    <button
                      onClick={() => setExpandedCaptionId(isExpanded ? null : post.id)}
                      className="text-[#D4AF37] font-semibold text-[11px] mt-1 hover:underline cursor-pointer flex items-center gap-0.5"
                    >
                      {isExpanded ? <><span>Comprimi</span> <ChevronUp className="w-3 h-3" /></> : <><span>Leggi storia del locale</span> <ChevronDown className="w-3 h-3" /></>}
                    </button>
                  </div>
                </div>

                {/* Comments Drawer if active for this post */}
                <CommentsDrawer
                  isOpen={activeCommentsPostId === post.id}
                  onClose={() => setActiveCommentsPostId(null)}
                  comments={activeComments}
                  onAddComment={(text) => onAddComment(post.id, text)}
                />

                {/* Restaurant Story Modal if active */}
                <RestaurantStoryModal
                  isOpen={activeStoryPost?.id === post.id}
                  onClose={() => setActiveStoryPost(null)}
                  post={post}
                />

              </div>
            );
          })
        )}
      </div>

    </div>
  );
};
