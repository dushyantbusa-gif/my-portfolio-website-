import React, { useRef, useState } from 'react';

export interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  spotlightRadius?: number;
  enableTilt?: boolean;
  maxTilt?: number;
  onClick?: () => void;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  spotlightColor = 'rgba(167, 139, 250, 0.17)',
  spotlightRadius = 340,
  enableTilt = true,
  maxTilt = 5,
  onClick,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const isDesktopInteractive = () => {
    if (typeof window === 'undefined') return false;
    return (
      window.innerWidth >= 1024 &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !isDesktopInteractive()) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });

    if (enableTilt && maxTilt > 0) {
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -maxTilt;
      const rotateY = ((x - centerX) / centerX) * maxTilt;
      setTilt({ rotateX, rotateY });
    }
  };

  const handleMouseEnter = () => {
    if (!isDesktopInteractive()) return;
    setOpacity(1);
  };

  const handleMouseLeave = () => {
    setOpacity(0);
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const activeTransform =
    enableTilt && (tilt.rotateX !== 0 || tilt.rotateY !== 0)
      ? `perspective(1100px) rotateX(${tilt.rotateX.toFixed(2)}deg) rotateY(${tilt.rotateY.toFixed(2)}deg)`
      : undefined;

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={
        activeTransform
          ? {
              transform: activeTransform,
              transition: opacity
                ? 'transform 140ms cubic-bezier(0.16, 1, 0.3, 1), border-color 180ms ease'
                : 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1), border-color 180ms ease',
            }
          : undefined
      }
      className={`relative overflow-hidden rounded-2xl bg-[#0F0F16]/90 backdrop-blur-sm border border-[#232334] hover:border-[#3B3654] lg:will-change-transform ${className}`}
    >
      {/* Radial Spotlight Overlay (Desktop Only) */}
      {opacity > 0 && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300 z-10"
            style={{
              opacity,
              background: `radial-gradient(${spotlightRadius}px circle at ${mousePos.x}px ${mousePos.y}px, ${spotlightColor}, transparent 75%)`,
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 z-10"
            style={{
              opacity: opacity * 0.9,
              background: `radial-gradient(${Math.round(
                spotlightRadius * 0.65
              )}px circle at ${mousePos.x}px ${mousePos.y}px, rgba(167, 139, 250, 0.32), transparent 80%)`,
              maskImage: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              maskComposite: 'exclude',
              WebkitMaskComposite: 'xor',
              padding: '1px',
            }}
          />
        </>
      )}
      <div className="relative z-20 h-full">{children}</div>
    </div>
  );
};
