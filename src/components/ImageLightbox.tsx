import React, { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Camera, ImageOff, Scale, X } from 'lucide-react';
import type { MediaAsset } from '../types/atlas';

export interface ImageLightboxProps {
  media: MediaAsset | null;
  title?: string;
  subtitle?: string;
  onClose: () => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  media,
  title,
  subtitle,
  onClose,
}) => {
  const titleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [imageError, setImageError] = useState(false);

  // Reset image error state whenever media changes
  useEffect(() => {
    setImageError(false);
  }, [media?.src]);

  // Capture-phase Escape handling so closing the lightbox never bubbles to DetailInspector
  useEffect(() => {
    if (!media) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [media, onClose]);

  // Move focus into lightbox on open and restore prior focus on close
  useEffect(() => {
    if (!media) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    return () => {
      previouslyFocused?.focus?.();
    };
  }, [media]);

  if (!media) return null;

  const displayTitle = title?.trim() || media.alt;
  const isWikimediaSource = /wikimedia\.org|wikipedia\.org/i.test(media.sourceUrl);
  const sourceLinkLabel = isWikimediaSource
    ? 'View on Wikimedia Commons'
    : 'View Original Source';

  const modalContent = (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={onClose}
      className="fixed inset-0 z-[1400] flex flex-col items-center justify-center bg-[#14110E]/92 backdrop-blur-sm p-4 sm:p-6 md:p-8 overflow-y-auto"
    >
      {/* Top-right Close Button */}
      <button
        ref={closeButtonRef}
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onClose();
        }}
        aria-label="Close image lightbox"
        title="Close (Esc)"
        className="fixed top-4 right-4 sm:top-6 sm:right-6 z-10 inline-flex items-center gap-1.5 rounded-full border border-[#FCF9F2]/20 bg-[#1E1A16]/90 px-3 py-2 text-[12px] font-medium text-[#F8F5EE] shadow-lg backdrop-blur-md transition-all hover:border-[#D4A537]/60 hover:bg-[#2A241E] hover:text-[#FCF9F2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A537]"
      >
        <X className="h-4 w-4" />
        <span className="hidden sm:inline">Close</span>
      </button>

      {/* Gallery Stage: Image + Archival Caption Bar */}
      <div className="my-auto flex w-full max-w-[92vw] flex-col items-center gap-4">
        {/* Photograph */}
        <div
          onClick={(event) => event.stopPropagation()}
          className="relative flex items-center justify-center"
        >
          {imageError ? (
            <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-[#FCF9F2]/15 bg-[#1E1A16]/95 px-10 py-14 text-center text-[#CFC4B0] shadow-2xl max-w-md">
              <ImageOff className="h-8 w-8 text-[#8A7F70]" />
              <div className="font-display text-[20px] font-semibold text-[#FCF9F2]">
                Photograph unavailable
              </div>
              <p className="text-[12.5px] leading-relaxed text-[#A89E8E]">
                The archival image could not be loaded locally. You can still inspect the
                original file via the source link below.
              </p>
            </div>
          ) : (
            <img
              src={media.src}
              alt={media.alt}
              onError={() => setImageError(true)}
              className="max-h-[72vh] max-w-[90vw] object-contain rounded-xl shadow-2xl ring-1 ring-[#FCF9F2]/12 bg-[#0D0B09]"
            />
          )}
        </div>

        {/* Museum Archival Caption Plaque */}
        <div
          onClick={(event) => event.stopPropagation()}
          className="w-full max-w-3xl rounded-xl border border-[#DFD5C3]/18 bg-[#1E1A16]/95 px-4 py-3.5 sm:px-5 sm:py-4 text-[#F8F5EE] shadow-2xl backdrop-blur-md"
        >
          <div className="space-y-1.5">
            {subtitle && (
              <div className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#D4A537]">
                {subtitle}
              </div>
            )}
            <h2
              id={titleId}
              className="font-display text-[20px] sm:text-[22px] leading-snug font-semibold text-[#FCF9F2]"
            >
              {displayTitle}
            </h2>
            {media.caption && (
              <p className="font-serif text-[13.5px] sm:text-[14px] leading-[1.6] text-[#E4DCCB]">
                {media.caption}
              </p>
            )}
          </div>

          {/* Credit, License & Outbound Source Row */}
          <div className="mt-3 pt-2.5 border-t border-[#FCF9F2]/10 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-[11.5px]">
            <div className="flex flex-wrap items-center gap-2.5 text-[#C5BAA8] min-w-0">
              {media.credit && (
                <span className="inline-flex items-center gap-1.5 min-w-0">
                  <Camera className="h-3.5 w-3.5 shrink-0 text-[#9B8F7E]" />
                  <span className="break-words">{media.credit}</span>
                </span>
              )}

              {media.license && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#D4A537]/35 bg-[#D4A537]/12 px-2.5 py-0.5 text-[10.5px] font-semibold tracking-wide text-[#EBD08A]">
                  <Scale className="h-2.5 w-2.5 shrink-0 opacity-85" />
                  {media.license}
                </span>
              )}
            </div>

            {media.sourceUrl && (
              <a
                href={media.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-[#FCF9F2]/18 bg-[#FCF9F2]/8 px-3 py-1.5 text-[11.5px] font-medium text-[#FCF9F2] transition-colors hover:border-[#D4A537]/60 hover:bg-[#D4A537]/16 hover:text-[#F8E2A6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A537] shrink-0"
              >
                <span>{sourceLinkLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  if (typeof document !== 'undefined') {
    return createPortal(modalContent, document.body);
  }
  return modalContent;
};

export default ImageLightbox;
