import React, { useState, useRef, useEffect } from 'react';
import { X, Play, Download, Sparkles, Loader2, Video, CheckCircle2 } from 'lucide-react';
import html2canvas from 'html2canvas';

interface AnimateModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentHtml: string;
}

export function AnimateModal({ isOpen, onClose, currentHtml }: AnimateModalProps) {
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [statusText, setStatusText] = useState<string>('Pronto per la registrazione');
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const previewContainerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setIsRecording(false);
      setProgress(0);
      setVideoUrl(null);
      setError(null);
      setStatusText('Pronto per la registrazione');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleStartRecording = async () => {
    if (!previewContainerRef.current) return;

    setIsRecording(true);
    setProgress(0);
    setVideoUrl(null);
    setError(null);
    setStatusText('Preparazione canvas e cattura...');

    try {
      const container = previewContainerRef.current;
      const canvas = canvasRef.current;
      if (!canvas) throw new Error('Canvas non trovato');

      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Contesto 2D non disponibile');

      canvas.width = 720;
      canvas.height = 1280; // 9:16 vertical ratio

      const stream = canvas.captureStream(30); // 30 fps
      let recorder: MediaRecorder;
      const chunks: Blob[] = [];

      const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
        ? 'video/webm;codecs=vp9'
        : MediaRecorder.isTypeSupported('video/webm')
        ? 'video/webm'
        : 'video/mp4';

      try {
        recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 2500000 });
      } catch (e) {
        recorder = new MediaRecorder(stream);
      }

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          chunks.push(e.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: recorder.mimeType || 'video/webm' });
        const url = URL.createObjectURL(blob);
        setVideoUrl(url);
        setIsRecording(false);
        setStatusText('Registrazione completata con successo!');
      };

      recorder.start();

      // Animation parameters: 8 seconds total duration
      const durationMs = 8000;
      const fps = 15; // 15 frames per second capture rate for smooth html2canvas performance
      const totalFrames = (durationMs / 1000) * fps;
      const frameInterval = 1000 / fps;

      const scrollHeight = Math.max(container.scrollHeight - container.clientHeight, 1);
      let currentFrame = 0;

      setStatusText('Registrazione in corso: scorrimento fluido...');

      const startTime = performance.now();

      const runFrame = async () => {
        const elapsed = performance.now() - startTime;
        const progressRatio = Math.min(elapsed / durationMs, 1);

        setProgress(Math.round(progressRatio * 100));

        // Smooth easing scroll position
        const targetScroll = scrollHeight * progressRatio;
        container.scrollTop = targetScroll;

        try {
          // Render container to canvas via html2canvas
          const renderedCanvas = await html2canvas(container, {
            scale: 1,
            useCORS: true,
            allowTaint: true,
            logging: false,
            width: container.clientWidth,
            height: container.clientHeight,
            windowWidth: container.clientWidth,
          });

          ctx.fillStyle = '#090d16';
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          // Draw rendered element scaled to 720x1280 (9:16 vertical video)
          const hRatio = canvas.width / renderedCanvas.width;
          const vRatio = canvas.height / renderedCanvas.height;
          const ratio = Math.max(hRatio, vRatio);
          const centerShiftX = (canvas.width - renderedCanvas.width * ratio) / 2;
          const centerShiftY = (canvas.height - renderedCanvas.height * ratio) / 2;

          ctx.drawImage(
            renderedCanvas,
            0,
            0,
            renderedCanvas.width,
            renderedCanvas.height,
            centerShiftX,
            centerShiftY,
            renderedCanvas.width * ratio,
            renderedCanvas.height * ratio
          );
        } catch (frameErr) {
          console.warn('Frame render warning:', frameErr);
        }

        currentFrame++;

        if (progressRatio < 1) {
          setTimeout(runFrame, frameInterval);
        } else {
          // Stop recorder after 8 seconds
          setTimeout(() => {
            if (recorder.state !== 'inactive') {
              recorder.stop();
            }
          }, 200);
        }
      };

      runFrame();
    } catch (err: any) {
      console.error('Recording error:', err);
      setError(err.message || 'Errore durante la registrazione video.');
      setIsRecording(false);
    }
  };

  const handleDownload = () => {
    if (!videoUrl) return;
    const a = document.createElement('a');
    a.href = videoUrl;
    a.download = `klybot-ui-animation-${Date.now()}.webm`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200 select-none">
      <div className="relative w-full max-w-xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-600/30">
              <Video className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                Registra Video Anteprima <span className="text-[10px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded-full font-medium">8 Secondi HD</span>
              </h2>
              <p className="text-xs text-slate-400">Scorrimento fluido automatico con html2canvas + MediaRecorder</p>
            </div>
          </div>
          <button
            onClick={onClose}
            disabled={isRecording}
            className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition disabled:opacity-50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Hidden canvas for video recording */}
          <canvas ref={canvasRef} className="hidden" />

          {/* Live Preview Container to be recorded and scrolled */}
          {!videoUrl && (
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Anteprima sorgente (Scorritrice):</span>
              <div
                ref={previewContainerRef}
                className="w-full h-72 bg-slate-950 border border-slate-800 rounded-xl overflow-y-auto shadow-inner relative"
                style={{ scrollBehavior: 'auto' }}
              >
                <div
                  className="w-full min-h-full"
                  dangerouslySetInnerHTML={{ __html: currentHtml }}
                />
              </div>
            </div>
          )}

          {/* Recording Progress */}
          {isRecording && (
            <div className="space-y-3 bg-slate-950 border border-indigo-500/30 rounded-2xl p-5 text-center shadow-lg">
              <div className="flex items-center justify-center gap-2 text-indigo-400 text-sm font-semibold animate-pulse">
                <Loader2 className="w-5 h-5 animate-spin" /> {statusText}
              </div>
              <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden border border-slate-700">
                <div
                  className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full transition-all duration-200 rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="text-xs font-mono text-slate-400">Progresso: {progress}% (8s)</div>
            </div>
          )}

          {/* Result Video Preview */}
          {videoUrl && (
            <div className="space-y-4 bg-slate-950 border border-slate-800 rounded-2xl p-5 text-center animate-in zoom-in-95 duration-200">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-medium">
                <CheckCircle2 className="w-4 h-4" /> Video registrato con successo!
              </div>
              <div className="max-w-[240px] mx-auto rounded-xl overflow-hidden shadow-2xl border border-slate-800 bg-black aspect-[9/16]">
                <video src={videoUrl} controls autoPlay loop className="w-full h-full object-cover" />
              </div>
              <div className="flex justify-center gap-3 pt-2">
                <button
                  onClick={handleDownload}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-6 py-2.5 rounded-xl text-sm flex items-center gap-2 transition shadow-lg shadow-emerald-600/30 cursor-pointer"
                >
                  <Download className="w-4 h-4" /> Scarica Video (.webm / .mp4)
                </button>
              </div>
            </div>
          )}

          {error && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs leading-relaxed">
              {error}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-800 bg-slate-950/60">
          <button
            onClick={onClose}
            disabled={isRecording}
            className="px-5 py-2.5 rounded-xl border border-slate-800 hover:bg-slate-800 text-slate-300 text-sm font-medium transition disabled:opacity-50"
          >
            Chiudi
          </button>

          {!videoUrl && (
            <button
              onClick={handleStartRecording}
              disabled={isRecording}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:opacity-50 text-white font-semibold px-6 py-2.5 rounded-xl text-sm flex items-center gap-2 transition shadow-lg shadow-indigo-600/30 cursor-pointer"
            >
              {isRecording ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Registrazione in corso...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" /> Avvia Registrazione Automatica (8s)
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
