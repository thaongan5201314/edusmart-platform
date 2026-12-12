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
  trackClassName = 'bg-[#E9EFF1]',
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

export function AnimatedDonutScore({
  score,
  passed,
  size = 136,
}: {
  score: number;
  passed: boolean;
  size?: number;
}) {
  const circleRef = useRef<SVGCircleElement>(null);
  const clamped = Math.max(0, Math.min(100, score));
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference * (1 - clamped / 100);

  useGSAP(
    () => {
      if (!circleRef.current) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          circleRef.current,
          { strokeDashoffset: circumference },
          {
            strokeDashoffset: targetOffset,
            duration: 0.85,
            ease: 'power2.out',
          }
        );
      });
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(circleRef.current, { strokeDashoffset: targetOffset });
      });
    },
    { dependencies: [clamped, circumference, targetOffset] }
  );

  return (
    <div
      className="relative inline-flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#E9EFF1"
          strokeWidth={strokeWidth}
        />
        <circle
          ref={circleRef}
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={passed ? '#2B788B' : '#C44D34'}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={targetOffset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <AnimatedNumber
          value={clamped}
          className="text-3xl font-extrabold text-[#111827] leading-none"
        />
        <span className="text-[11px] font-bold text-[#58656E] mt-1">/ 100 điểm</span>
      </div>
    </div>
  );
}
