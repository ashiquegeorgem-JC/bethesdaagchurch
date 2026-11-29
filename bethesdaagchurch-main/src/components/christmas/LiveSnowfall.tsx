'use client';
import React, { useEffect, useRef } from 'react';

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  opacity: number;
  swayAngle: number;
  swaySpeed: number;
  swayRange: number;
  isBlurred: boolean;
}

/**
 * LiveSnowfall
 * ------------
 * THE ONLY CONTINUOUS ANIMATION on the website.
 * Highly optimized HTML5 Canvas snowfall with natural drift,
 * varied sizes, speeds, and soft depth field.
 * Non-blocking: pointer-events-none.
 */
export default function LiveSnowfall() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Accessibility check: disable animation if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Dynamic density: 28 flakes on mobile, 55 on desktop
    const flakeCount = width < 768 ? 28 : 55;
    const flakes: Snowflake[] = [];

    for (let i = 0; i < flakeCount; i++) {
      flakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2.4 + 1.1, // 1.1px to 3.5px
        speedY: Math.random() * 0.95 + 0.65, // gentle natural descent
        speedX: (Math.random() - 0.5) * 0.35,
        opacity: Math.random() * 0.45 + 0.5, // 0.5 to 0.95 (clearly visible)
        swayAngle: Math.random() * Math.PI * 2,
        swaySpeed: Math.random() * 0.018 + 0.008,
        swayRange: Math.random() * 0.8 + 0.4,
        isBlurred: Math.random() > 0.65, // ~35% blurred for natural depth
      });
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize, { passive: true });

    let isVisible = true;
    const handleVisibility = () => {
      isVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibility);

    const render = () => {
      if (!isVisible) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const flake = flakes[i];

        // Slight horizontal sway & drift
        flake.swayAngle += flake.swaySpeed;
        flake.x += Math.sin(flake.swayAngle) * flake.swayRange + flake.speedX;
        flake.y += flake.speedY;

        // Wrap around horizontally
        if (flake.x > width + 10) flake.x = -10;
        else if (flake.x < -10) flake.x = width + 10;

        // Wrap around vertically: regenerate continuously from top
        if (flake.y > height + 10) {
          flake.y = -10;
          flake.x = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);

        if (flake.isBlurred) {
          ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity * 0.7})`;
          ctx.shadowBlur = 5;
          ctx.shadowColor = 'rgba(255, 255, 255, 0.85)';
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
          ctx.shadowBlur = 0;
        }

        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[38] select-none"
    />
  );
}
