'use client';

import React, { useRef, useState } from 'react';

interface SpotlightCardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}

export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(255, 255, 255, 0.08)',
  ...props
}: SpotlightCardProps) {
  const divRef = useRef<HTMLDivElement>(null);

  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (
    e: React.MouseEvent<HTMLDivElement>
  ) => {
    if (!divRef.current) return;

    const rect = divRef.current.getBoundingClientRect();

    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`
        group
        relative
        overflow-hidden
        rounded-2xl
        border
        border-white/[0.08]
        bg-white/[0.025]
        backdrop-blur-xl
        shadow-[0_10px_40px_rgba(0,0,0,0.25)]
        transition-all
        duration-500
        hover:-translate-y-1
        hover:border-white/[0.15]
        hover:bg-white/[0.04]
        hover:shadow-[0_20px_50px_rgba(0,0,0,0.35)]
        ${className}
      `}
      {...props}
    >

      {/* Soft Mouse Light */}
      <div
        className="
          pointer-events-none
          absolute
          -inset-px
          rounded-2xl
          transition-opacity
          duration-500
        "
        style={{
          opacity,
          background: `
            radial-gradient(
              350px circle at
              ${position.x}px
              ${position.y}px,
              ${spotlightColor},
              transparent 70%
            )
          `,
        }}
      />

      {/* Top Border Highlight */}
      <div
        className="
          pointer-events-none
          absolute
          top-0
          left-[10%]
          right-[10%]
          h-px
          bg-gradient-to-r
          from-transparent
          via-white/20
          to-transparent
          opacity-0
          transition-opacity
          duration-500
          group-hover:opacity-100
        "
      />

      {/* Content */}
      <div className="relative z-10 h-full">
        {children}
      </div>

    </div>
  );
}