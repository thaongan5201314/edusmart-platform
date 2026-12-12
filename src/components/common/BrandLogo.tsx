'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
}

export function BrandLogo({ variant = 'light', compact = false }: BrandLogoProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { contextSafe } = useGSAP({ scope: rootRef });

  const handleMouseEnter = contextSafe(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        '.km-spark',
        { scale: 1, rotation: 0 },
        {
          scale: 1.24,
          rotation: 45,
          transformOrigin: 'center center',
          duration: 0.25,
          ease: 'power2.out',
          yoyo: true,
          repeat: 1,
        }
      );
      gsap.fromTo(
        '.km-fold',
        { x: 0, y: 0 },
        { x: 1, y: -1, duration: 0.2, ease: 'power2.out', yoyo: true, repeat: 1 }
      );
    });
  });

  const isDark = variant === 'dark';

  return (
    <div
      ref={rootRef}
      onMouseEnter={handleMouseEnter}
      className="inline-flex items-center gap-2.5 select-none"
    >
      <div
        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
          isDark ? 'bg-[#223844]' : 'bg-[#2B788B]'
        }`}
      >
        <svg width="24" height="24" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <path
            d="M11.5 9.5H23.5L29.5 15.5V30.5L20 25.2L10.5 30.5V10.5C10.5 9.95 10.95 9.5 11.5 9.5Z"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            className="km-fold"
            d="M23.5 9.5V15.5H29.5"
            stroke="#C3DCE3"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="km-spark"
            d="M20 14.5L22.6 17.6L20 20.7L17.4 17.6L20 14.5Z"
            fill="#C44D34"
          />
        </svg>
      </div>

      {!compact && (
        <div className="leading-tight text-left">
          <div
            className={`text-[18px] font-extrabold tracking-[-0.03em] ${
              isDark ? 'text-white' : 'text-[#111827]'
            }`}
          >
            Learn<span className={isDark ? 'text-[#C3DCE3]' : 'text-[#2B788B]'}>ix</span>
          </div>
          <div
            className={`text-[10.5px] font-medium ${
              isDark ? 'text-[#9FB8C3]' : 'text-[#58656E]'
            }`}
          >
            Tin học THCS • Lớp 6–9
          </div>
        </div>
      )}
    </div>
  );
}
