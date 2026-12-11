import { useEffect, useRef } from "react";

export type StarFieldMode = "drift" | "warp" | "recede";

interface Star {
  x: number;
  y: number;
  z: number;
  size: number;
  phase: number;
  rate: number;
  color: string;
}

interface Mote {
  x: number;
  y: number;
  radius: number;
  rise: number;
  sway: number;
  phase: number;
}

const COLORS = ["#F5F0FF", "#C5A7FF", "#E8C9E8", "#F5F0FF"] as const;
const MODE_SPEED: Record<StarFieldMode, number> = { drift: 0.012, warp: 2.6, recede: -0.3 };
const MODE_ALPHA: Record<StarFieldMode, number> = { drift: 1, warp: 1, recede: 0.2 };
const NEAR_PLANE = 0.06;
const FAR_PLANE = 1.3;

const randomBetween = (min: number, max: number): number => min + Math.random() * (max - min);

function createStar(depth?: number): Star {
  return {
    x: randomBetween(-1, 1),
    y: randomBetween(-1, 1),
    z: depth ?? randomBetween(0.2, FAR_PLANE),
    size: randomBetween(0.5, 1.7),
    phase: Math.random() * Math.PI * 2,
    rate: randomBetween(0.6, 2.2),
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
  };
}

function starCountFor(width: number): number {
  if (width < 640) return 80;
  if (width < 1100) return 130;
  return 190;
}

interface StarFieldProps {
  mode: StarFieldMode;
}

export function StarField({ mode }: StarFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const modeRef = useRef<StarFieldMode>(mode);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let motes: Mote[] = [];
    let speed: number = MODE_SPEED.drift;
    let alpha = 1;
    let frameId = 0;
    let previousTime = performance.now();
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      stars = Array.from({ length: starCountFor(width) }, () => createStar());
      motes = Array.from({ length: width < 640 ? 14 : 26 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: randomBetween(0.8, 2.2),
        rise: randomBetween(4, 12),
        sway: randomBetween(6, 18),
        phase: Math.random() * Math.PI * 2,
      }));
      if (reducedMotion) render(0, 0);
    };

    const render = (time: number, delta: number) => {
      context.clearRect(0, 0, width, height);
      const focal = Math.max(width, height) * 0.55;
      const centerX = width / 2 + pointer.x * 16;
      const centerY = height / 2 + pointer.y * 12;
      const streaking = speed > 0.4;

      for (const star of stars) {
        star.z -= speed * delta;
        const screenX = centerX + (star.x / star.z) * focal;
        const screenY = centerY + (star.y / star.z) * focal;
        const outside =
          screenX < -40 || screenX > width + 40 || screenY < -40 || screenY > height + 40;

        if (star.z < NEAR_PLANE || star.z > FAR_PLANE + 0.4 || outside) {
          Object.assign(star, createStar(speed >= 0 ? randomBetween(0.9, FAR_PLANE) : randomBetween(0.2, 0.5)));
          continue;
        }

        const twinkle = reducedMotion ? 0.85 : 0.62 + 0.38 * Math.sin(time * 0.001 * star.rate + star.phase);
        const depthFade = Math.min(1, (FAR_PLANE - star.z) * 1.4 + 0.35);
        context.globalAlpha = alpha * twinkle * depthFade;
        const size = star.size * Math.min(2.2, 0.75 / Math.sqrt(star.z));

        if (streaking) {
          const trailZ = star.z + speed * 0.05;
          context.strokeStyle = star.color;
          context.lineWidth = size;
          context.beginPath();
          context.moveTo(centerX + (star.x / trailZ) * focal, centerY + (star.y / trailZ) * focal);
          context.lineTo(screenX, screenY);
          context.stroke();
        } else {
          context.fillStyle = star.color;
          if (size < 1.5) {
            context.fillRect(screenX, screenY, size, size);
          } else {
            context.beginPath();
            context.arc(screenX, screenY, size * 0.8, 0, Math.PI * 2);
            context.fill();
          }
        }
      }

      context.fillStyle = "#C5A7FF";
      for (const mote of motes) {
        mote.y -= mote.rise * delta;
        if (mote.y < -10) {
          mote.y = height + 10;
          mote.x = Math.random() * width;
        }
        const x = mote.x + Math.sin(time * 0.0004 + mote.phase) * mote.sway;
        context.globalAlpha = alpha * (0.18 + 0.2 * Math.sin(time * 0.0009 + mote.phase));
        context.beginPath();
        context.arc(x, mote.y, mote.radius, 0, Math.PI * 2);
        context.fill();
      }
      context.globalAlpha = 1;
    };

    const tick = (time: number) => {
      const delta = Math.min((time - previousTime) / 1000, 0.05);
      previousTime = time;
      const currentMode = modeRef.current;
      const blend = Math.min(1, delta * 2.2);
      speed += (MODE_SPEED[currentMode] - speed) * blend;
      alpha += (MODE_ALPHA[currentMode] - alpha) * blend;
      pointer.x += (pointer.targetX - pointer.x) * blend;
      pointer.y += (pointer.targetY - pointer.y) * blend;
      render(time, delta);
      frameId = requestAnimationFrame(tick);
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointer.targetX = (event.clientX / width - 0.5) * -2;
      pointer.targetY = (event.clientY / height - 0.5) * -2;
    };

    resize();
    window.addEventListener("resize", resize);
    if (!reducedMotion) {
      frameId = requestAnimationFrame(tick);
      if (finePointer) window.addEventListener("pointermove", handlePointerMove, { passive: true });
    }

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
