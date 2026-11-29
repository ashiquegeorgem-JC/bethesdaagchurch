'use client';
import React, { useEffect, useRef } from 'react';

// ─── Pre-rendered Sprite System for 60 FPS Smooth Performance ──────────────
// Instead of calling ctx.save/restore/shadowBlur on every frame for hundreds of flakes
// (which triggers heavy GPU/CPU overhead causing page stutter), we pre-render snowflake
// templates onto small offscreen canvas sprites and blit them in batch.

type FlakeType = 'dot' | 'star6' | 'star8' | 'crystal';

interface Snowflake {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  rotation: number;
  rotationSpeed: number;
  swayAngle: number;
  swaySpeed: number;
  swayRange: number;
  spriteIndex: number;
}

// Generate off-screen cached sprite templates
function createSprites(isDark: boolean): HTMLCanvasElement[] {
  if (typeof document === 'undefined') return [];
  const sprites: HTMLCanvasElement[] = [];
  const types: FlakeType[] = ['dot', 'dot', 'star6', 'star8', 'crystal'];
  const sizes = [10, 16, 22, 28, 36]; // pixel sizes for the sprite canvases

  types.forEach((type) => {
    sizes.forEach((s) => {
      const off = document.createElement('canvas');
      off.width = s;
      off.height = s;
      const ctx = off.getContext('2d');
      if (!ctx) return;

      const center = s / 2;
      const r = s * 0.36;

      if (isDark) {
        ctx.shadowColor = 'rgba(180, 220, 255, 0.75)';
        ctx.shadowBlur = s * 0.25;
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#E0F2FE';
      } else {
        ctx.shadowColor = 'rgba(255, 255, 255, 0.6)';
        ctx.shadowBlur = s * 0.18;
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#F0F9FF';
      }
      ctx.lineWidth = Math.max(1, s * 0.05);

      if (type === 'dot') {
        ctx.beginPath();
        ctx.arc(center, center, r * 0.6, 0, Math.PI * 2);
        ctx.fill();
      } else if (type === 'star6') {
        const spikes = 6;
        const inner = r * 0.42;
        ctx.beginPath();
        for (let i = 0; i < spikes * 2; i++) {
          const angle = (i * Math.PI) / spikes;
          const dist = i % 2 === 0 ? r : inner;
          const px = center + Math.cos(angle) * dist;
          const py = center + Math.sin(angle) * dist;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
      } else if (type === 'star8') {
        const spikes = 8;
        const inner = r * 0.38;
        ctx.beginPath();
        for (let i = 0; i < spikes * 2; i++) {
          const angle = (i * Math.PI) / spikes;
          const dist = i % 2 === 0 ? r : inner;
          const px = center + Math.cos(angle) * dist;
          const py = center + Math.sin(angle) * dist;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
      } else if (type === 'crystal') {
        const arms = 6;
        for (let i = 0; i < arms; i++) {
          const angle = (i * Math.PI * 2) / arms;
          const ax = Math.cos(angle);
          const ay = Math.sin(angle);
          ctx.beginPath();
          ctx.moveTo(center, center);
          ctx.lineTo(center + ax * r, center + ay * r);
          ctx.stroke();

          // sub-branches
          const branchLen = r * 0.35;
          const bx = center + ax * r * 0.55;
          const by = center + ay * r * 0.55;
          const perp = angle + Math.PI / 3;
          ctx.beginPath();
          ctx.moveTo(bx, by);
          ctx.lineTo(bx + Math.cos(perp) * branchLen, by + Math.sin(perp) * branchLen);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(bx, by);
          ctx.lineTo(bx - Math.cos(perp) * branchLen, by - Math.sin(perp) * branchLen);
          ctx.stroke();
        }
        // center hub
        ctx.beginPath();
        ctx.arc(center, center, Math.max(1, r * 0.18), 0, Math.PI * 2);
        ctx.fill();
      }

      sprites.push(off);
    });
  });

  return sprites;
}

export default function LiveSnowfall() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let animId: number;
    let W = (canvas.width = window.innerWidth);
    let H = (canvas.height = window.innerHeight);

    let isDark = document.documentElement.classList.contains('dark');
    let sprites = createSprites(isDark);

    const darkObserver = new MutationObserver(() => {
      const currentDark = document.documentElement.classList.contains('dark');
      if (currentDark !== isDark) {
        isDark = currentDark;
        sprites = createSprites(isDark);
      }
    });
    darkObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    // Balanced for heavy snowfall feel without memory/CPU drag
    const COUNT = W < 480 ? 60 : W < 768 ? 90 : 130;

    const flakes: Snowflake[] = Array.from({ length: COUNT }, () => {
      const depth = Math.random(); // 0 = far, 1 = near
      const spriteIdx = Math.floor(Math.random() * sprites.length);
      const sprite = sprites[spriteIdx];
      const size = sprite ? sprite.width * (0.5 + depth * 0.5) : 16;

      return {
        x: Math.random() * W,
        y: Math.random() * H,
        size,
        speedY: depth * 1.5 + 0.6,
        speedX: (Math.random() - 0.5) * 0.5,
        opacity: depth * 0.5 + 0.45,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        swayAngle: Math.random() * Math.PI * 2,
        swaySpeed: Math.random() * 0.015 + 0.005,
        swayRange: depth * 1.0 + 0.4,
        spriteIndex: spriteIdx,
      };
    });

    const handleResize = () => {
      if (!canvas) return;
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize, { passive: true });

    let visible = true;
    const handleVis = () => {
      visible = !document.hidden;
    };
    document.addEventListener('visibilitychange', handleVis);

    // Optimized render loop using fast image draw
    const render = () => {
      if (!visible) {
        animId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, W, H);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];

        // Physics
        f.swayAngle += f.swaySpeed;
        f.x += Math.sin(f.swayAngle) * f.swayRange + f.speedX;
        f.y += f.speedY;
        f.rotation += f.rotationSpeed;

        // Screen wraps
        if (f.x > W + 20) f.x = -20;
        else if (f.x < -20) f.x = W + 20;

        if (f.y > H + 20) {
          f.y = -20;
          f.x = Math.random() * W;
        }

        const sprite = sprites[f.spriteIndex];
        if (!sprite) continue;

        ctx.globalAlpha = f.opacity;
        const halfSize = f.size / 2;

        // Fast rotation & blit
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rotation);
        ctx.drawImage(sprite, -halfSize, -halfSize, f.size, f.size);
        ctx.restore();
      }

      ctx.globalAlpha = 1.0;
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVis);
      darkObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[38] select-none will-change-transform"
    />
  );
}
