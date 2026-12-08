import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { sanitizeUrl } from '../lib/defaults';
import type { PortfolioVideo } from '../types/cms';
import { getOptimizedImageUrl, OptimizedImage } from './OptimizedImage';

export interface LightboxImage {
  url: string;
  title: string;
  subtitle: string;
}

interface ImageLightboxProps {
  images: LightboxImage[];
  currentIndex: number;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

export function ImageLightbox({
  images,
  currentIndex,
  onChangeIndex,
  onClose,
}: ImageLightboxProps) {
  useEffect(() => {
    if (images.length === 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && images.length > 1) {
        onChangeIndex((currentIndex + 1) % images.length);
      }
      if (e.key === 'ArrowLeft' && images.length > 1) {
        onChangeIndex((currentIndex - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [images.length, currentIndex, onChangeIndex, onClose]);

  if (images.length === 0) return null;
  const active = images[currentIndex] || images[0];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#16050B]/94 backdrop-blur-lg flex flex-col justify-between p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={active.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="font-display text-base sm:text-lg font-bold text-[#F7E8D5] truncate">
            {active.title}
          </p>
          <p className="text-xs text-[#D8C3C6] truncate">
            {active.subtitle}
            {images.length > 1 && (
              <span className="ml-2 font-mono tabular-nums text-[#C43D63]">
                {currentIndex + 1} / {images.length}
              </span>
            )}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="w-11 h-11 rounded-[10px] border border-[#64172D] bg-[#240711] flex items-center justify-center text-[#F7E8D5] hover:border-[#C43D63] shrink-0 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
        {images.length > 1 && (
          <button
            type="button"
            onClick={() =>
              onChangeIndex((currentIndex - 1 + images.length) % images.length)
            }
            aria-label="Previous image"
            className="absolute left-0 sm:left-4 z-10 w-11 h-11 rounded-full bg-[#240711]/92 border border-[#64172D] flex items-center justify-center text-[#F7E8D5] hover:border-[#C43D63] cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <OptimizedImage
          src={sanitizeUrl(active.url)}
          alt={active.title}
          sizes="95vw"
          priority
          preferLargestVariant
          className="max-h-[78vh] max-w-full w-auto h-auto rounded-2xl border border-[#64172D] object-contain shadow-2xl"
        />

        {images.length > 1 && (
          <button
            type="button"
            onClick={() => onChangeIndex((currentIndex + 1) % images.length)}
            aria-label="Next image"
            className="absolute right-0 sm:right-4 z-10 w-11 h-11 rounded-full bg-[#240711]/92 border border-[#64172D] flex items-center justify-center text-[#F7E8D5] hover:border-[#C43D63] cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
}

interface VideoPlayerModalProps {
  video: PortfolioVideo | null;
  onClose: () => void;
}

export function VideoPlayerModal({ video, onClose }: VideoPlayerModalProps) {
  const safeVideoUrl = video ? sanitizeUrl(video.videoUrl) : '';

  useEffect(() => {
    if (!video || !safeVideoUrl) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [video, safeVideoUrl, onClose]);

  if (!video || !safeVideoUrl) return null;
  const safeThumb = sanitizeUrl(video.thumbnailUrl);
  const optimizedPoster = safeThumb
    ? getOptimizedImageUrl(safeThumb, false)
    : undefined;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#16050B]/92 backdrop-blur-lg flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={video.projectName}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="glass-panel rounded-[20px] w-full max-w-lg overflow-hidden shadow-2xl">
        <div className="px-5 py-4 border-b border-[#64172D] flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs text-[#C43D63] font-medium">
              {video.clientName} · {video.city}
            </p>
            <h3 className="font-display text-base sm:text-lg font-bold text-[#F7E8D5] truncate">
              {video.projectName}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video player"
            className="w-10 h-10 rounded-[10px] border border-[#64172D] bg-[#16050B] flex items-center justify-center text-[#D8C3C6] hover:text-[#F7E8D5] hover:border-[#C43D63] shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-[#16050B] max-h-[72vh] aspect-[9/16] mx-auto w-full flex items-center justify-center">
          <video
            src={safeVideoUrl}
            poster={optimizedPoster}
            controls
            playsInline
            preload="metadata"
            autoPlay
            className="w-full h-full object-contain"
          />
        </div>

        {video.description && (
          <div className="px-5 py-4 border-t border-[#64172D] text-sm text-[#D8C3C6]">
            {video.description}
          </div>
        )}
      </div>
    </div>
  );
}
