'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

interface SpmbPopupProps {
  enabled: boolean;
  posterUrl: string | null;
  posterAlt?: string;
  registrationUrl: string | null;
  waveLabel?: string;
  academicYear?: string;
  periodText?: string;
  ctaLabel?: string;
}

export default function SpmbPopup({
  enabled,
  posterUrl,
  posterAlt,
  registrationUrl,
  waveLabel,
  academicYear,
  periodText,
  ctaLabel,
}: SpmbPopupProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!enabled || !posterUrl) return;

    try {
      const dismissed = sessionStorage.getItem('paud_hidayah_spmb_popup_closed');
      if (!dismissed) {
        const timer = setTimeout(() => {
          setIsVisible(true);
        }, 250);
        return () => clearTimeout(timer);
      }
    } catch {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 250);
      return () => clearTimeout(timer);
    }
  }, [enabled, posterUrl]);

  useEffect(() => {
    if (!isVisible) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isVisible]);

  const handleClose = () => {
    setIsVisible(false);
    try {
      sessionStorage.setItem('paud_hidayah_spmb_popup_closed', 'true');
    } catch {
      // ignore storage errors
    }
  };

  if (!mounted || !isVisible || !posterUrl) return null;

  const targetHref = registrationUrl || '#daftar-ppdb';
  const isExternal = Boolean(registrationUrl);

  return createPortal(
    <div
      className="fixed inset-0 z-[120] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Informasi Penerimaan Murid Baru PAUD Hidayah"
    >
      <div
        className="relative w-fit max-w-[92vw] sm:max-w-[520px] flex flex-col items-center gap-3 max-h-[94vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Borderless Clickable Poster with Floating Close Button */}
        <div className="relative rounded-2xl overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
          <button
            type="button"
            onClick={handleClose}
            aria-label="Tutup pengumuman"
            className="absolute top-2.5 right-2.5 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 text-white shadow-lg backdrop-blur-md flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>

          <a
            href={targetHref}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            onClick={isExternal ? undefined : handleClose}
            className="group block cursor-pointer"
            title="Klik untuk membuka formulir pendaftaran"
          >
            <img
              src={posterUrl}
              alt={posterAlt || 'Poster Penerimaan Murid Baru PAUD Hidayah'}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="block w-auto max-w-full max-h-[80vh] h-auto object-contain transition-transform duration-300 group-hover:scale-[1.01]"
            />
          </a>
        </div>

        {/* Floating Simple Pill CTA */}
        <a
          href={targetHref}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          onClick={isExternal ? undefined : handleClose}
          className="w-full max-w-[320px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#FCD116] hover:brightness-105 text-[#1b1c1a] font-bold text-sm shadow-xl active:scale-[0.98] transition-all shrink-0"
        >
          <span>{ctaLabel || 'Daftar Online Sekarang'}</span>
          {isExternal && <span className="material-symbols-outlined text-[16px]">open_in_new</span>}
        </a>
      </div>
    </div>,
    document.body
  );
}
