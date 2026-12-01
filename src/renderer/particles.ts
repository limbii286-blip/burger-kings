export type ParticleKind = 'steam' | 'spark' | 'chaff' | 'star' | 'bubble';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
  kind: ParticleKind;
  color: string;
}

export class ParticleSystem {
  private list: Particle[] = [];

  spawn(kind: ParticleKind, x: number, y: number, count = 1) {
    if (this.list.length > 220) return;
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      if (kind === 'steam') {
        this.list.push({
          x: x + (Math.random() - 0.5) * 10,
          y,
          vx: 3 + Math.random() * 6,
          vy: -18 - Math.random() * 14,
          r: 3 + Math.random() * 3,
          life: 0,
          maxLife: 1.1 + Math.random() * 0.5,
          kind,
          color: '#FFF8EC',
        });
      } else if (kind === 'spark') {
        this.list.push({
          x,
          y,
          vx: Math.cos(a) * (15 + Math.random() * 20),
          vy: -20 - Math.random() * 25,
          r: 1.8 + Math.random() * 1.4,
          life: 0,
          maxLife: 0.45 + Math.random() * 0.25,
          kind,
          color: Math.random() > 0.4 ? '#FFD166' : '#FF7F3F',
        });
      } else if (kind === 'chaff') {
        this.list.push({
          x: x + (Math.random() - 0.5) * 14,
          y: y + (Math.random() - 0.5) * 6,
          vx: -18 - Math.random() * 20,
          vy: -14 - Math.random() * 18,
          r: 2.4,
          life: 0,
          maxLife: 0.6 + Math.random() * 0.3,
          kind,
          color: '#E6D445',
        });
      } else if (kind === 'star') {
        this.list.push({
          x,
          y,
          vx: Math.cos(a) * (26 + Math.random() * 24),
          vy: Math.sin(a) * (18 + Math.random() * 20) - 20,
          r: 3.5,
          life: 0,
          maxLife: 0.85,
          kind,
          color: '#FFD166',
        });
      } else {
        this.list.push({
          x: x + (Math.random() - 0.5) * 16,
          y,
          vx: (Math.random() - 0.5) * 5,
          vy: -16 - Math.random() * 10,
          r: 2 + Math.random() * 2,
          life: 0,
          maxLife: 1.4,
          kind,
          color: '#FFFFFF',
        });
      }
    }
  }

  update(dt: number) {
    for (let i = this.list.length - 1; i >= 0; i--) {
      const p = this.list[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.list.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.kind === 'spark' || p.kind === 'chaff') p.vy += 65 * dt;
      if (p.kind === 'steam') p.r += 4.5 * dt;
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    for (const p of this.list) {
      const t = 1 - p.life / p.maxLife;
      ctx.save();
      ctx.globalAlpha = Math.max(0, t * (p.kind === 'steam' ? 0.65 : 0.9));
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
}
