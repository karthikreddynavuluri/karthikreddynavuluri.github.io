import React, { useEffect, useRef } from 'react';

interface RedThreadCanvasProps {
  variant?: 'hero' | 'cosmic' | 'story' | 'finale';
  className?: string;
}

export const RedThreadCanvas: React.FC<RedThreadCanvasProps> = ({
  variant = 'hero',
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animId = 0;
    let t = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, rect.width * dpr);
      canvas.height = Math.max(1, rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawRibbon = (width: number, height: number, time: number) => {
      ctx.clearRect(0, 0, width, height);

      const points: { x: number; y: number }[] = [];
      const steps = 160;

      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const x = -20 + u * (width + 40);
        let y = height * 0.5;

        if (variant === 'hero') {
          // Graceful sweeping ribbon with subtle twin loops flanking the title like the video
          const loopLeft = Math.exp(-Math.pow((u - 0.27) / 0.085, 2));
          const loopRight = Math.exp(-Math.pow((u - 0.72) / 0.075, 2));
          const wave =
            Math.sin(u * Math.PI * 3.1 + time * 0.75) * (height * 0.045) +
            Math.cos(u * Math.PI * 1.8 - time * 0.45) * (height * 0.03);
          const loopOffsetX =
            Math.sin((u - 0.27) * 32 + time * 0.5) * loopLeft * -42 +
            Math.sin((u - 0.72) * 32 - time * 0.4) * loopRight * 34;
          const loopOffsetY =
            Math.cos((u - 0.27) * 18) * loopLeft * -(height * 0.13) +
            Math.cos((u - 0.72) * 18) * loopRight * (height * 0.11);

          y =
            height * (0.49 - (u - 0.5) * 0.04) +
            wave +
            loopOffsetY +
            Math.sin(u * Math.PI * 2 + time * 0.35) * 14;
          points.push({ x: x + loopOffsetX, y });
        } else if (variant === 'cosmic') {
          // Ethereal looping comet thread across the night sky
          const centerLoop = Math.exp(-Math.pow((u - 0.5) / 0.14, 2));
          const wave =
            Math.sin(u * Math.PI * 2.8 + time * 0.55) * (height * 0.075);
          const swirlX =
            Math.sin((u - 0.5) * 20 + time * 0.3) * centerLoop * 58;
          const swirlY =
            -Math.cos((u - 0.5) * 15) * centerLoop * (height * 0.19);
          y = height * 0.54 + wave + swirlY;
          points.push({ x: x + swirlX, y });
        } else if (variant === 'finale') {
          // Calm sweeping red arc curving along the twilight mountain ridge
          const arch = Math.sin(u * Math.PI) * -(height * 0.06);
          const wave = Math.sin(u * Math.PI * 2.2 - time * 0.45) * (height * 0.055);
          y = height * 0.73 - u * (height * 0.14) + arch + wave;
          points.push({ x, y });
        } else {
          // Soft horizontal flowing story thread
          const wave =
            Math.sin(u * Math.PI * 3.4 + time * 0.65) * (height * 0.06) +
            Math.cos(u * Math.PI * 1.4 - time * 0.4) * (height * 0.03);
          y = height * 0.52 + wave;
          points.push({ x, y });
        }
      }

      const tracePath = () => {
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (let i = 1; i < points.length - 1; i++) {
          const xc = (points[i].x + points[i + 1].x) * 0.5;
          const yc = (points[i].y + points[i + 1].y) * 0.5;
          ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
        }
        const last = points[points.length - 1];
        ctx.lineTo(last.x, last.y);
      };

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (variant === 'cosmic') {
        // Outer blue stardust halo
        tracePath();
        ctx.strokeStyle = 'rgba(130, 210, 255, 0.25)';
        ctx.lineWidth = 14;
        ctx.stroke();

        // Mid shimmer
        tracePath();
        ctx.strokeStyle = 'rgba(220, 244, 255, 0.6)';
        ctx.lineWidth = 3.5;
        ctx.stroke();

        // Crisp starlight core
        tracePath();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Sparkling particles along the cosmic thread
        for (let i = 0; i < points.length; i += 4) {
          const p = points[i];
          const flicker = 0.4 + 0.6 * Math.abs(Math.sin(time * 2.2 + i * 0.6));
          const r = (i % 12 === 0 ? 2.4 : 1.3) * flicker;
          ctx.beginPath();
          ctx.arc(
            p.x + Math.sin(time + i) * 4,
            p.y + Math.cos(time * 1.1 + i) * 5,
            r,
            0,
            Math.PI * 2
          );
          ctx.fillStyle = `rgba(255, 255, 255, ${0.7 * flicker})`;
          ctx.fill();
        }
      } else {
        // Luminous crimson-red musubi silk ribbon
        const grad = ctx.createLinearGradient(0, 0, width, 0);
        if (variant === 'finale') {
          grad.addColorStop(0, 'rgba(224, 48, 86, 0.15)');
          grad.addColorStop(0.2, 'rgba(235, 58, 92, 0.88)');
          grad.addColorStop(0.55, 'rgba(255, 118, 145, 0.95)');
          grad.addColorStop(0.85, 'rgba(224, 48, 86, 0.82)');
          grad.addColorStop(1, 'rgba(224, 48, 86, 0.1)');
        } else {
          grad.addColorStop(0, 'rgba(210, 32, 62, 0.65)');
          grad.addColorStop(0.3, 'rgba(236, 48, 79, 0.96)');
          grad.addColorStop(0.52, 'rgba(255, 112, 134, 0.98)');
          grad.addColorStop(0.75, 'rgba(225, 36, 68, 0.95)');
          grad.addColorStop(1, 'rgba(200, 28, 56, 0.72)');
        }

        // Wide ambient glow
        tracePath();
        ctx.strokeStyle = 'rgba(235, 56, 86, 0.24)';
        ctx.lineWidth = variant === 'finale' ? 20 : 14;
        ctx.stroke();

        // Secondary soft shadow/depth strand
        ctx.save();
        ctx.translate(0, 3);
        tracePath();
        ctx.strokeStyle = 'rgba(130, 12, 34, 0.36)';
        ctx.lineWidth = variant === 'finale' ? 6 : 4.5;
        ctx.stroke();
        ctx.restore();

        // Main vivid red silk cord
        tracePath();
        ctx.strokeStyle = grad;
        ctx.lineWidth = variant === 'finale' ? 6.5 : 3.8;
        ctx.stroke();

        // Specular sunlit silk highlight
        tracePath();
        ctx.strokeStyle = 'rgba(255, 224, 230, 0.68)';
        ctx.lineWidth = variant === 'finale' ? 1.8 : 1.15;
        ctx.stroke();

        // Gentle braided shimmer motes
        for (let i = 6; i < points.length; i += 14) {
          const p = points[i];
          const pulse = 0.35 + 0.65 * Math.abs(Math.sin(time * 1.8 + i * 0.4));
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.8 * pulse, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 230, 235, ${0.65 * pulse})`;
          ctx.fill();
        }
      }
    };

    const loop = () => {
      const rect = canvas.getBoundingClientRect();
      drawRibbon(rect.width, rect.height, t);
      if (!prefersReducedMotion) {
        t += 0.016;
        animId = requestAnimationFrame(loop);
      }
    };

    loop();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none block h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
};
