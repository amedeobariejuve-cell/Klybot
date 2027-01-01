import React, { useState } from 'react';
import { DishPost, Neighborhood, UserProfile } from '../types';
import { compressImage } from '../lib/imageCompression';
import { PlusSquare, Sparkles, Image as ImageIcon, MapPin, DollarSign, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

interface PublishPostViewProps {
  user: UserProfile | null;
  onPostCreated: (newPost: DishPost) => void;
  onOpenAuth: () => void;
}

const NEIGHBORHOODS: Neighborhood[] = [
  'Brera',
  'Navigli',
  'Isola',
  'Centro Storico',
  'Porta Romana',
  'Paolo Sarpi',
  'Porta Venezia',
];

export const PublishPostView: React.FC<PublishPostViewProps> = ({ user, onPostCreated, onOpenAuth }) => {
  if (!user) {
    return (
      <div className="h-full w-full bg-[#0F0F0E] text-white flex flex-col items-center justify-center p-8 text-center space-y-4 pb-24">
        <div className="w-16 h-16 rounded-3xl bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/40 flex items-center justify-center shadow-xl">
          <PlusSquare className="w-8 h-8" />
        </div>
        <h2 className="font-serif text-2xl font-bold">Area Ristoratori & Giuria</h2>
        <p className="text-xs text-white/70 max-w-xs">
          Accedi per pubblicare i piatti del tuo ristorante o votare nella sfida di Milano.
        </p>
        <button
          onClick={onOpenAuth}
          className="px-6 py-3 bg-[#D4AF37] text-black font-bold rounded-xl text-xs hover:bg-[#D4AF37]/90 transition cursor-pointer shadow-lg shadow-[#D4AF37]/30"
        >
          Accedi / Registrati Ora
        </button>
      </div>
    );
  }

  const [restaurantName, setRestaurantName] = useState('');
  const [neighborhood, setNeighborhood] = useState<Neighborhood>('Brera');
  const [dishName, setDishName] = useState('');
  const [price, setPrice] = useState(25);
  const [caption, setCaption] = useState('');
  const [story, setStory] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    try {
      setLoading(true);
      const compressed = await compressImage(file);
      setImageFile(compressed);
      const previewUrl = URL.createObjectURL(compressed);
      setImagePreview(previewUrl);
    } catch (err: any) {
      setError('Errore durante la compressione dell\'immagine. Riprova.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!restaurantName.trim() || !dishName.trim() || !caption.trim() || !imagePreview) {
      setError('Compila tutti i campi obbligatori e carica una foto del piatto.');
      return;
    }

    setLoading(true);
    setError(null);

    setTimeout(() => {
      const newPost: DishPost = {
        id: `post-${Date.now()}`,
        restaurantId: `rest-${Date.now()}`,
        restaurantName: restaurantName.trim(),
        restaurantAvatar: imagePreview,
        neighborhood,
        rankInZone: 1,
        dishName: dishName.trim(),
        price: Number(price),
        image: imagePreview,
        caption: caption.trim(),
        story: story.trim() || 'Cucina d\'autore e tradizione nel cuore di Milano.',
        likesCount: 1,
        savesCount: 1,
        isSignature: true,
        score: 10,
        comments: [],
      };

      onPostCreated(newPost);
      setSuccess(true);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="h-full w-full bg-[#0F0F0E] text-white flex flex-col overflow-y-auto px-6 py-6 pb-24">
      <div className="max-w-md mx-auto w-full space-y-6">
        
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[#D4AF37] text-black flex items-center justify-center mx-auto shadow-lg shadow-[#D4AF37]/20">
            <PlusSquare className="w-6 h-6 stroke-[2.5]" />
          </div>
          <h1 className="font-serif text-2xl font-bold">Pubblica Piatto in Gara</h1>
          <p className="text-xs text-white/60">Carica foto in alta qualità (compressa automaticamente in WebP &lt;200KB)</p>
        </div>

        {success ? (
          <div className="bg-emerald-950/80 border border-emerald-500/50 p-8 rounded-3xl text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <h3 className="font-serif text-xl font-bold">Piatto Pubblicato con Successo! 🎉</h3>
            <p className="text-xs text-white/80">Il tuo piatto è ora visibile nel feed verticale e in lizza per il titolo di Campione di Zona.</p>
            <button
              onClick={() => {
                setSuccess(false);
                setRestaurantName('');
                setDishName('');
                setCaption('');
                setStory('');
                setImagePreview(null);
                setImageFile(null);
              }}
              className="px-6 py-2.5 bg-[#D4AF37] text-black font-bold rounded-xl text-xs cursor-pointer"
            >
              Pubblica un altro piatto
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3.5 rounded-xl bg-rose-950/80 border border-rose-500/50 text-rose-200 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Photo Upload Box */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-white">Foto Piatto (max 1080px, WebP) *</label>
              <div className="relative h-48 rounded-2xl border-2 border-dashed border-white/20 bg-white/5 flex flex-col items-center justify-center overflow-hidden hover:border-[#D4AF37] transition cursor-pointer">
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center p-4 space-y-2">
                    <ImageIcon className="w-8 h-8 text-[#D4AF37] mx-auto" />
                    <div className="text-xs font-semibold">Tocca per caricare foto (Nessun video)</div>
                    <div className="text-[10px] text-white/40">Ottimizzazione automatica Supabase Storage</div>
                  </div>
                )}
                <input
                  type="file"
                  required
                  accept="image/*"
                  onChange={handleImageChange}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-white">Nome Ristorante *</label>
                <input
                  type="text"
                  required
                  value={restaurantName}
                  onChange={e => setRestaurantName(e.target.value)}
                  placeholder="Es. Trattoria del Buon Umore"
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-white">Quartiere di Milano *</label>
                <select
                  value={neighborhood}
                  onChange={e => setNeighborhood(e.target.value as Neighborhood)}
                  className="w-full bg-[#141412] border border-white/20 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                >
                  {NEIGHBORHOODS.map(n => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-white">Nome del Piatto *</label>
                <input
                  type="text"
                  required
                  value={dishName}
                  onChange={e => setDishName(e.target.value)}
                  placeholder="Es. Cotoletta alla Milanese"
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-white">Prezzo (€) *</label>
                <input
                  type="number"
                  required
                  value={price}
                  onChange={e => setPrice(Number(e.target.value))}
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-white">Didascalia / Recensione Piatto *</label>
              <textarea
                required
                rows={2}
                value={caption}
                onChange={e => setCaption(e.target.value)}
                placeholder="Descrivi il sapore, la croccantezza o la particolarità..."
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37] resize-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-white">Storia del Locale (opzionale)</label>
              <textarea
                rows={2}
                value={story}
                onChange={e => setStory(e.target.value)}
                placeholder="Le origini della trattoria, la famiglia o lo chef..."
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37] resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-[#D4AF37] hover:bg-[#D4AF37]/90 text-black font-bold rounded-xl text-xs sm:text-sm transition shadow-lg shadow-[#D4AF37]/30 cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Compressione ed invio...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" /> Pubblica Piatto Ora 🚀
                </>
              )}
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
