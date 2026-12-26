import React, { useState } from 'react';
import { Player } from '@remotion/player';
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { X, Upload, Music, Sparkles } from 'lucide-react';

interface SceneProps {
  image: string;
  index: number;
}

const AnimatedScreenshotScene: React.FC<SceneProps> = ({ image, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 90 },
  });

  // Alterna movimento 3D, zoom e scorrimento verticale in base alla scena
  const rotateY =
    index % 2 === 0
      ? interpolate(frame, [0, 240], [-10, 10])
      : interpolate(frame, [0, 240], [10, -10]);

  const rotateX = interpolate(frame, [0, 240], [6, -4]);

  const scale =
    index === 2
      ? interpolate(frame, [0, 240], [1.0, 1.32]) // Focus zoom sul prezzo/CTA
      : interpolate(entrance, [0, 1], [0.85, 1.05]);

  const translateY =
    index === 1
      ? interpolate(frame, [0, 240], [60, -140]) // Scorrimento fluido della pagina
      : interpolate(entrance, [0, 1], [80, 0]);

  const opacity = interpolate(frame, [0, 15, 225, 240], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const badges = [
    'CREATO CON AI IN 10 SECONDI',
    'DESIGN AD ALTA CONVERSIONE',
    'PRONTO PER VENDERE SUBITO',
    '100% RESPONSIVE MOBILE',
    'PROVALO ORA SU KLYBOT',
  ];

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 25%, #2e1065 0%, #09090b 80%)',
        justifyContent: 'center',
        alignItems: 'center',
        opacity,
      }}
    >
      {/* Titolo / Badge superiore stile TikTok */}
      <div
        style={{
          position: 'absolute',
          top: 130,
          backgroundColor: 'rgba(139, 92, 246, 0.25)',
          border: '2px solid rgba(167, 139, 250, 0.6)',
          color: '#ffffff',
          padding: '16px 36px',
          borderRadius: 999,
          fontSize: 34,
          fontWeight: 800,
          letterSpacing: 1.5,
          textTransform: 'uppercase',
          boxShadow: '0 10px 30px rgba(139, 92, 246, 0.4)',
        }}
      >
        {badges[index % badges.length]}
      </div>

      {/* Mockup Smartphone 3D con Screenshot */}
      <div
        style={{
          width: 760,
          height: 1360,
          marginTop: 110,
          borderRadius: 56,
          overflow: 'hidden',
          border: '10px solid #27272a',
          boxShadow: '0 40px 100px rgba(0,0,0,0.85), 0 0 60px rgba(139,92,246,0.35)',
          transform: `perspective(1200px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale(${scale}) translateY(${translateY}px)`,
          backgroundColor: '#18181b',
        }}
      >
        <Img
          src={image}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

interface CompositionProps {
  images: string[];
  audioUrl: string | null;
}

const TikTok40sComposition: React.FC<CompositionProps> = ({ images, audioUrl }) => {
  // 5 scene da 8 secondi ciascuna (240 frame a 30fps) = 1200 frame (40 secondi totali)
  const sceneDuration = 240;
  const activeImages = images.length > 0 ? images : [];

  return (
    <AbsoluteFill style={{ backgroundColor: '#09090b' }}>
      {audioUrl && <Audio src={audioUrl} />}
      {[0, 1, 2, 3, 4].map((sceneIndex) => {
        const imgSrc = activeImages[sceneIndex % activeImages.length];
        if (!imgSrc) return null;
        return (
          <Sequence
            key={sceneIndex}
            from={sceneIndex * sceneDuration}
            durationInFrames={sceneDuration}
          >
            <AnimatedScreenshotScene image={imgSrc} index={sceneIndex} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

interface PromoVideoStudioProps {
  isOpen: boolean;
  onClose: () => void;
  initialScreenshots?: string[];
}

export const PromoVideoStudio: React.FC<PromoVideoStudioProps> = ({
  isOpen,
  onClose,
  initialScreenshots = [],
}) => {
  const [screenshots, setScreenshots] = useState<string[]>(initialScreenshots);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioName, setAudioName] = useState<string>('');

  if (!isOpen) return null;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const newUrls = Array.from(files).map((file) => URL.createObjectURL(file));
    setScreenshots((prev) => [...prev, ...newUrls].slice(0, 5));
  };

  const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAudioName(file.name);
    setAudioUrl(URL.createObjectURL(file));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-lg rounded-2xl border border-zinc-800 bg-zinc-950 p-5 text-white shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-violet-400" />
            <h2 className="text-lg font-bold">Klybot Video Studio (40s TikTok)</h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Caricamento Screenshot e Audio ElevenLabs */}
        <div className="mb-4 grid grid-cols-2 gap-3">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-zinc-700 bg-zinc-900/60 p-3 text-center hover:border-violet-500">
            <Upload className="mb-1 h-5 w-5 text-violet-400" />
            <span className="text-xs font-medium">
              Carica Screenshot ({screenshots.length}/5)
            </span>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageUpload}
              className="hidden"
            />
          </label>

          <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-zinc-700 bg-zinc-900/60 p-3 text-center hover:border-violet-500">
            <Music className="mb-1 h-5 w-5 text-emerald-400" />
            <span className="line-clamp-1 text-xs font-medium">
              {audioName || 'Audio MP3 ElevenLabs'}
            </span>
            <input
              type="file"
              accept="audio/*"
              onChange={handleAudioUpload}
              className="hidden"
            />
          </label>
        </div>

        {/* Anteprima Player Remotion 9:16 (40 secondi = 1200 frame a 30fps) */}
        {screenshots.length > 0 ? (
          <div className="mx-auto overflow-hidden rounded-xl border border-zinc-800 bg-black" style={{ width: 270, height: 480 }}>
            <Player
              component={TikTok40sComposition}
              inputProps={{ images: screenshots, audioUrl }}
              durationInFrames={1200}
              compositionWidth={1080}
              compositionHeight={1920}
              fps={30}
              controls
              loop
              style={{ width: '100%', height: '100%' }}
            />
          </div>
        ) : (
          <div className="flex h-64 flex-col items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/40 p-6 text-center text-sm text-zinc-400">
            Carica da 1 a 5 screenshot della tua interfaccia (es. Thermoshield) e la voce MP3 di ElevenLabs per generare l&apos;anteprima animata da 40 secondi.
          </div>
        )}
      </div>
    </div>
  );
};
