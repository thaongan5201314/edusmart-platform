'use client';

import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

export function StaggerSection({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const targets = containerRef.current?.querySelectorAll('[data-stagger]');
      if (!targets || targets.length === 0) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from(targets, {
          y: 10,
          autoAlpha: 0,
          duration: 0.35,
          stagger: 0.045,
          ease: 'power2.out',
          clearProps: 'transform,visibility,opacity',
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

export function AnimatedProgressBar({
  percent,
  color = 'var(--brand-primary)',
  trackClassName = 'bg-[#EFEAE1]',
  heightClassName = 'h-2',
}: {
  percent: number;
  color?: string;
  trackClassName?: string;
  heightClassName?: string;
}) {
  const fillRef = useRef<HTMLDivElement>(null);
  const clamped = Math.max(0, Math.min(100, percent));

  useGSAP(
    () => {
      if (!fillRef.current) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          fillRef.current,
          { scaleX: 0 },
          {
            scaleX: clamped / 100,
            duration: 0.65,
            ease: 'power2.out',
            transformOrigin: 'left center',
          }
        );
      });
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(fillRef.current, {
          scaleX: clamped / 100,
          transformOrigin: 'left center',
        });
      });
    },
    { dependencies: [clamped] }
  );

  return (
    <div className={`w-full ${heightClassName} rounded-full overflow-hidden ${trackClassName}`}>
      <div
        ref={fillRef}
        className="w-full h-full rounded-full origin-left"
        style={{ backgroundColor: color, transform: `scaleX(${clamped / 100})` }}
      />
    </div>
  );
}

export function AnimatedNumber({
  value,
  suffix = '',
  className = '',
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const [display, setDisplay] = useState(value);
  const counterRef = useRef({ val: 0 });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        counterRef.current.val = 0;
        gsap.to(counterRef.current, {
          val: value,
          duration: 0.65,
          ease: 'power2.out',
          onUpdate: () => {
            setDisplay(Math.round(counterRef.current.val));
          },
        });
      });
      mm.add('(prefers-reduced-motion: reduce)', () => {
        setDisplay(value);
      });
    },
    { dependencies: [value] }
  );

  return (
    <span className={`tabular-nums ${className}`}>
      {display}
      {suffix}
    </span>
  );
}
