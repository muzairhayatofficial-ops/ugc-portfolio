"use client";

import { useEffect, useRef, useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { X, Sparkles, Loader2 } from "lucide-react";

interface VideoModalProps {
  project: {
    id: number | string;
    folder?: string;
    title: string;
    category: string;
    platform: string;
    goal: string;
    description: string;
    videoUrl?: string;
    thumbnailUrl?: string;
    badge?: string;
    stats?: string;
  } | null;
  onClose: () => void;
}

export default function VideoModal({ project, onClose }: VideoModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isBuffering, setIsBuffering] = useState(true);

  useEffect(() => {
    setIsBuffering(true);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [project, onClose]);

  if (!project) return null;

  const finalVideoUrl = project.videoUrl || `/assets/${project.folder}/video.mp4`;
  const posterUrl =
    project.thumbnailUrl ||
    (project.folder ? `/assets/${project.folder}/thumb.jpg` : undefined);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
        {/* Backdrop Overlay */}
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <m.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl z-10 my-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/90">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-semibold">
                {project.platform}
              </span>
              <h4 className="font-semibold text-white text-sm sm:text-base truncate max-w-[240px] sm:max-w-xs">
                {project.title}
              </h4>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Video Container (Vertical aspect for 9:16 UGC formats) */}
          <div className="relative bg-black flex items-center justify-center max-h-[65vh] min-h-[320px] overflow-hidden">
            {isBuffering && (
              <div
                aria-hidden="true"
                className="absolute inset-0 z-10 flex items-center justify-center bg-slate-950/40 pointer-events-none"
              >
                <div className="w-12 h-12 rounded-full bg-slate-900/80 border border-slate-700/70 flex items-center justify-center text-white shadow-lg">
                  <Loader2 className="w-5 h-5 animate-spin text-brand-400" />
                </div>
              </div>
            )}

            <video
              ref={videoRef}
              key={finalVideoUrl}
              src={finalVideoUrl}
              poster={posterUrl}
              controls
              autoPlay
              playsInline
              preload="auto"
              onLoadedData={() => setIsBuffering(false)}
              onCanPlay={() => setIsBuffering(false)}
              onPlaying={() => setIsBuffering(false)}
              onWaiting={() => setIsBuffering(true)}
              onError={() => setIsBuffering(false)}
              className="w-full max-h-[65vh] object-contain"
            />
          </div>

          {/* Footer Info */}
          <div className="p-5 bg-slate-900 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="text-slate-300 font-medium">{project.category}</span>
              {project.stats && (
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  {project.stats}
                </span>
              )}
            </div>
            <p className="text-slate-300 text-sm">{project.description}</p>
          </div>
        </m.div>
      </div>
    </AnimatePresence>
  );
}
