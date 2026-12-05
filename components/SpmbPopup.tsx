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
      className="fixed inset-0 z-[120] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Informasi Penerimaan Murid Baru PAUD Hidayah"
    >
      <div
        className="relative w-full max-w-[460px] bg-white rounded-[28px] shadow-2xl overflow-hidden border-2 border-[#FCD116]/60 flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#188B48] text-white shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="material-symbols-outlined text-[#FCD116] text-[20px] shrink-0">campaign</span>
            <span className="font-bold text-xs sm:text-sm tracking-wide truncate">
              SPMB {waveLabel ? `${waveLabel} ` : ''}{academicYear ? `TA ${academicYear}` : 'PAUD Hidayah'}
            </span>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Tutup pengumuman"
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition-colors shrink-0 ml-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Clickable Poster Container */}
        <div className="relative bg-[#FDFCF8] flex items-center justify-center overflow-hidden p-3 sm:p-4 flex-1 min-h-0">
          <a
            href={targetHref}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            onClick={isExternal ? undefined : handleClose}
            className="group relative block rounded-2xl overflow-hidden shadow-md border border-gray-100 max-h-[60vh] cursor-pointer"
            title="Klik untuk membuka formulir pendaftaran"
          >
            <img
              src={posterUrl}
              alt={posterAlt || 'Poster Penerimaan Murid Baru PAUD Hidayah'}
              className="w-auto max-h-[60vh] h-auto object-contain mx-auto transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent py-2.5 px-3 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="inline-flex items-center gap-1.5 text-white text-xs font-bold">
                <span className="material-symbols-outlined text-[16px]">open_in_new</span>
                <span>Klik Poster untuk Mendaftar</span>
              </span>
            </div>
          </a>
        </div>

        {/* Footer CTA */}
        <div className="px-5 py-4 bg-white border-t border-gray-100 flex flex-col gap-2.5 shrink-0">
          {periodText && (
            <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#188B48] bg-[#EAF3EF] px-3 py-1.5 rounded-full">
              <span className="material-symbols-outlined text-[15px]">calendar_month</span>
              <span>Periode: {periodText}</span>
            </div>
          )}
          <div className="flex items-center gap-2.5">
            <a
              href={targetHref}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              onClick={isExternal ? undefined : handleClose}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#FCD116] text-[#1b1c1a] font-bold text-sm shadow-md hover:brightness-105 active:scale-[0.98] transition-all"
            >
              <span className="material-symbols-outlined text-[18px]">how_to_reg</span>
              <span>{ctaLabel || 'Daftar Online Sekarang'}</span>
              {isExternal && <span className="material-symbols-outlined text-[16px]">open_in_new</span>}
            </a>
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-3 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
            >
              Nanti
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
