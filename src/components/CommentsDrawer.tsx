import React, { useState } from 'react';
import { X, Send, MessageSquare } from 'lucide-react';
import { CommentItem } from '../types';

interface CommentsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  comments: CommentItem[];
  onAddComment: (text: string) => void;
}

export const CommentsDrawer: React.FC<CommentsDrawerProps> = ({
  isOpen,
  onClose,
  comments,
  onAddComment,
}) => {
  if (!isOpen) return null;

  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAddComment(text.trim());
    setText('');
  };

  return (
    <div className="absolute inset-0 z-50 flex flex-col justify-end bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#141412] border-t border-white/10 rounded-t-3xl max-h-[70vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 text-white font-serif font-bold text-sm">
            <MessageSquare className="w-4 h-4 text-[#D4AF37]" />
            <span>Commenti della Giuria ({comments.length})</span>
          </div>
          <button onClick={onClose} className="text-white/60 hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Comments List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {comments.length === 0 ? (
            <div className="text-center py-10 text-white/50 text-xs">
              Nessun commento ancora. Sii il primo a esprimere la tua opinione su questo piatto!
            </div>
          ) : (
            comments.map((c) => (
              <div key={c.id} className="bg-white/5 border border-white/10 p-3.5 rounded-2xl space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#D4AF37]">{c.user}</span>
                  <span className="text-[10px] text-white/40">{c.createdAt}</span>
                </div>
                <p className="text-xs text-white/90 font-light">{c.text}</p>
              </div>
            ))
          )}
        </div>

        {/* Add Comment Input */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-white/10 bg-[#0F0F0E] flex items-center gap-2">
          <input
            type="text"
            required
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Scrivi un commento sul piatto..."
            className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4AF37]"
          />
          <button
            type="submit"
            className="p-2.5 rounded-xl bg-[#D4AF37] text-black font-bold hover:bg-[#D4AF37]/90 transition cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>
    </div>
  );
};
