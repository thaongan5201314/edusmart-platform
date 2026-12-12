'use client';

import React, { useRef } from 'react';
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
  return <div className={className}>{children}</div>;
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
            duration: 0.35,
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
  const spanRef = useRef<HTMLSpanElement>(null);
  const counterRef = useRef({ val: 0 });

  useGSAP(
    () => {
      if (!spanRef.current) return;
      const el = spanRef.current;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        counterRef.current.val = 0;
        gsap.to(counterRef.current, {
          val: value,
          duration: 0.35,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = `${Math.round(counterRef.current.val)}${suffix}`;
          },
        });
      });
      mm.add('(prefers-reduced-motion: reduce)', () => {
        el.textContent = `${value}${suffix}`;
      });
    },
    { dependencies: [value, suffix] }
  );

  return (
    <span ref={spanRef} className={`tabular-nums ${className}`}>
      {value}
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
