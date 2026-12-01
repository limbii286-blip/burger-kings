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
  if (!c) return '#85B84E';
  draw(c);
  return ctx.createPattern(off, 'repeat') ?? '#85B84E';
}

function isoTile(
  ctx: CanvasRenderingContext2D,
  c1: string,
  c2: string
): CanvasPattern | string {
  return makePattern(ctx, 52, 26, c => {
    c.fillStyle = c1;
    c.fillRect(0, 0, 52, 26);
    c.fillStyle = c2;
    c.beginPath();
    c.moveTo(26, 0);
    c.lineTo(52, 13);
    c.lineTo(26, 26);
    c.lineTo(0, 13);
    c.closePath();
    c.fill();
  });
}

export function getTextures(ctx: CanvasRenderingContext2D): TexturePack {
  if (cached) return cached;
  cached = {
    meadow: makePattern(ctx, 96, 96, c => {
      c.fillStyle = '#85B84E';
      c.fillRect(0, 0, 96, 96);
      c.fillStyle = 'rgba(255,255,255,0.06)';
      for (let i = 0; i < 18; i++) {
        c.fillRect((i * 29) % 90, (i * 47) % 90, 4, 2);
      }
      c.fillStyle = 'rgba(50,90,20,0.08)';
      for (let i = 0; i < 14; i++) {
        c.fillRect((i * 37 + 11) % 90, (i * 53 + 7) % 90, 5, 2);
      }
    }),
    barn: makePattern(ctx, 80, 80, c => {
      c.fillStyle = '#B5AA92';
      c.fillRect(0, 0, 80, 80);
      c.fillStyle = 'rgba(80,68,52,0.07)';
      for (let i = 0; i < 20; i++) {
        c.beginPath();
        c.arc((i * 23) % 78, (i * 41) % 78, 1.8, 0, Math.PI * 2);
        c.fill();
      }
    }),
    diner: isoTile(ctx, '#E8D5A8', '#DFC896'),
    board: isoTile(ctx, '#C9A6A1', '#BD9792'),
    mkt: isoTile(ctx, '#9AA9B8', '#8F9EAE'),
    pr: isoTile(ctx, '#C3CDC4', '#B6C2B7'),
  };
  return cached;
}
