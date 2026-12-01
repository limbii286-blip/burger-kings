export interface TexturePack {
  meadow: CanvasPattern | string;
  barn: CanvasPattern | string;
  diner: CanvasPattern | string;
  board: CanvasPattern | string;
  mkt: CanvasPattern | string;
  pr: CanvasPattern | string;
}

let cached: TexturePack | null = null;

function makePattern(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  draw: (c: CanvasRenderingContext2D) => void
): CanvasPattern | string {
  const off = document.createElement('canvas');
  off.width = w;
  off.height = h;
  const c = off.getContext('2d');
  if (!c) return '#82B64A';
  draw(c);
  return ctx.createPattern(off, 'repeat') ?? '#82B64A';
}

function isoTile(
  ctx: CanvasRenderingContext2D,
  c1: string,
  c2: string,
  grout = 'rgba(255,255,255,0.16)',
  sheen = 'rgba(255,255,255,0.08)'
): CanvasPattern | string {
  return makePattern(ctx, 64, 32, c => {
    c.fillStyle = c1;
    c.fillRect(0, 0, 64, 32);
    c.fillStyle = c2;
    c.beginPath();
    c.moveTo(32, 0);
    c.lineTo(64, 16);
    c.lineTo(32, 32);
    c.lineTo(0, 16);
    c.closePath();
    c.fill();

    // Top-left bevel highlight
    c.strokeStyle = sheen;
    c.lineWidth = 1.2;
    c.beginPath();
    c.moveTo(0, 16);
    c.lineTo(32, 0);
    c.lineTo(64, 16);
    c.stroke();

    // Subtle grout seam
    c.strokeStyle = grout;
    c.lineWidth = 0.8;
    c.beginPath();
    c.moveTo(32, 0);
    c.lineTo(64, 16);
    c.lineTo(32, 32);
    c.lineTo(0, 16);
    c.closePath();
    c.stroke();
  });
}

export function getTextures(ctx: CanvasRenderingContext2D): TexturePack {
  if (cached) return cached;
  cached = {
    meadow: makePattern(ctx, 128, 128, c => {
      c.fillStyle = '#82B64A';
      c.fillRect(0, 0, 128, 128);

      // Soft turf patches
      c.fillStyle = 'rgba(155, 206, 86, 0.22)';
      for (const [px, py, rx, ry] of [
        [26, 30, 18, 10], [88, 24, 22, 12], [58, 78, 24, 13], [108, 96, 16, 9],
      ]) {
        c.beginPath();
        c.ellipse(px, py, rx, ry, 0.2, 0, Math.PI * 2);
        c.fill();
      }
      c.fillStyle = 'rgba(72, 120, 32, 0.12)';
      for (const [px, py, rx, ry] of [
        [18, 94, 16, 9], [96, 62, 18, 10], [42, 48, 12, 7],
      ]) {
        c.beginPath();
        c.ellipse(px, py, rx, ry, -0.15, 0, Math.PI * 2);
        c.fill();
      }

      // Curved grass blades
      c.strokeStyle = 'rgba(54, 96, 22, 0.24)';
      c.lineWidth = 1.3;
      c.lineCap = 'round';
      for (let i = 0; i < 22; i++) {
        const gx = (i * 41 + 9) % 120;
        const gy = (i * 67 + 13) % 120;
        c.beginPath();
        c.moveTo(gx, gy);
        c.quadraticCurveTo(gx - 2, gy - 5, gx - 4, gy - 7);
        c.moveTo(gx + 3, gy);
        c.quadraticCurveTo(gx + 5, gy - 4, gx + 7, gy - 6);
        c.stroke();
      }

      // Tiny wildflower specks
      for (let i = 0; i < 10; i++) {
        const fx = (i * 53 + 17) % 122;
        const fy = (i * 79 + 21) % 122;
        c.fillStyle = i % 2 === 0 ? 'rgba(255, 248, 210, 0.65)' : 'rgba(255, 220, 102, 0.65)';
        c.beginPath();
        c.arc(fx, fy, 1.3, 0, Math.PI * 2);
        c.fill();
      }
    }),
    barn: makePattern(ctx, 128, 128, c => {
      c.fillStyle = '#B6AC96';
      c.fillRect(0, 0, 128, 128);

      // Subtle slab grid joints
      c.strokeStyle = 'rgba(84, 72, 56, 0.14)';
      c.lineWidth = 1.2;
      c.beginPath();
      c.moveTo(0, 64);
      c.lineTo(128, 64);
      c.moveTo(64, 0);
      c.lineTo(64, 128);
      c.stroke();

      // Warm highlights & stone aggregate grit
      c.strokeStyle = 'rgba(255, 248, 232, 0.16)';
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(0, 65.5);
      c.lineTo(128, 65.5);
      c.moveTo(65.5, 0);
      c.lineTo(65.5, 128);
      c.stroke();

      for (let i = 0; i < 36; i++) {
        c.fillStyle = i % 3 === 0 ? 'rgba(255,250,238,0.12)' : 'rgba(72,60,46,0.1)';
        c.beginPath();
        c.arc((i * 31 + 7) % 124, (i * 59 + 11) % 124, 1.4 + (i % 2) * 0.5, 0, Math.PI * 2);
        c.fill();
      }
    }),
    diner: isoTile(ctx, '#ECDAAF', '#E1CB98', 'rgba(138, 112, 72, 0.18)', 'rgba(255, 255, 255, 0.25)'),
    board: isoTile(ctx, '#CEABA6', '#C19A94', 'rgba(105, 68, 64, 0.16)', 'rgba(255, 240, 236, 0.18)'),
    mkt: isoTile(ctx, '#9FB0C0', '#91A3B4', 'rgba(54, 72, 92, 0.18)', 'rgba(235, 245, 255, 0.18)'),
    pr: isoTile(ctx, '#C6D2C7', '#B8C6BA', 'rgba(66, 88, 68, 0.16)', 'rgba(245, 255, 246, 0.18)'),
  };
  return cached;
}
