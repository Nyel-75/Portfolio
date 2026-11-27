import React, { useEffect, useRef } from "react";

interface InkParticleCanvasProps {
  enabled: boolean;
}

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  angle: number;
  spin: number;
  swayOffset: number;
  swaySpeed: number;
  opacity: number;
  color: string;
}

interface Ember {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  drift: number;
  phase: number;
  opacity: number;
}

const PETAL_COLORS = ["#D63A32", "#C8322B", "#E45A52", "#9F231E"];

export const InkParticleCanvas: React.FC<InkParticleCanvasProps> = ({
  enabled,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let pointerOffsetX = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const petalCount = width < 768 ? 16 : 30;
    const emberCount = width < 768 ? 14 : 26;

    const petals: Petal[] = Array.from({ length: petalCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 5 + Math.random() * 7,
      speedY: 0.45 + Math.random() * 0.75,
      speedX: -0.35 - Math.random() * 0.45,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.024,
      swayOffset: Math.random() * Math.PI * 2,
      swaySpeed: 0.012 + Math.random() * 0.014,
      opacity: 0.25 + Math.random() * 0.48,
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
    }));

    const embers: Ember[] = Array.from({ length: emberCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 1 + Math.random() * 2.1,
      speedY: -(0.22 + Math.random() * 0.45),
      drift: (Math.random() - 0.5) * 0.3,
      phase: Math.random() * Math.PI * 2,
      opacity: 0.25 + Math.random() * 0.55,
    }));

    const onScroll = () => {
      const currentY = window.scrollY;
      scrollVelocity = Math.max(-18, Math.min(18, (currentY - lastScrollY) * 0.35));
      lastScrollY = currentY;
    };

    const onPointerMove = (e: MouseEvent) => {
      pointerOffsetX = (e.clientX / width - 0.5) * 0.65;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onPointerMove, { passive: true });

    let tick = 0;

    const render = () => {
      tick += 1;
      scrollVelocity *= 0.92;

      ctx.clearRect(0, 0, width, height);

      // Draw rising warm antique-gold embers
      for (const e of embers) {
        e.y += e.speedY - scrollVelocity * 0.14;
        e.x += e.drift + Math.sin(tick * 0.018 + e.phase) * 0.25 + pointerOffsetX * 0.25;

        if (e.y < -10) {
          e.y = height + 10;
          e.x = Math.random() * width;
        } else if (e.y > height + 10) {
          e.y = -10;
        }
        if (e.x < -10) e.x = width + 10;
        if (e.x > width + 10) e.x = -10;

        const flicker = 0.65 + 0.35 * Math.sin(tick * 0.05 + e.phase);
        const alpha = e.opacity * flicker;
        const grad = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.radius * 3.2);
        grad.addColorStop(0, `rgba(246, 226, 165, ${alpha})`);
        grad.addColorStop(0.5, `rgba(212, 175, 55, ${alpha * 0.55})`);
        grad.addColorStop(1, "rgba(212, 175, 55, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.radius * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw tumbling crimson plum blossom petals
      for (const p of petals) {
        p.swayOffset += p.swaySpeed;
        p.angle += p.spin;
        p.y += p.speedY - scrollVelocity * 0.22;
        p.x += p.speedX + Math.sin(p.swayOffset) * 0.6 + pointerOffsetX * 0.65;

        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        } else if (p.y < -24) {
          p.y = height + 16;
        }
        if (p.x < -24) p.x = width + 20;
        if (p.x > width + 24) p.x = -20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.scale(1, 0.65 + 0.35 * Math.sin(p.swayOffset * 1.4));
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;

        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(
          p.size * 0.85,
          -p.size * 0.55,
          p.size * 0.7,
          p.size * 0.75,
          0,
          p.size
        );
        ctx.bezierCurveTo(
          -p.size * 0.7,
          p.size * 0.75,
          -p.size * 0.85,
          -p.size * 0.55,
          0,
          -p.size
        );
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onPointerMove);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-20"
    />
  );
};
