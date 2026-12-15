'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface Particle3D {
  x: number;
  y: number;
  z: number;
  baseSize: number;
  speedZ: number;
  speedY: number;
  colorIdx: 0 | 1 | 2;
  phase: number;
  twinkleSpeed: number;
}

const MAX_DEPTH = 1000;
const MIN_DEPTH = 90;
const FOV = 540;

const PALETTE_COLORS = [
  '#94B8D0', // ~60% Muted Cool Slate-White
  '#24D2E6', // ~22% Aqua Splash
  '#3B82F6', // ~18% Diode Blue
] as const;

function createParticle(randomZ = true): Particle3D {
  const roll = Math.random();
  const colorIdx: 0 | 1 | 2 = roll < 0.6 ? 0 : roll < 0.82 ? 1 : 2;

  return {
    x: (Math.random() - 0.5) * 2.8,
    y: (Math.random() - 0.5) * 2.4,
    z: randomZ ? MIN_DEPTH + Math.random() * (MAX_DEPTH - MIN_DEPTH) : MAX_DEPTH,
    baseSize: 0.72 + Math.random() * 0.34, // Maps across Z-depth strictly between 0.5px and 1.3px
    speedZ: 7 + Math.random() * 13, // Calm ~50% slower forward Z drift
    speedY: 0.004 + Math.random() * 0.008, // Whisper-slow ambient upward float
    colorIdx,
    phase: Math.random() * Math.PI * 2,
    twinkleSpeed: 0.6 + Math.random() * 0.9,
  };
}

/**
 * Whisper-quiet futuristic fixed 3D atmospheric micro-dust field
 * and subtle blurred aurora light ribbons anchored at z-0 over html's #070D17 canvas.
 */
export default function FuturisticBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const auroraOneRef = useRef<HTMLDivElement>(null);
  const auroraTwoRef = useRef<HTMLDivElement>(null);
  const auroraThreeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const camera = { tiltX: 0, tiltY: 0, scrollZ: 0, scrollYOffset: 0 };

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles: Particle3D[] = [];

    const getTargetCount = () => {
      const isCoarse = window.matchMedia('(pointer: coarse)').matches;
      return width < 768 || isCoarse ? 140 : 390;
    };

    const buildParticles = () => {
      particles = Array.from({ length: getTargetCount() }, () => createParticle(true));
    };

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const expectedCount = getTargetCount();
      if (Math.abs(particles.length - expectedCount) > 20 || particles.length === 0) {
        buildParticles();
      }
    };

    const drawFrame = (timeSec: number, dt: number, animateDrift: boolean) => {
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const spreadX = Math.max(width, 900) * 0.85;
      const spreadY = Math.max(height, 700) * 0.82;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (animateDrift) {
          p.z -= p.speedZ * dt;
          p.y -= p.speedY * dt;

          if (p.y < -1.2) {
            p.y = 1.2;
          }
          if (p.z <= MIN_DEPTH) {
            p.z = MAX_DEPTH;
            p.x = (Math.random() - 0.5) * 2.8;
            p.y = (Math.random() - 0.5) * 2.4;
          }
        }

        const effectiveZ = p.z - camera.scrollZ;
        const wrappedZ =
          effectiveZ < MIN_DEPTH
            ? effectiveZ + (MAX_DEPTH - MIN_DEPTH)
            : effectiveZ > MAX_DEPTH
            ? effectiveZ - (MAX_DEPTH - MIN_DEPTH)
            : effectiveZ;

        const scale = FOV / wrappedZ;
        const depthNorm = Math.max(0, Math.min(1, 1 - (wrappedZ - MIN_DEPTH) / (MAX_DEPTH - MIN_DEPTH)));
        const parallaxWeight = 0.25 + depthNorm * 0.75;
        const ambientFloatX = animateDrift ? Math.sin(timeSec * 0.35 + p.phase) * 3.0 * depthNorm : 0;

        const screenX = cx + p.x * spreadX * scale + camera.tiltX * parallaxWeight + ambientFloatX;
        const screenY =
          cy +
          p.y * spreadY * scale +
          (camera.tiltY - camera.scrollYOffset) * parallaxWeight;

        if (screenX < -6 || screenX > width + 6 || screenY < -6 || screenY > height + 6) {
          continue;
        }

        // Subtle, low-contrast depth-mapped opacity: far 0.08 -> mid 0.22 -> near 0.38 (max <= 0.42)
        const baseDepthAlpha =
          depthNorm < 0.5
            ? 0.08 + (depthNorm / 0.5) * 0.14
            : 0.22 + ((depthNorm - 0.5) / 0.5) * 0.16;
        const nearFade = Math.min(1, (wrappedZ - MIN_DEPTH) / 70);
        const twinkle = animateDrift
          ? 0.86 + 0.14 * Math.sin(timeSec * p.twinkleSpeed + p.phase)
          : 0.94;

        const alpha = Math.min(0.42, baseDepthAlpha * nearFade * twinkle);
        if (alpha <= 0.01) continue;

        // Crisp ultra-minute speck radius strictly clamped between 0.5px and 1.3px
        const radius = Math.min(1.3, Math.max(0.5, p.baseSize * (0.68 + depthNorm * 0.54)));

        ctx.globalAlpha = alpha;
        ctx.fillStyle = PALETTE_COLORS[p.colorIdx];
        ctx.beginPath();
        ctx.arc(screenX, screenY, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    };

    resizeCanvas();

    const mm = gsap.matchMedia();

    // Animated mode
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Gentle GSAP aurora ribbon drift (GPU-composited only)
      const auroraCtx = gsap.context(() => {
        if (auroraOneRef.current) {
          gsap.to(auroraOneRef.current, {
            xPercent: 8,
            yPercent: -6,
            rotate: 6,
            scale: 1.07,
            duration: 22,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          });
        }
        if (auroraTwoRef.current) {
          gsap.to(auroraTwoRef.current, {
            xPercent: -9,
            yPercent: 7,
            rotate: -7,
            scale: 1.09,
            duration: 26,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          });
        }
        if (auroraThreeRef.current) {
          gsap.to(auroraThreeRef.current, {
            xPercent: 5,
            yPercent: 6,
            scale: 1.05,
            duration: 30,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          });
        }
      }, containerRef);

      // Gentle damped mouse & scroll parallax (max 12-18px shift)
      const quickTiltX = gsap.quickTo(camera, 'tiltX', { duration: 1.25, ease: 'power3.out' });
      const quickTiltY = gsap.quickTo(camera, 'tiltY', { duration: 1.25, ease: 'power3.out' });
      const quickScrollY = gsap.quickTo(camera, 'scrollYOffset', { duration: 1.0, ease: 'power3.out' });
      const quickScrollZ = gsap.quickTo(camera, 'scrollZ', { duration: 1.0, ease: 'power3.out' });

      const isFine =
        window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
        !window.matchMedia('(pointer: coarse)').matches;

      const onMouseMove = (e: MouseEvent) => {
        const nx = e.clientX / Math.max(width, 1) - 0.5;
        const ny = e.clientY / Math.max(height, 1) - 0.5;
        quickTiltX(-nx * 28); // Max +-14px shift
        quickTiltY(-ny * 24); // Max +-12px shift
      };

      const onScroll = () => {
        const docH = Math.max(1, document.documentElement.scrollHeight - height);
        const progress = window.scrollY / docH;
        quickScrollY(progress * 16); // Max 16px shift
        quickScrollZ(progress * 70);
      };

      let rafId = 0;
      let lastTime = performance.now();
      let isRunning = !document.hidden;

      const loop = (now: number) => {
        if (!isRunning) return;
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;
        drawFrame(now / 1000, dt, true);
        rafId = window.requestAnimationFrame(loop);
      };

      const onVisibilityChange = () => {
        if (document.hidden) {
          isRunning = false;
          window.cancelAnimationFrame(rafId);
        } else {
          isRunning = true;
          lastTime = performance.now();
          rafId = window.requestAnimationFrame(loop);
        }
      };

      window.addEventListener('resize', resizeCanvas);
      if (isFine) {
        window.addEventListener('mousemove', onMouseMove, { passive: true });
      }
      window.addEventListener('scroll', onScroll, { passive: true });
      document.addEventListener('visibilitychange', onVisibilityChange);

      onScroll();
      if (isRunning) {
        rafId = window.requestAnimationFrame(loop);
      }

      return () => {
        isRunning = false;
        window.cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resizeCanvas);
        if (isFine) {
          window.removeEventListener('mousemove', onMouseMove);
        }
        window.removeEventListener('scroll', onScroll);
        document.removeEventListener('visibilitychange', onVisibilityChange);
        auroraCtx.revert();
      };
    });

    // Reduced-motion mode: static micro-dust field + static aurora
    mm.add('(prefers-reduced-motion: reduce)', () => {
      const renderStatic = () => {
        resizeCanvas();
        drawFrame(0, 0, false);
      };
      renderStatic();
      window.addEventListener('resize', renderStatic);
      return () => window.removeEventListener('resize', renderStatic);
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
    >
      {/* Aurora Ribbon 1: Diagonal Diode Blue Sweep */}
      <div
        ref={auroraOneRef}
        className="absolute -top-[22%] -left-[12%] w-[78vw] h-[54vh] rounded-full opacity-[0.17] blur-[130px] will-change-transform"
        style={{
          background:
            'radial-gradient(ellipse at 40% 50%, rgba(37, 99, 235, 0.85) 0%, rgba(59, 130, 246, 0.42) 45%, transparent 75%)',
          transform: 'rotate(-16deg)',
        }}
      />

      {/* Aurora Ribbon 2: Aqua Splash Luminous Sweep */}
      <div
        ref={auroraTwoRef}
        className="absolute top-[24%] -right-[14%] w-[72vw] h-[52vh] rounded-full opacity-[0.14] blur-[130px] will-change-transform"
        style={{
          background:
            'radial-gradient(ellipse at 55% 50%, rgba(36, 210, 230, 0.78) 0%, rgba(25, 181, 200, 0.38) 48%, transparent 76%)',
          transform: 'rotate(-14deg)',
        }}
      />

      {/* Aurora Ribbon 3: Deep Lower Diode Wash */}
      <div
        ref={auroraThreeRef}
        className="absolute -bottom-[24%] left-[12%] w-[76vw] h-[48vh] rounded-full opacity-[0.15] blur-[130px] will-change-transform"
        style={{
          background:
            'radial-gradient(ellipse at 50% 55%, rgba(37, 99, 235, 0.72) 0%, rgba(25, 181, 200, 0.35) 42%, rgba(251, 146, 60, 0.04) 64%, transparent 78%)',
        }}
      />

      {/* 3D Projected Micro-Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Faint Micro-Grain & Fine Dot-Matrix Texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(226, 241, 248, 0.75) 0.7px, transparent 0.7px)',
          backgroundSize: '22px 22px',
        }}
      />
    </div>
  );
}
