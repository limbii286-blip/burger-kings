import { useEffect, useRef, useState } from 'react';
import { unlockAudio } from '../game/audio';
import type { GameState } from '../game/types';
import { ParticleSystem } from '../renderer/particles';
import { drawScene, hitTestScene, type HitResult } from '../renderer/scenes';
import type { Sel } from './shared';

export interface CanvasHit extends HitResult {
  stageLeftPct: number;
  stageTopPct: number;
}

interface GameCanvasProps {
  stateRef: React.MutableRefObject<GameState>;
  sel: Sel;
  onSelect: (hit: CanvasHit | null) => void;
  burstRef: React.MutableRefObject<((x: number, y: number) => void) | null>;
}

export function GameCanvas({ stateRef, sel, onSelect, burstRef }: GameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const selRef = useRef<Sel>(sel);
  const hoverRef = useRef<Sel>(null);
  const particlesRef = useRef(new ParticleSystem());
  const timeRef = useRef(0);
  const downPosRef = useRef<{ x: number; y: number } | null>(null);
  const viewRef = useRef({ cssW: 1000, cssH: 570, scale: 1, offsetX: 0, offsetY: 0 });
  const [pointer, setPointer] = useState(false);

  selRef.current = sel;

  useEffect(() => {
    burstRef.current = (x: number, y: number) => {
      particlesRef.current.spawn('star', x, y, 10);
    };
    return () => {
      burstRef.current = null;
    };
  }, [burstRef]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const cssW = Math.max(1, rect.width);
      const cssH = Math.max(1, rect.height);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      const scale = Math.min(cssW / 1000, cssH / 570);
      const offsetX = (cssW - 1000 * scale) / 2;
      const offsetY = (cssH - 570 * scale) / 2;
      viewRef.current = { cssW, cssH, scale, offsetX, offsetY };
    };
    resize();

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    ro?.observe(canvas);
    window.addEventListener('resize', resize);
    window.addEventListener('orientationchange', resize);

    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (stateRef.current.speed > 0 || stateRef.current.screen !== 'playing') {
        timeRef.current += dt * (stateRef.current.speed === 3 ? 1.8 : stateRef.current.speed === 2 ? 1.4 : 1);
      }
      particlesRef.current.update(dt);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const { scale, offsetX, offsetY } = viewRef.current;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.save();
      ctx.translate(offsetX, offsetY);
      ctx.scale(scale, scale);
      drawScene(ctx, stateRef.current, timeRef.current, selRef.current, hoverRef.current, particlesRef.current);
      ctx.restore();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('orientationchange', resize);
    };
  }, [stateRef]);

  const toLogical = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const { scale, offsetX, offsetY } = viewRef.current;
    return {
      x: (e.clientX - rect.left - offsetX) / scale,
      y: (e.clientY - rect.top - offsetY) / scale,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    unlockAudio();
    downPosRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.pointerType === 'touch') return;
    const { x, y } = toLogical(e);
    const hit = hitTestScene(stateRef.current, x, y, timeRef.current);
    hoverRef.current = hit ? hit.sel : null;
    setPointer(Boolean(hit));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const down = downPosRef.current;
    downPosRef.current = null;
    if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) >= 14) return;
    const { x, y } = toLogical(e);
    const hit = hitTestScene(stateRef.current, x, y, timeRef.current);
    if (!hit) {
      onSelect(null);
      return;
    }
    const canvas = e.currentTarget;
    const rect = canvas.getBoundingClientRect();
    const stageRect = canvas.parentElement?.getBoundingClientRect() || rect;
    const { scale, offsetX, offsetY } = viewRef.current;
    const pxX = rect.left - stageRect.left + offsetX + hit.anchorX * scale;
    const pxY = rect.top - stageRect.top + offsetY + hit.anchorY * scale;
    onSelect({
      ...hit,
      stageLeftPct: (pxX / Math.max(1, stageRect.width)) * 100,
      stageTopPct: (pxY / Math.max(1, stageRect.height)) * 100,
    });
  };

  const clearPointer = () => {
    downPosRef.current = null;
    hoverRef.current = null;
    setPointer(false);
  };

  return (
    <canvas
      ref={canvasRef}
      className="scene"
      style={{ cursor: pointer ? 'pointer' : 'default' }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={clearPointer}
      onPointerCancel={clearPointer}
    />
  );
}
