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
        }, 500);
        return () => clearTimeout(timer);
      }
    } catch {
      setIsVisible(true);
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
      className="fixed inset-0 z-[120] bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 animate-fadeIn"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Informasi Penerimaan Murid Baru PAUD Hidayah"
    >
      <div
        className="relative w-fit max-w-[94vw] sm:max-w-[520px] bg-white rounded-2xl shadow-2xl border border-white/50 p-1.5 flex flex-col max-h-[94vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Floating Close Button (X) */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Tutup pengumuman"
          className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-black/65 hover:bg-black/85 text-white shadow-lg backdrop-blur-sm flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]">close</span>
        </button>

        {/* Clickable Poster (Full Space) */}
        <a
          href={targetHref}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          onClick={isExternal ? undefined : handleClose}
          className="group relative block rounded-xl overflow-hidden bg-[#FDFCF8] cursor-pointer"
          title="Klik untuk membuka formulir pendaftaran"
        >
          <img
            src={posterUrl}
            alt={posterAlt || 'Poster Penerimaan Murid Baru PAUD Hidayah'}
            className="block w-auto max-w-full max-h-[80vh] h-auto object-contain mx-auto transition-transform duration-300 group-hover:scale-[1.01]"
          />
        </a>

        {/* Simple Single CTA Button */}
        <div className="pt-1.5 shrink-0">
          <a
            href={targetHref}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            onClick={isExternal ? undefined : handleClose}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#188B48] hover:bg-[#136f3a] text-white font-bold text-sm shadow-sm active:scale-[0.99] transition-all"
          >
            <span>{ctaLabel || 'Daftar Online Sekarang'}</span>
            {isExternal && <span className="material-symbols-outlined text-[16px]">open_in_new</span>}
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
}
