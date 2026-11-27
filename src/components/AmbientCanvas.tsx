import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  rotation: number;
  vRot: number;
  kind: 'spark' | 'heart' | 'petal' | 'confetti';
  color: string;
  gravity: number;
}

export interface BurstEvent {
  id: number;
  xRatio: number;
  yRatio: number;
  intensity?: 'normal' | 'finale';
}

interface AmbientCanvasProps {
  burstEvent: BurstEvent | null;
  celebrationActive: boolean;
  dimmed?: boolean;
}

const WARM_COLORS = ['#E8A856', '#D9776C', '#F2C078', '#E5988B', '#FFF0D6', '#F4A261'];

function drawHeart(ctx: CanvasRenderingContext2D, size: number) {
  ctx.beginPath();
  const s = size * 0.65;
  ctx.moveTo(0, s * 0.35);
  ctx.bezierCurveTo(-s, -s * 0.35, -s * 0.55, -s * 1.1, 0, -s * 0.45);
  ctx.bezierCurveTo(s * 0.55, -s * 1.1, s, -s * 0.35, 0, s * 0.35);
  ctx.closePath();
  ctx.fill();
}

function drawPetal(ctx: CanvasRenderingContext2D, size: number) {
  ctx.beginPath();
  ctx.ellipse(0, 0, size * 0.42, size * 0.85, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function AmbientCanvas({
  burstEvent,
  celebrationActive,
  dimmed = false,
}: AmbientCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);
  const celebrationTimerRef = useRef<number | null>(null);
  const runningRef = useRef(false);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ensureLoop = () => {
    if (runningRef.current || reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    runningRef.current = true;

    const tick = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.992;
        p.rotation += p.vRot;
        p.alpha -= p.decay;

        if (p.alpha <= 0.01 || p.y > height + 40) {
          list.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.kind === 'heart') {
          drawHeart(ctx, p.size);
        } else if (p.kind === 'petal') {
          drawPetal(ctx, p.size);
        } else if (p.kind === 'confetti') {
          ctx.fillRect(-p.size * 0.45, -p.size * 0.25, p.size * 0.9, p.size * 0.5);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (list.length > 0) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
        runningRef.current = false;
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  };

  const spawnTapBurst = (xRatio: number, yRatio: number, intensity: 'normal' | 'finale') => {
    if (reducedMotion || typeof window === 'undefined') return;
    const ox = window.innerWidth * xRatio;
    const oy = window.innerHeight * yRatio;
    const count = intensity === 'finale' ? 42 : 20;

    for (let i = 0; i < count; i++) {
      const angle = -Math.PI * 0.92 + Math.random() * Math.PI * 0.84;
      const speed = (intensity === 'finale' ? 3.2 : 2.1) + Math.random() * 3.6;
      const roll = Math.random();
      const kind: Particle['kind'] =
        roll < 0.34 ? 'heart' : roll < 0.68 ? 'petal' : 'spark';

      particlesRef.current.push({
        x: ox + (Math.random() - 0.5) * 32,
        y: oy + (Math.random() - 0.5) * 18,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (intensity === 'finale' ? 1.8 : 1.1),
        size: kind === 'spark' ? 4 + Math.random() * 4 : 7 + Math.random() * 6,
        alpha: 0.95,
        decay: 0.011 + Math.random() * 0.008,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.08,
        kind,
        color: WARM_COLORS[Math.floor(Math.random() * WARM_COLORS.length)],
        gravity: kind === 'heart' ? -0.012 : 0.045,
      });
    }

    ensureLoop();
  };

  const spawnFireworkAndConfetti = () => {
    if (reducedMotion || typeof window === 'undefined') return;
    const width = window.innerWidth;
    const height = window.innerHeight;

    // Golden firework burst in upper third
    const fx = width * (0.2 + Math.random() * 0.6);
    const fy = height * (0.16 + Math.random() * 0.24);
    for (let i = 0; i < 24; i++) {
      const angle = (Math.PI * 2 * i) / 24 + (Math.random() - 0.5) * 0.15;
      const speed = 1.6 + Math.random() * 3.1;
      particlesRef.current.push({
        x: fx,
        y: fy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 4 + Math.random() * 4,
        alpha: 0.92,
        decay: 0.013 + Math.random() * 0.007,
        rotation: 0,
        vRot: 0,
        kind: i % 4 === 0 ? 'heart' : 'spark',
        color: i % 2 === 0 ? '#E8A856' : '#F6D59D',
        gravity: 0.032,
      });
    }

    // Gentle warm confetti petals drifting from top
    for (let i = 0; i < 12; i++) {
      particlesRef.current.push({
        x: Math.random() * width,
        y: -12,
        vx: (Math.random() - 0.5) * 1.2,
        vy: 1.1 + Math.random() * 1.4,
        size: 7 + Math.random() * 5,
        alpha: 0.82,
        decay: 0.0038 + Math.random() * 0.002,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.07,
        kind: i % 2 === 0 ? 'petal' : 'confetti',
        color: WARM_COLORS[Math.floor(Math.random() * WARM_COLORS.length)],
        gravity: 0.012,
      });
    }

    ensureLoop();
  };

  useEffect(() => {
    if (burstEvent) {
      spawnTapBurst(burstEvent.xRatio, burstEvent.yRatio, burstEvent.intensity ?? 'normal');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [burstEvent?.id]);

  useEffect(() => {
    if (celebrationActive && !reducedMotion) {
      spawnFireworkAndConfetti();
      celebrationTimerRef.current = window.setInterval(() => {
        if (particlesRef.current.length < 140) {
          spawnFireworkAndConfetti();
        }
      }, 2400);
    }

    return () => {
      if (celebrationTimerRef.current !== null) {
        window.clearInterval(celebrationTimerRef.current);
        celebrationTimerRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [celebrationActive, reducedMotion]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
      if (celebrationTimerRef.current !== null) {
        window.clearInterval(celebrationTimerRef.current);
      }
    };
  }, []);

  return (
    <>
      {/* Pure CSS warm candlelight bokeh orbs — zero JS overhead */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 overflow-hidden transition-opacity duration-1000 ${
          dimmed ? 'opacity-65' : 'opacity-100'
        }`}
      >
        <div
          className="animate-orb absolute -top-24 -left-16 h-80 w-80 rounded-full blur-3xl"
          style={{
            background: dimmed
              ? 'radial-gradient(circle, rgba(232,168,86,0.28) 0%, rgba(232,168,86,0) 70%)'
              : 'radial-gradient(circle, rgba(232,168,86,0.26) 0%, rgba(253,226,210,0) 72%)',
          }}
        />
        <div
          className="animate-orb absolute top-1/4 -right-20 h-96 w-96 rounded-full blur-3xl"
          style={{
            animationDelay: '-2.2s',
            background: dimmed
              ? 'radial-gradient(circle, rgba(217,119,108,0.22) 0%, rgba(217,119,108,0) 70%)'
              : 'radial-gradient(circle, rgba(217,119,108,0.18) 0%, rgba(253,226,210,0) 72%)',
          }}
        />
        <div
          className="animate-orb absolute bottom-8 left-1/4 h-72 w-72 rounded-full blur-3xl"
          style={{
            animationDelay: '-4.4s',
            background: dimmed
              ? 'radial-gradient(circle, rgba(246,213,157,0.22) 0%, rgba(246,213,157,0) 70%)'
              : 'radial-gradient(circle, rgba(246,213,157,0.3) 0%, rgba(255,248,240,0) 72%)',
          }}
        />
        {/* Delicate small candlelight bokeh specks */}
        <span
          className="animate-orb absolute top-[18%] left-[14%] h-3 w-3 rounded-full bg-[#E8A856]/40 blur-[2px]"
          style={{ animationDelay: '-1.1s' }}
        />
        <span
          className="animate-orb absolute top-[28%] right-[18%] h-2.5 w-2.5 rounded-full bg-[#D9776C]/35 blur-[1.5px]"
          style={{ animationDelay: '-3.3s' }}
        />
        <span
          className="animate-orb absolute bottom-[22%] right-[24%] h-3.5 w-3.5 rounded-full bg-[#E8A856]/35 blur-[2px]"
          style={{ animationDelay: '-5.0s' }}
        />
        <span
          className="animate-orb absolute bottom-[34%] left-[10%] h-2 w-2 rounded-full bg-[#D9776C]/30 blur-[1px]"
          style={{ animationDelay: '-2.7s' }}
        />
      </div>

      {/* On-demand particle / firework canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        data-testid="ambient-canvas"
        className="pointer-events-none fixed inset-0 z-30 h-full w-full"
      />
    </>
  );
}
