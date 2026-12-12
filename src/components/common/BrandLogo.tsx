'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
}

export function BrandLogo({ variant = 'dark', compact = false }: BrandLogoProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  const { contextSafe } = useGSAP({ scope: rootRef });

  const handleMouseEnter = contextSafe(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        '.vs-prism',
        { y: 0, rotation: 0 },
        { y: -2, rotation: 8, duration: 0.25, ease: 'power2.out', yoyo: true, repeat: 1 }
      );
      gsap.fromTo(
        '.vs-spark',
        { scale: 1 },
        { scale: 1.35, transformOrigin: 'center center', duration: 0.22, ease: 'power2.out', yoyo: true, repeat: 1 }
      );
    });
  });

  const isDark = variant === 'dark';

  return (
    <div
      ref={rootRef}
      onMouseEnter={handleMouseEnter}
      className="inline-flex items-center gap-3 select-none"
    >
      <div
        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
          isDark
            ? 'bg-[#163837] border-[#235351]'
            : 'bg-[#0F2928] border-[#163837]'
        }`}
      >
        <svg width="26" height="26" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <path
            d="M9.5 14C13.5 14 17 15.6 20 18.6C23 15.6 26.5 14 30.5 14V27.5C26.5 27.5 23 29 20 31.5C17 29 13.5 27.5 9.5 27.5V14Z"
            stroke="#2DD4BF"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M20 18.6V31.2"
            stroke="#2DD4BF"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            className="vs-prism"
            d="M20 7.5L23.5 12L20 15.5L16.5 12L20 7.5Z"
            fill="#0D9488"
            stroke="#5EEAD4"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <circle className="vs-spark" cx="30" cy="10" r="2.6" fill="#F59E0B" />
        </svg>
      </div>

      {!compact && (
        <div className="leading-tight text-left">
          <div
            className={`text-[18px] font-extrabold tracking-[-0.02em] ${
              isDark ? 'text-white' : 'text-[#102A2A]'
            }`}
          >
            Vina<span className={isDark ? 'text-[#2DD4BF]' : 'text-[#0D9488]'}>Study</span>
          </div>
          <div
            className={`text-[11px] font-medium ${
              isDark ? 'text-[#9EC5C1]' : 'text-[#4B6565]'
            }`}
          >
            Học & Kiểm tra Đa môn
          </div>
        </div>
      )}
    </div>
  );
}
