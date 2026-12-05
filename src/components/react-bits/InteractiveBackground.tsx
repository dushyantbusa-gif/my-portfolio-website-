import React, { useEffect, useRef } from 'react';

export type BackgroundMode = 'aurora' | 'squares';

export interface InteractiveBackgroundProps {
  mode: BackgroundMode;
  className?: string;
}

export const InteractiveBackground: React.FC<InteractiveBackgroundProps> = ({
  mode,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let time = 0;
    let lastFrameTime = 0;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const resize = () => {
      const isMobile = window.innerWidth < 768;
      const dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 1024) return;
      pointerRef.current = { x: e.clientX, y: e.clientY };
    };

    const drawFrame = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const isMobile = width < 768;

      ctx.clearRect(0, 0, width, height);

      if (mode === 'aurora') {
        const orbs = isMobile
          ? [
              {
                x: width * 0.25 + Math.sin(time * 0.7) * 60,
                y: height * 0.2 + Math.cos(time * 0.5) * 40,
                r: Math.min(width, 420) * 0.65,
                color: 'rgba(167, 139, 250, 0.10)',
              },
              {
                x: width * 0.75 + Math.cos(time * 0.5) * 60,
                y: height * 0.38 + Math.sin(time * 0.6) * 50,
                r: Math.min(width, 460) * 0.65,
                color: 'rgba(139, 92, 246, 0.085)',
              },
            ]
          : [
              {
                x: width * 0.25 + Math.sin(time * 0.9) * 140,
                y: height * 0.22 + Math.cos(time * 0.7) * 80,
                r: Math.min(width, 640) * 0.55,
                color: 'rgba(167, 139, 250, 0.11)',
              },
              {
                x: width * 0.72 + Math.cos(time * 0.6) * 160,
                y: height * 0.35 + Math.sin(time * 0.8) * 100,
                r: Math.min(width, 680) * 0.6,
                color: 'rgba(139, 92, 246, 0.095)',
              },
              {
                x:
                  pointerRef.current.x > 0
                    ? pointerRef.current.x
                    : width * 0.5 + Math.sin(time) * 90,
                y:
                  pointerRef.current.y > 0
                    ? pointerRef.current.y
                    : height * 0.5 + Math.cos(time) * 60,
                r: 360,
                color: 'rgba(196, 181, 253, 0.08)',
              },
            ];

        orbs.forEach((orb) => {
          const grad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
          grad.addColorStop(0, orb.color);
          grad.addColorStop(1, 'rgba(8, 8, 12, 0)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, width, height);
        });

        // Subtle architectural reference grid overlay (skip extra path strokes on small mobile screens)
        if (!isMobile) {
          const gridSize = 64;
          ctx.strokeStyle = 'rgba(167, 139, 250, 0.025)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          for (let x = 0; x < width; x += gridSize) {
            ctx.moveTo(x, 0);
            ctx.lineTo(x, height);
          }
          for (let y = 0; y < height; y += gridSize) {
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
          }
          ctx.stroke();
        }
      } else {
        const squareSize = isMobile ? 64 : 48;
        const offsetX = (time * 14) % squareSize;
        const offsetY = (time * 10) % squareSize;

        ctx.strokeStyle = 'rgba(167, 139, 250, 0.042)';
        ctx.lineWidth = 1;

        for (let x = -squareSize; x < width + squareSize; x += squareSize) {
          for (let y = -squareSize; y < height + squareSize; y += squareSize) {
            const drawX = x + offsetX;
            const drawY = y + offsetY;

            if (!isMobile && pointerRef.current.x > 0) {
              const dx = pointerRef.current.x - (drawX + squareSize / 2);
              const dy = pointerRef.current.y - (drawY + squareSize / 2);
              const dist = Math.sqrt(dx * dx + dy * dy);

              if (dist < 160) {
                const intensity = (1 - dist / 160) * 0.2;
                ctx.fillStyle = `rgba(167, 139, 250, ${intensity.toFixed(3)})`;
                ctx.fillRect(drawX, drawY, squareSize, squareSize);
              }
            }

            ctx.strokeRect(drawX, drawY, squareSize, squareSize);
          }
        }
      }
    };

    const renderLoop = (timestamp: number) => {
      if (document.hidden || reducedMotionQuery.matches) {
        return;
      }

      const isMobile = window.innerWidth < 768;
      const minFrameInterval = isMobile ? 42 : 16; // ~24fps on mobile to save battery/GPU, 60fps on desktop

      if (timestamp - lastFrameTime >= minFrameInterval) {
        lastFrameTime = timestamp;
        time += isMobile ? 0.012 : 0.008;
        drawFrame();
      }

      animationFrameId = window.requestAnimationFrame(renderLoop);
    };

    const handleResize = () => {
      resize();
      drawFrame();
    };

    const handleVisibilityOrMotionChange = () => {
      window.cancelAnimationFrame(animationFrameId);
      if (!document.hidden && !reducedMotionQuery.matches) {
        animationFrameId = window.requestAnimationFrame(renderLoop);
      } else {
        drawFrame();
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityOrMotionChange);
    reducedMotionQuery.addEventListener('change', handleVisibilityOrMotionChange);

    // Draw initial frame immediately
    drawFrame();

    if (!reducedMotionQuery.matches) {
      animationFrameId = window.requestAnimationFrame(renderLoop);
    }

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('visibilitychange', handleVisibilityOrMotionChange);
      reducedMotionQuery.removeEventListener('change', handleVisibilityOrMotionChange);
    };
  }, [mode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 h-full w-full ${className}`}
    />
  );
};
