import type { Sel } from '../components/shared';
import type { FarmTile, GameState } from '../game/types';
import { drawBurgerMini, drawCow, drawPattyMini, drawPerson, drawTractor } from './actors';
import { ParticleSystem } from './particles';
import { getTextures } from './textures';

export interface HitResult {
  sel: Sel;
  anchorX: number;
  anchorY: number;
}

function poly(ctx: CanvasRenderingContext2D, pts: [number, number][], fill?: string | CanvasPattern | CanvasGradient, stroke?: string, lw = 2) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
}

function polyGrad(
  ctx: CanvasRenderingContext2D,
  pts: [number, number][],
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  c0: string,
  c1: string,
  stroke?: string,
  lw = 1.5
) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, c0);
  g.addColorStop(1, c1);
  poly(ctx, pts, g, stroke, lw);
}

function drawAOStrip(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  dx: number,
  dy: number,
  alpha = 0.18
) {
  const g = ctx.createLinearGradient(x0, y0, x0 + dx, y0 + dy);
  g.addColorStop(0, `rgba(28, 18, 12, ${alpha})`);
  g.addColorStop(1, 'rgba(28, 18, 12, 0)');
  poly(ctx, [[x0, y0], [x1, y1], [x1 + dx, y1 + dy], [x0 + dx, y0 + dy]], g);
}

function drawAccordionPipe(ctx: CanvasRenderingContext2D, x0: number, y0: number, cx: number, cy: number, x1: number, y1: number, r: number, steps = 11) {
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const mt = 1 - t;
    const px = mt * mt * x0 + 2 * mt * t * cx + t * t * x1;
    const py = mt * mt * y0 + 2 * mt * t * cy + t * t * y1;
    ctx.fillStyle = i % 2 === 0 ? '#C45A16' : '#8C3B0C';
    ctx.beginPath();
    ctx.ellipse(px, py, r, r * 0.72, 0.3, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawPottedPlant(ctx: CanvasRenderingContext2D, x: number, y: number, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = 'rgba(28,18,12,0.2)';
  ctx.beginPath();
  ctx.ellipse(0, 12, 12, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();
  polyGrad(ctx, [[-8, -2], [8, -2], [6, 11], [-6, 11]], -8, 0, 8, 10, '#D46A3E', '#9E431E', '#6B2A10', 1.2);
  ctx.fillStyle = '#E68356';
  ctx.beginPath();
  ctx.ellipse(0, -2, 8.5, 3, 0, 0, Math.PI * 2);
  ctx.fill();
  for (const [lx, ly, r, c] of [
    [-7, -10, 6.5, '#3E7A2A'],
    [7, -10, 6.5, '#4A8C33'],
    [0, -15, 7.5, '#5CA83E'],
    [-2, -17, 4.5, '#76C254'],
  ] as [number, number, number, string][]) {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(lx, ly, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function inPoly(x: number, y: number, pts: [number, number][]): boolean {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i];
    const [xj, yj] = pts[j];
    const intersect = yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

const sameSel = (a: Sel, b: Sel) => JSON.stringify(a) === JSON.stringify(b);

function drawSelectionPoly(ctx: CanvasRenderingContext2D, pts: [number, number][], isHover = false) {
  ctx.save();
  poly(
    ctx,
    pts,
    isHover ? 'rgba(154, 232, 255, 0.16)' : 'rgba(154, 232, 255, 0.28)',
    '#9AE8FF',
    isHover ? 2.2 : 3.5
  );
  ctx.restore();
}

function drawSelectionRing(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, time: number, isHover = false) {
  ctx.save();
  ctx.strokeStyle = '#20C8FF';
  ctx.lineWidth = isHover ? 2.5 : 4;
  ctx.setLineDash([8, 5]);
  ctx.lineDashOffset = -time * 24;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

// ============================================================================
// 1. AGRICULTURE
// ============================================================================
const W = 160, H = 80;
const tileX = (t: FarmTile) => 485 + (t.col - t.row) * (W / 2);
const tileY = (t: FarmTile) => 68 + (t.col + t.row) * (H / 2);
const tilePts = (x: number, y: number, k = 1): [number, number][] => [
  [x, y - (H / 2) * k],
  [x + (W / 2) * k, y],
  [x, y + (H / 2) * k],
  [x - (W / 2) * k, y],
];

const HERDS: Record<number, [number, number][]> = {
  1: [[0, 2]],
  2: [[-22, -4], [20, 4]],
  3: [[-26, -6], [18, -8], [0, 11]],
  4: [[-28, -6], [16, -9], [-12, 11], [24, 9]],
};

const SOY_SPOTS: [number, number][] = [
  [-36, -4], [-14, -14], [10, -22],
  [-18, 4], [4, -5], [26, -12],
  [2, 12], [24, 4], [42, -3],
  [-30, 10], [18, 16],
];

function drawRainforest(ctx: CanvasRenderingContext2D, x: number, y: number, s = 1, sway = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.rotate(sway);
  // Grounded drop shadow
  ctx.fillStyle = 'rgba(22, 42, 10, 0.2)';
  ctx.beginPath();
  ctx.ellipse(2, 16, 28, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#6E5233';
  ctx.fillRect(-25, -8, 5, 24);
  ctx.fillRect(17, -6, 5, 22);
  ctx.fillStyle = '#5C4226';
  ctx.fillRect(-5, -12, 6, 28);
  ctx.fillStyle = '#876744';
  ctx.fillRect(-5, -12, 2, 28);

  for (const [cx, cy, r, c0, c1] of [
    [-22, -16, 18, '#66943B', '#3E5E22'],
    [18, -14, 17, '#5D8735', '#3A5820'],
    [0, -24, 21, '#79AD45', '#4B752A'],
    [-14, -26, 14, '#88BC52', '#5A8734'],
    [12, -26, 13, '#94C95C', '#639139'],
  ] as [number, number, number, string, string][]) {
    const cg = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.35, 2, cx, cy, r);
    cg.addColorStop(0, c0);
    cg.addColorStop(1, c1);
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawHut(ctx: CanvasRenderingContext2D, x: number, y: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = 'rgba(40, 34, 18, 0.24)';
  ctx.beginPath();
  ctx.ellipse(2, 14, 23, 8.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#6B4C2A';
  ctx.fillRect(-12, 2, 3, 12);
  ctx.fillRect(9, 2, 3, 12);
  poly(ctx, [[-16, 0], [0, -6], [16, 0], [0, 6]], '#8B6339');
  poly(ctx, [[-11, -9], [0, -13], [11, -9], [11, 1], [0, 5], [-11, 1]], '#7D5E3C');
  // Doorway shadow
  ctx.fillStyle = '#382514';
  ctx.fillRect(-3.5, -5, 6, 9);
  const rg = ctx.createLinearGradient(-20, -28, 20, -6);
  rg.addColorStop(0, '#DED297');
  rg.addColorStop(1, '#A6985C');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(0, -28);
  ctx.quadraticCurveTo(-12, -18, -22, -8);
  ctx.quadraticCurveTo(0, -3, 22, -8);
  ctx.quadraticCurveTo(12, -18, 0, -28);
  ctx.fill();
  ctx.strokeStyle = 'rgba(110, 96, 48, 0.4)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, -26);
  ctx.lineTo(-10, -8);
  ctx.moveTo(0, -26);
  ctx.lineTo(0, -6);
  ctx.moveTo(0, -26);
  ctx.lineTo(10, -8);
  ctx.stroke();
  ctx.restore();
}

function drawFurrows(ctx: CanvasRenderingContext2D, x: number, y: number, pts: [number, number][]) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  ctx.clip();
  ctx.strokeStyle = '#584F20';
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  for (let o = -36; o <= 36; o += 12) {
    ctx.beginPath();
    ctx.moveTo(x - 86 + o * 0.6, y + o * 0.6 - 24);
    ctx.quadraticCurveTo(x + o * 0.2, y + o * 0.6, x + 86 + o * 0.6, y + o * 0.6 + 24);
    ctx.stroke();
  }
  ctx.restore();
}

function drawAgriculture(ctx: CanvasRenderingContext2D, s: GameState, time: number, sel: Sel, hover: Sel, ps: ParticleSystem) {
  const tex = getTextures(ctx);
  ctx.fillStyle = tex.meadow;
  ctx.fillRect(-450, -150, 1900, 870);

  // Subtle meadow patches
  ctx.fillStyle = 'rgba(115, 165, 62, 0.35)';
  ctx.beginPath();
  ctx.ellipse(500, 380, 140, 48, 0, 0, Math.PI * 2);
  ctx.ellipse(670, 430, 95, 32, 0, 0, Math.PI * 2);
  ctx.fill();

  // Drifting soft cloud shadows
  const cx1 = ((time * 18) % 1200) - 100;
  ctx.fillStyle = 'rgba(20, 45, 10, 0.06)';
  ctx.beginPath();
  ctx.ellipse(cx1, 210, 130, 46, 0, 0, Math.PI * 2);
  ctx.ellipse((cx1 + 540) % 1200 - 100, 430, 110, 38, 0, 0, Math.PI * 2);
  ctx.fill();

  // Upper-right rainforest canopy
  poly(ctx, [[220, -150], [1450, -150], [1450, 560], [790, 260]], '#5D8436');
  const trees: [number, number][] = [
    [280, 26], [350, 20], [420, 32], [490, 18], [560, 28], [630, 16], [700, 30], [770, 20], [840, 28], [910, 18], [970, 32], [1045, 22], [1120, 30], [1200, 18], [1285, 28], [1365, 22],
    [380, 62], [460, 56], [535, 68], [610, 54], [685, 66], [760, 58], [835, 70], [910, 56], [975, 72], [1055, 64], [1135, 72], [1220, 60], [1305, 70], [1385, 62],
    [510, 102], [590, 96], [670, 108], [750, 100], [825, 114], [900, 102], [965, 116], [1045, 106], [1125, 118], [1210, 106], [1295, 118], [1375, 110],
    [680, 148], [760, 145], [840, 156], [920, 148], [975, 162], [1055, 152], [1140, 164], [1225, 154], [1310, 166],
    [820, 205], [895, 198], [965, 212], [1045, 204], [1130, 214], [1215, 204], [1300, 216],
    [875, 258], [950, 255], [935, 310], [1035, 260], [1120, 268], [1205, 260], [1290, 270],
  ];
  trees.forEach(([tx, ty], i) => drawRainforest(ctx, tx, ty, 0.9 + (i % 3) * 0.12, Math.sin(time * 1.4 + i) * 0.025));

  // Animated shimmering beach surf & ocean
  const surf = Math.sin(time * 2.2) * 5;
  ctx.fillStyle = '#F2E09C';
  ctx.beginPath();
  ctx.moveTo(540, 720);
  ctx.quadraticCurveTo(810, 455, 1450, 165);
  ctx.lineTo(1450, 720);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#FFFDF5';
  ctx.beginPath();
  ctx.moveTo(610 + surf, 720);
  ctx.quadraticCurveTo(860 + surf, 478, 1450, 204 + surf * 0.5);
  ctx.lineTo(1450, 720);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#4B8EC2';
  ctx.beginPath();
  ctx.moveTo(635 + surf * 0.7, 720);
  ctx.quadraticCurveTo(875 + surf * 0.7, 490, 1450, 220 + surf * 0.4);
  ctx.lineTo(1450, 720);
  ctx.closePath();
  ctx.fill();

  // Sunlit shimmering wave glints + 2 gliding seagulls
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.36)';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  for (let w = 0; w < 5; w++) {
    const wx = 820 + w * 95 + Math.sin(time * 2 + w) * 6;
    const wy = 510 - w * 45;
    ctx.beginPath();
    ctx.moveTo(wx, wy);
    ctx.lineTo(wx + 22, wy - 10);
    ctx.stroke();
  }
  for (let g = 0; g < 2; g++) {
    const gx = 780 + ((time * 18 + g * 120) % 240);
    const gy = 450 - g * 35 + Math.sin(time * 2.4 + g) * 6;
    const flap = Math.sin(time * 6 + g * 2) * 3;
    ctx.strokeStyle = '#FFFDF5';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(gx - 7, gy - flap);
    ctx.quadraticCurveTo(gx - 3, gy - 4, gx, gy);
    ctx.quadraticCurveTo(gx + 3, gy - 4, gx + 7, gy - flap);
    ctx.stroke();
  }

  // Yeşilköy colonial town + rising chimney smoke
  const townPts: [number, number][] = [[-450, -150], [245, -150], [245, 65], [110, 165], [-450, 445]];
  polyGrad(ctx, townPts, -120, 0, 245, 165, '#CFD3D6', '#B3B7BA', '#8E9499', 2);
  for (let sm = 0; sm < 3; sm++) {
    const p = (time * 0.45 + sm * 0.33) % 1;
    ctx.fillStyle = `rgba(255, 255, 255, ${(0.5 * (1 - p)).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(178 + Math.sin(time * 2 + sm) * 4, 8 - p * 26, 3.5 + p * 4, 0, Math.PI * 2);
    ctx.fill();
  }
  // Colonial cottage
  ctx.save();
  ctx.translate(155, 20);
  poly(ctx, [[-32, 12], [18, -12], [42, 2], [-8, 26]], '#C46A34');
  poly(ctx, [[-8, 26], [42, 2], [42, 26], [-8, 50]], '#F7F0DC');
  poly(ctx, [[-32, 12], [-8, 26], [-8, 50], [-32, 36]], '#E3D9C1');
  ctx.fillStyle = '#4C566A';
  ctx.fillRect(4, 24, 6, 10);
  ctx.fillRect(18, 17, 6, 10);
  ctx.restore();
  // Twin-tower colonial church
  ctx.save();
  ctx.translate(65, 68);
  ctx.fillStyle = '#A6C8E0';
  ctx.fillRect(-26, -42, 20, 72);
  ctx.fillRect(10, -28, 20, 74);
  ctx.fillStyle = '#F7F0DC';
  ctx.fillRect(-6, -42, 12, 72);
  ctx.fillRect(30, -28, 12, 74);
  ctx.fillStyle = '#E8D89E';
  ctx.beginPath();
  ctx.arc(-16, -42, 9, Math.PI, 0);
  ctx.arc(20, -28, 9, Math.PI, 0);
  ctx.fill();
  poly(ctx, [[-14, 14], [24, 34], [24, 62], [-14, 42]], '#E3D9C1');
  poly(ctx, [[24, 34], [52, 20], [52, 48], [24, 62]], '#F7F0DC');
  poly(ctx, [[24, 34], [52, 20], [34, 6], [6, 20]], '#C46A34');
  ctx.fillStyle = '#4C566A';
  ctx.fillRect(4, 36, 8, 13);
  ctx.restore();

  if (sameSel(sel, { k: 'town' })) drawSelectionPoly(ctx, [[4, 4], [240, 4], [110, 162], [4, 214]]);
  else if (sameSel(hover, { k: 'town' })) drawSelectionPoly(ctx, [[4, 4], [240, 4], [110, 162], [4, 214]], true);

  // 5x5 farm grid
  const tiles = [...s.tiles].sort((a, b) => a.row + a.col - (b.row + b.col));
  const p = s.monthProgress;

  for (const t of tiles) {
    const x = tileX(t);
    const y = tileY(t);
    const pts = tilePts(x, y, 0.96);

    if (t.kind === 'soy') {
      polyGrad(ctx, pts, x, y - 40, x, y + 40, '#786D30', '#5E5422', '#4B431B', 1.2);
      drawFurrows(ctx, x, y, pts);
      const harvesting = p >= 0.8;
      const h = harvesting ? (p - 0.8) / 0.2 : 0;
      const stageScale = p < 0.22 ? 0.45 : p < 0.58 ? 0.82 : 1.12;
      const c1 = t.gmo ? '#C4F042' : p >= 0.58 ? '#9EC23E' : '#7AB844';
      const c2 = t.gmo ? '#FFE066' : p >= 0.58 ? '#D4B83C' : '#93D156';
      for (const [dx, dy] of SOY_SPOTS) {
        if (harvesting && dx < -38 + h * 84) {
          ctx.strokeStyle = '#B8A348';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(x + dx - 3, y + dy);
          ctx.lineTo(x + dx + 3, y + dy - 2);
          ctx.stroke();
        } else {
          ctx.save();
          const sw = Math.sin(time * 2.1 + dx * 0.1) * 0.08;
          ctx.translate(x + dx, y + dy);
          ctx.rotate(sw);
          ctx.scale(stageScale, stageScale);
          ctx.fillStyle = 'rgba(0,0,0,0.16)';
          ctx.beginPath();
          ctx.ellipse(0, 1, 6, 2.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = c1;
          ctx.beginPath();
          ctx.ellipse(-4, -2, 5.5, 2.6, -0.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = c2;
          ctx.beginPath();
          ctx.ellipse(4, -2, 5.5, 2.6, 0.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
      if (s.upgrades?.irrigation && s.speed > 0) {
        const dp = (time * 1.4 + t.id * 0.3) % 1;
        ctx.fillStyle = `rgba(110, 210, 255, ${(1 - dp).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(x - 16, y - 10 + dp * 14, 2, 0, Math.PI * 2);
        ctx.arc(x + 16, y - 6 + dp * 12, 2, 0, Math.PI * 2);
        ctx.fill();
      }
      if (harvesting) {
        const tx = x - 40 + h * 80;
        const ty = y - 16 + h * 34;
        drawTractor(ctx, tx, ty, 0.85, time);
        if (s.speed > 0 && Math.random() < 0.25) ps.spawn('chaff', tx - 14, ty + 8, 1);
      }
    } else if (t.kind === 'pasture') {
      polyGrad(ctx, pts, x, y - 40, x, y + 40, '#8BC452', '#70A63C', '#5C8C2E', 1.2);
      ctx.strokeStyle = '#8C673E';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x - 66, y);
      ctx.lineTo(x, y - 33);
      ctx.lineTo(x + 66, y);
      ctx.stroke();
      // Small water trough
      poly(ctx, [[x - 36, y - 10], [x - 24, y - 16], [x - 16, y - 12], [x - 28, y - 6]], '#4DA8DA', '#5C4026', 1.2);
      const g = Math.max(0, Math.min(1, t.cowGrowth ?? 0.15));
      const cowScale = 0.52 + g * 0.28;
      (HERDS[t.density] || HERDS[2]).forEach(([ox, oy], i) => {
        const wx = s.speed > 0 ? Math.sin(time * 0.7 + i * 2.1 + t.id) * 4.5 : 0;
        const wy = s.speed > 0 ? Math.cos(time * 0.6 + i * 1.7 + t.id) * 2.2 : 0;
        drawCow(ctx, { x: x + ox + wx, y: y + oy + wy, scale: cowScale, fatness: 0.2 + g * 0.4, flip: i % 2 === 1, time, seed: i * 0.7 + t.id, active: s.speed > 0 });
      });
    } else if (t.kind === 'empty') {
      poly(ctx, pts, undefined, 'rgba(65, 110, 28, 0.22)', 1);
      ctx.fillStyle = 'rgba(255, 248, 220, 0.35)';
      for (const [cx, cy] of pts) {
        ctx.beginPath();
        ctx.arc(cx, cy, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (t.kind === 'forest') {
      poly(ctx, pts, 'rgba(115, 163, 65, 0.45)');
      drawRainforest(ctx, x - 18, y + 2, 0.9);
      drawRainforest(ctx, x + 20, y - 4, 0.95);
    } else if (t.kind === 'park') {
      poly(ctx, pts, 'rgba(126, 178, 72, 0.4)');
      drawHut(ctx, x - 16, y + 4);
      drawHut(ctx, x + 22, y - 8);
    } else if (t.kind === 'village_locked') {
      poly(ctx, pts, '#6D632B');
      drawFurrows(ctx, x, y, pts);
    } else if (t.kind === 'barren') {
      poly(ctx, pts, '#C8B07A');
      ctx.strokeStyle = '#9C8350';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x - 24, y - 4);
      ctx.lineTo(x - 8, y + 3);
      ctx.lineTo(x + 4, y - 2);
      ctx.moveTo(x - 8, y + 10);
      ctx.lineTo(x + 10, y + 4);
      ctx.stroke();
    }

    if (t.kind === 'soy' || t.kind === 'pasture') {
      ctx.fillStyle = 'rgba(0,0,0,0.32)';
      ctx.beginPath();
      ctx.roundRect(x - 28, y + 18, 56, 5, 2.5);
      ctx.fill();
      ctx.fillStyle = t.fertility < 30 ? '#FF5252' : '#7CE843';
      ctx.beginPath();
      ctx.roundRect(x - 28, y + 18, Math.max(4, (56 * t.fertility) / 100), 5, 2.5);
      ctx.fill();

      const prog = t.kind === 'soy' ? s.monthProgress : Math.max(0, Math.min(1, t.cowGrowth ?? 0));
      ctx.fillStyle = 'rgba(0,0,0,0.32)';
      ctx.beginPath();
      ctx.roundRect(x - 28, y + 24.5, 56, 4.5, 2);
      ctx.fill();
      ctx.fillStyle = t.kind === 'soy' ? (p >= 0.8 ? '#FFA726' : '#FFD166') : '#4FC3F7';
      ctx.beginPath();
      ctx.roundRect(x - 28, y + 24.5, Math.max(3, 56 * prog), 4.5, 2);
      ctx.fill();
    }

    const thisSel: Sel = { k: 'tile', id: t.id };
    if (sameSel(sel, thisSel)) drawSelectionPoly(ctx, pts);
    else if (sameSel(hover, thisSel)) drawSelectionPoly(ctx, pts, true);
  }
}

// ============================================================================
// 2. FEEDLOT
// ============================================================================
function feedlotCowCoords(fCows: number) {
  const back: { idx: number; x: number; y: number }[] = [];
  const front: { idx: number; x: number; y: number }[] = [];
  let bi = 0, fi = 0;
  for (let i = 0; i < fCows; i++) {
    if (i % 2 === 0) {
      back.push({ idx: i, x: 452 + bi * 54, y: 208 + bi * 25 });
      bi++;
    } else {
      front.push({ idx: i, x: 228 + fi * 54, y: 312 + fi * 25 });
      fi++;
    }
  }
  return { back, front };
}

function drawFeedlot(ctx: CanvasRenderingContext2D, s: GameState, time: number, sel: Sel, hover: Sel, ps: ParticleSystem) {
  const tex = getTextures(ctx);
  const f = s.feedlot;
  const fill = Math.min(1, f.fodder / 400);

  ctx.fillStyle = tex.barn;
  ctx.fillRect(-450, -150, 1900, 870);
  polyGrad(ctx, [[-450, -150], [440, -150], [440, 130], [-450, 514]], -100, -100, 440, 130, '#F7F7F7', '#DFDFDF');
  polyGrad(ctx, [[440, -150], [1450, -150], [1450, 364], [440, 130]], 440, -150, 1200, 300, '#EAEAEA', '#D2D2D2');
  drawAOStrip(ctx, -450, 514, 440, 130, 0, 16, 0.14);
  drawAOStrip(ctx, 440, 130, 1450, 364, 0, 16, 0.16);
  // Skylight windows + sunlight shafts
  for (const wx of [540, 740, 920]) {
    const wy = 40 + (wx - 440) * 0.23;
    poly(ctx, [[wx, wy], [wx + 70, wy + 16], [wx + 70, wy + 46], [wx, wy + 30]], '#D8F1FF', '#B8C2CC', 2);
    poly(ctx, [[wx, wy + 30], [wx + 70, wy + 46], [wx - 60, wy + 220], [wx - 130, wy + 200]], 'rgba(255, 250, 220, 0.1)');
  }
  ctx.strokeStyle = '#C8C8C8';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(440, 0);
  ctx.lineTo(440, 130);
  ctx.stroke();

  // Floor stains
  ctx.fillStyle = '#A49981';
  for (const [sx, sy] of [[270, 425], [700, 425], [470, 485]] as [number, number][]) {
    ctx.beginPath();
    ctx.ellipse(sx, sy, 48, 17, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const { back, front } = feedlotCowCoords(f.cows);
  const drawPenTroughAndFence = (ox: number, oy: number) => {
    ctx.fillStyle = '#E6D445';
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(ox + 406, oy + 186);
    ctx.lineTo(ox + 394, oy + 202);
    ctx.lineTo(ox - 10, oy + 16);
    ctx.closePath();
    ctx.fill();
    // Bumpy undulating yellow feed mounds
    ctx.fillStyle = '#F7E76A';
    for (let h = 0; h < 11; h++) {
      const hx = ox + 16 + h * 36;
      const hy = oy + 8 + h * 16.5;
      ctx.beginPath();
      ctx.ellipse(hx, hy, 18, 6.5, 0.42, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = '#9BA4AE';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    for (let i = 0; i < 9; i++) {
      const px = ox + 22 + i * 52;
      const py = oy - 6 + i * 24;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px, py - 36);
      ctx.stroke();
    }
    ctx.strokeStyle = '#858E96';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(ox + 22, oy - 40);
    ctx.lineTo(ox + 438, oy + 152);
    ctx.moveTo(ox + 22, oy - 24);
    ctx.lineTo(ox + 438, oy + 168);
    ctx.stroke();
  };

  // Back pen
  poly(ctx, [[392, 205], [478, 168], [880, 356], [794, 394]], '#8C826E');
  for (const c of back) {
    const sick = c.idx < f.sickCows;
    const cs: Sel = { k: 'cow', index: c.idx, sick };
    const fatness = sick ? 0.15 : c.idx === 0 ? Math.min(1, 0.45 + f.progress * 0.55) : Math.max(0.2, 0.6 - c.idx * 0.04 + f.progress * 0.25);
    drawCow(ctx, { x: c.x, y: c.y, scale: 1.02, sick, flip: false, fatness, time, seed: c.idx * 0.9, active: s.speed > 0 });
    if (!sick) {
      ctx.fillStyle = 'rgba(0,0,0,0.34)';
      ctx.beginPath();
      ctx.roundRect(c.x - 13, c.y + 18, 26, 4, 2);
      ctx.fill();
      ctx.fillStyle = fatness > 0.8 ? '#FFA726' : '#FFD166';
      ctx.beginPath();
      ctx.roundRect(c.x - 13, c.y + 18, Math.max(3, 26 * fatness), 4, 2);
      ctx.fill();
    }
    if (sameSel(sel, cs)) drawSelectionRing(ctx, c.x, c.y, 30, time);
    else if (sameSel(hover, cs)) drawSelectionRing(ctx, c.x, c.y, 30, time, true);
  }
  drawPenTroughAndFence(386, 204);

  // Corridor Farmer
  const fY = 318;
  drawPerson(ctx, {
    x: 475, y: fY, scale: 1.28, shirt: '#F07830', shirtShade: '#B85314', pants: '#3B4856',
    apron: true, pose: f.cows === 0 || f.sickCows > 0 ? 'panic' : 'clipboard',
    hair: '#6E3E22', hairEdge: '#422311', mood: f.sickCows > 0 || f.cows === 0 ? 20 : 85, time,
  });
  if (f.sickCows > 0) {
    const wb = Math.sin(time * 8) * 2;
    ctx.fillStyle = '#FF1744';
    ctx.strokeStyle = '#FFF';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(492, 290 + wb, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFF';
    ctx.font = 'bold 13px Fredoka, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('!', 492, 294 + wb);
  }
  if (sameSel(sel, { k: 'farmer' })) drawSelectionRing(ctx, 475, 318, 40, time);
  else if (sameSel(hover, { k: 'farmer' })) drawSelectionRing(ctx, 475, 318, 40, time, true);

  // Front pen
  poly(ctx, [[168, 308], [254, 271], [656, 459], [570, 497]], '#8C826E');
  for (const c of front) {
    const sick = c.idx < f.sickCows;
    const cs: Sel = { k: 'cow', index: c.idx, sick };
    const fatness = sick ? 0.15 : c.idx === 0 ? Math.min(1, 0.45 + f.progress * 0.55) : Math.max(0.2, 0.6 - c.idx * 0.04 + f.progress * 0.25);
    drawCow(ctx, { x: c.x, y: c.y, scale: 1.02, sick, flip: false, fatness, time, seed: c.idx * 0.9, active: s.speed > 0 });
    if (!sick) {
      ctx.fillStyle = 'rgba(0,0,0,0.34)';
      ctx.beginPath();
      ctx.roundRect(c.x - 13, c.y + 18, 26, 4, 2);
      ctx.fill();
      ctx.fillStyle = fatness > 0.8 ? '#FFA726' : '#FFD166';
      ctx.beginPath();
      ctx.roundRect(c.x - 13, c.y + 18, Math.max(3, 26 * fatness), 4, 2);
      ctx.fill();
    }
    if (sameSel(sel, cs)) drawSelectionRing(ctx, c.x, c.y, 30, time);
    else if (sameSel(hover, cs)) drawSelectionRing(ctx, c.x, c.y, 30, time, true);
  }
  drawPenTroughAndFence(162, 307);

  // Yem-Matik Silo & Vitamin Tank corrugated accordion pipes
  drawAccordionPipe(ctx, 52, 0, 74, 28, 95, 55, 11, 6);
  drawAccordionPipe(ctx, 135, 55, 200, 28, 265, 0, 11, 8);
  drawAccordionPipe(ctx, 98, 270, 135, 292, 168, 312, 9, 7);
  drawAccordionPipe(ctx, 235, 205, 295, 180, 392, 202, 9, 10);
  if (s.speed > 0 && f.fodder > 0) {
    // Pouring golden feed pellets into troughs
    const p1 = (time * 2.2) % 1;
    ctx.fillStyle = '#FFE066';
    ctx.beginPath();
    ctx.arc(170, 312 + p1 * 10, 2.2, 0, Math.PI * 2);
    ctx.arc(394, 204 + p1 * 10, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Cast floor shadow under silo
  ctx.fillStyle = 'rgba(28, 18, 12, 0.2)';
  ctx.beginPath();
  ctx.ellipse(120, 290, 68, 22, 0.2, 0, Math.PI * 2);
  ctx.fill();
  poly(ctx, [[52, 238], [110, 210], [168, 238], [110, 266]], '#F28530');
  poly(ctx, [[52, 238], [110, 266], [110, 298], [52, 270]], '#D96B27');
  poly(ctx, [[168, 238], [110, 266], [110, 298], [168, 270]], '#B85314');

  const siloG = ctx.createLinearGradient(72, 50, 148, 50);
  siloG.addColorStop(0, '#FF9E48');
  siloG.addColorStop(0.55, '#E87424');
  siloG.addColorStop(1, '#B34D10');
  ctx.fillStyle = siloG;
  ctx.beginPath();
  ctx.roundRect(72, 50, 76, 190, 36);
  ctx.fill();
  // Steel bands on silo
  ctx.strokeStyle = 'rgba(90, 42, 12, 0.45)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(72, 100);
  ctx.quadraticCurveTo(110, 112, 148, 100);
  ctx.moveTo(72, 175);
  ctx.quadraticCurveTo(110, 187, 148, 175);
  ctx.stroke();
  ctx.fillStyle = '#B81D24';
  ctx.beginPath();
  ctx.ellipse(110, 48, 14, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#524A42';
  ctx.beginPath();
  ctx.roundRect(114, 88, 18, 122, 9);
  ctx.fill();
  ctx.fillStyle = '#E6D445';
  ctx.beginPath();
  ctx.roundRect(117, 91 + 116 * (1 - fill), 12, 116 * fill, 6);
  ctx.fill();
  // Glass reflection streak
  ctx.strokeStyle = 'rgba(255,255,255,0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(118, 96);
  ctx.lineTo(118, 202);
  ctx.stroke();

  // Vitamin tank
  poly(ctx, [[196, 204], [226, 188], [256, 204], [226, 220]], '#F28530');
  poly(ctx, [[196, 204], [226, 220], [226, 244], [196, 228]], '#D96B27');
  poly(ctx, [[256, 204], [226, 220], [226, 244], [256, 228]], '#B85314');
  ctx.fillStyle = 'rgba(230,238,245,0.88)';
  ctx.beginPath();
  ctx.roundRect(206, 138, 40, 68, 20);
  ctx.fill();
  ctx.fillStyle = f.useVitamins ? '#E048B8' : '#D880C8';
  ctx.beginPath();
  ctx.roundRect(208, 158, 36, 46, 14);
  ctx.fill();
  if (f.useVitamins && s.speed > 0 && Math.random() < 0.08) ps.spawn('bubble', 226, 196, 1);

  if (sameSel(sel, { k: 'silo' })) drawSelectionPoly(ctx, [[46, 34], [264, 34], [264, 304], [46, 304]]);
  else if (sameSel(hover, { k: 'silo' })) drawSelectionPoly(ctx, [[46, 34], [264, 34], [264, 304], [46, 304]], true);

  // Köfte-Matik + Conveyor
  poly(ctx, [[480, 55], [1450, 506], [1450, 561], [480, 110]], '#DCDCDC');
  poly(ctx, [[480, 110], [1450, 561], [1450, 576], [480, 125]], '#BEBEBE');
  poly(ctx, [[590, 10], [685, 0], [740, 26], [740, 108], [665, 146], [590, 110]], '#F28530');
  polyGrad(ctx, [[590, 26], [665, 64], [665, 146], [590, 110]], 590, 26, 665, 146, '#E87424', '#BD5212');
  polyGrad(ctx, [[665, 64], [740, 26], [740, 108], [665, 146]], 665, 26, 740, 146, '#C45A16', '#943D0A');
  // Yellow/black hazard stripe + active status LED
  poly(ctx, [[594, 98], [662, 132], [662, 140], [594, 106]], '#FFD166', '#2B1B1A', 1.2);
  ctx.fillStyle = s.speed > 0 && f.cows > 0 ? '#52FF7A' : '#FF5252';
  ctx.beginPath();
  ctx.arc(654, 72, 4, 0, Math.PI * 2);
  ctx.fill();

  // Rubber drive belt connecting the two rotating pulleys
  ctx.strokeStyle = '#5C3118';
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(608, 97);
  ctx.lineTo(638, 78);
  ctx.moveTo(621, 119);
  ctx.lineTo(647, 93);
  ctx.stroke();

  // Rotating drive wheels
  for (const [wx, wy, wr] of [[614, 108, 13], [642, 86, 9]] as [number, number, number][]) {
    ctx.save();
    ctx.translate(wx, wy);
    if (s.speed > 0) ctx.rotate(time * 4);
    ctx.fillStyle = '#8C4319';
    ctx.beginPath();
    ctx.arc(0, 0, wr, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#D96B27';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-wr + 3, 0);
    ctx.lineTo(wr - 3, 0);
    ctx.stroke();
    ctx.restore();
  }

  // Pumping bellows
  const pump = s.speed > 0 && f.cows > 0 ? 1 - Math.abs(Math.sin(time * 5)) * 0.08 : 1;
  ctx.save();
  ctx.translate(688, 0);
  ctx.scale(pump, 1);
  for (let k = 0; k < 4; k++) {
    poly(ctx, [[k * 14, 82 + k * 7], [22 + k * 14, 70 + k * 7], [22 + k * 14, 112 + k * 7], [k * 14, 124 + k * 7]], k % 2 === 0 ? '#5C3118' : '#784222');
  }
  ctx.restore();

  poly(ctx, [[738, 94], [785, 116], [785, 168], [738, 146]], '#E87424');
  poly(ctx, [[748, 108], [775, 120], [775, 154], [748, 142]], '#4A2612');

  // Conveyor belt
  const beltPoly: [number, number][] = [[760, 152], [1450, 474], [1405, 504], [715, 182]];
  poly(ctx, beltPoly, '#733D1E');
  poly(ctx, [[715, 182], [1405, 504], [1405, 518], [715, 196]], '#4F2812');
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(755, 148);
  ctx.lineTo(1450, 472);
  ctx.lineTo(1405, 506);
  ctx.lineTo(710, 182);
  ctx.closePath();
  ctx.clip();
  const shift = s.speed > 0 && f.cows > 0 ? (time * 50) % 56 : 0;
  for (let k = 0; k < 13; k++) {
    const px = 745 + k * 56 + shift;
    const py = 162 + k * 26 + shift * (26 / 56);
    drawPattyMini(ctx, px, py, 0.85);
  }
  ctx.restore();

  if (sameSel(sel, { k: 'machine' })) drawSelectionPoly(ctx, [[575, 5], [990, 198], [955, 315], [575, 135]]);
  else if (sameSel(hover, { k: 'machine' })) drawSelectionPoly(ctx, [[575, 5], [990, 198], [955, 315], [575, 135]], true);
}

// ============================================================================
// 3. RESTAURANT
// ============================================================================
const linePos = (i: number) => ({ x: 45 + i * 112, y: 180 - i * 54 });
const deskPos = (i: number) => ({ x: 418 + i * 124, y: 312 - i * 62 });

function drawRestaurant(ctx: CanvasRenderingContext2D, s: GameState, time: number, sel: Sel, hover: Sel, ps: ParticleSystem) {
  const tex = getTextures(ctx);
  const r = s.restaurant;

  ctx.fillStyle = tex.diner;
  ctx.fillRect(-450, -150, 1900, 870);

  // Diagonal sunlit shafts
  ctx.fillStyle = 'rgba(255, 250, 225, 0.22)';
  poly(ctx, [[640, -150], [840, -150], [500, 720], [280, 720]], 'rgba(255, 250, 225, 0.22)');

  // Walls
  polyGrad(ctx, [[-450, -150], [500, -150], [500, 15], [-450, 471]], -150, 0, 500, 100, '#FAFAFA', '#E8E8E8');
  polyGrad(ctx, [[500, -150], [1450, -150], [1450, 452], [500, 15]], 500, 0, 1200, 300, '#ECECEC', '#D8D8D8');
  drawAOStrip(ctx, -450, 471, 500, 15, 0, 16, 0.14);
  drawAOStrip(ctx, 500, 15, 1450, 452, 0, 16, 0.16);
  ctx.strokeStyle = '#9E1D22';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(-450, 471);
  ctx.lineTo(500, 15);
  ctx.lineTo(1450, 452);
  ctx.stroke();

  // Framed Burger Krallığı wall crest
  poly(ctx, [[695, 58], [765, 92], [765, 134], [695, 100]], '#FFFDF5', '#8C1D22', 3);
  drawBurgerMini(ctx, 730, 96, 0.95);

  // Supply cabinet + red trays
  poly(ctx, [[10, 48], [168, -28], [168, 68], [10, 144]], '#A4ACB5');
  poly(ctx, [[10, 72], [168, -4], [168, 14], [10, 90]], '#7D858E');
  ctx.fillStyle = '#D93829';
  for (let k = 0; k < 4; k++) {
    ctx.beginPath();
    ctx.ellipse(48 + k * 32, 48 - k * 15, 12, 6, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Swinging kitchen doors
  poly(ctx, [[510, -12], [630, 46], [630, 136], [510, 78]], '#8C261A');
  poly(ctx, [[518, -6], [566, 17], [566, 102], [518, 79]], '#E87424');
  poly(ctx, [[572, 20], [622, 44], [622, 129], [572, 105]], '#E87424');
  ctx.fillStyle = '#D9F4FF';
  ctx.beginPath();
  ctx.ellipse(542, 36, 9, 13, 0, 0, Math.PI * 2);
  ctx.ellipse(597, 62, 9, 13, 0, 0, Math.PI * 2);
  ctx.fill();

  // 3 assembly lines back-to-front
  for (const i of [2, 1, 0]) {
    const { x, y } = linePos(i);
    const st = r.staff[i];
    if (st.hired) {
      drawPerson(ctx, {
        x: x + 132, y: y + 32, scale: 1.24, shirt: '#3B66B8', shirtShade: '#264685',
        apron: true, hair: '#543322', hairEdge: '#301A0F', hat: 'chef', mood: st.morale,
        strike: st.onStrike, anim: s.speed > 0 && r.patties > 0 && !st.onStrike ? 'cook' : 'idle',
        seed: i * 0.41, time,
      });
    } else {
      ctx.fillStyle = '#FFF8EC';
      ctx.strokeStyle = '#38221E';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(x + 132, y + 24, 17, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#529A3A';
      ctx.lineWidth = 3.6;
      ctx.beginPath();
      ctx.moveTo(x + 125, y + 24);
      ctx.lineTo(x + 139, y + 24);
      ctx.moveTo(x + 132, y + 17);
      ctx.lineTo(x + 132, y + 31);
      ctx.stroke();
    }

    // Corrugated patty chute pipe behind grill
    drawAccordionPipe(ctx, x - 6, y - 38, x - 12, y - 16, x + 12, y + 6, 7, 7);
    polyGrad(ctx, [[x, y], [x + 250, y + 125], [x + 216, y + 142], [x - 34, y + 17]], x, y, x + 216, y + 142, '#DDE4EA', '#BAC4CE', '#8D97A2', 1.2);
    poly(ctx, [[x - 34, y + 17], [x + 216, y + 142], [x + 216, y + 168], [x - 34, y + 43]], '#9DA6AF');
    poly(ctx, [[x + 216, y + 142], [x + 250, y + 125], [x + 250, y + 151], [x + 216, y + 168]], '#7D858E');
    poly(ctx, [[x + 28, y + 14], [x + 80, y + 40], [x + 58, y + 52], [x + 6, y + 26]], st.hired && r.patties > 0 ? '#4A2B1D' : '#32363B');
    if (st.hired && !st.onStrike && r.patties > 0) {
      poly(ctx, [[x + 24, y + 18], [x + 70, y + 41], [x + 58, y + 47], [x + 12, y + 24]], 'rgba(255, 110, 30, 0.35)');
    }
    poly(ctx, [[x + 20, y - 24], [x + 84, y + 8], [x + 60, y + 20], [x - 4, y - 12]], '#E87424');
    poly(ctx, [[x + 6, y - 8], [x + 18, y - 2], [x + 18, y + 20], [x + 6, y + 14]], '#8C4319');
    poly(ctx, [[x + 106, y + 53], [x + 132, y + 66], [x + 118, y + 73], [x + 92, y + 60]], '#529A3A');
    poly(ctx, [[x + 140, y + 70], [x + 166, y + 83], [x + 152, y + 90], [x + 126, y + 77]], '#E87424');

    // Squeeze bottles
    for (const [bx, by, bc] of [[x + 184, y + 88, '#D92626'], [x + 201, y + 96, '#F2C94C']] as [number, number, string][]) {
      ctx.fillStyle = bc;
      ctx.beginPath();
      ctx.roundRect(bx - 5, by - 6, 10, 17, 4);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(bx - 2, by - 6);
      ctx.lineTo(bx + 2, by - 6);
      ctx.lineTo(bx, by - 13);
      ctx.closePath();
      ctx.fill();
    }

    if (st.hired && !st.onStrike && r.patties > 0) {
      // Step-by-step animated burger assembly along the line!
      const prog = s.speed > 0 ? (time * 0.55 + i * 0.33) % 1 : 0.4;
      drawPattyMini(ctx, x + 44, y + 32, 0.72);
      if (s.upgrades?.double_grill) drawPattyMini(ctx, x + 56, y + 37, 0.68);
      // Bun + patty
      const b1x = x + 78 + prog * 28, b1y = y + 48 + prog * 14;
      ctx.fillStyle = '#E09A48';
      ctx.beginPath();
      ctx.ellipse(b1x, b1y + 2, 7.5, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      drawPattyMini(ctx, b1x, b1y, 0.55);
      // Bun + patty + lettuce/tomato
      const b2x = x + 122 + prog * 28, b2y = y + 70 + prog * 14;
      drawPattyMini(ctx, b2x, b2y + 1, 0.55);
      ctx.fillStyle = '#68B844';
      ctx.fillRect(b2x - 7, b2y - 2, 14, 2);
      ctx.fillStyle = '#E63B2E';
      ctx.fillRect(b2x - 5, b2y - 3.5, 10, 1.8);
      // Finished burger sliding out
      drawBurgerMini(ctx, x + 168 + prog * 34, y + 92 + prog * 17, 0.65);
      if (s.speed > 0 && Math.random() < 0.08) ps.spawn('steam', x + 44, y + 24, 1);
      if (s.speed > 0 && Math.random() < 0.05) ps.spawn('spark', x + 44, y + 28, 1);
    }

    const thisSel: Sel = { k: 'staff', idx: i };
    const linePoly: [number, number][] = [[x - 36, y + 15], [x + 252, y + 123], [x + 216, y + 172], [x - 36, y + 46]];
    if (sameSel(sel, thisSel)) drawSelectionPoly(ctx, linePoly);
    else if (sameSel(hover, thisSel)) drawSelectionPoly(ctx, linePoly, true);
  }

  // Back cabinet row + recessed drawers + chrome fry warmers + soda dispensers
  poly(ctx, [[340, 315], [785, 92], [825, 112], [380, 335]], '#C4CCD4');
  poly(ctx, [[380, 335], [825, 112], [825, 152], [380, 375]], '#8C96A0');
  for (let dr = 0; dr < 6; dr++) {
    const dx = 418 + dr * 58;
    const dy = 319 - dr * 29;
    poly(ctx, [[dx, dy], [dx + 38, dy - 19], [dx + 38, dy + 7], [dx, dy + 26]], '#76808A');
    ctx.fillStyle = '#32363B';
    ctx.fillRect(dx + 16, dy - 4, 8, 2.5);
  }
  poly(ctx, [[362, 268], [386, 256], [398, 262], [374, 274]], '#F04A4A');
  poly(ctx, [[362, 268], [374, 274], [374, 300], [362, 294]], '#B81D1D');
  poly(ctx, [[374, 274], [398, 262], [398, 288], [374, 300]], '#D92626');
  poly(ctx, [[396, 251], [420, 239], [432, 245], [408, 257]], '#52C452');
  poly(ctx, [[396, 251], [408, 257], [408, 283], [396, 277]], '#2A7A2A');
  poly(ctx, [[408, 257], [432, 245], [432, 271], [408, 283]], '#3A9D3A');

  // Cashiers behind counter
  for (const i of [2, 1, 0]) {
    const { x, y } = deskPos(i);
    const st = r.staff[3 + i];
    const busy = r.customers.some(c => c.desk === i);
    if (st.hired) {
      drawPerson(ctx, {
        x: x + 26, y: y + 18, scale: 1.22, shirt: '#D92B2B', shirtShade: '#991B1B',
        striped: true, skin: '#D99B66', apron: true, hair: '#3B2318', hairEdge: '#201008',
        hat: 'visor', mood: st.morale, strike: st.onStrike,
        anim: s.speed > 0 && busy && !st.onStrike ? 'serve' : 'idle',
        seed: i * 0.55, time,
      });
    } else {
      ctx.fillStyle = '#FFF8EC';
      ctx.strokeStyle = '#38221E';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(x + 26, y + 18, 17, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#529A3A';
      ctx.lineWidth = 3.6;
      ctx.beginPath();
      ctx.moveTo(x + 19, y + 18);
      ctx.lineTo(x + 33, y + 18);
      ctx.moveTo(x + 26, y + 11);
      ctx.lineTo(x + 26, y + 25);
      ctx.stroke();
    }
  }

  // Front continuous service counter + floor AO shadow
  drawAOStrip(ctx, 445, 404, 477, 420, 4, 10, 0.22);
  drawAOStrip(ctx, 477, 420, 914, 200, 4, 10, 0.22);
  polyGrad(ctx, [[445, 358], [882, 138], [914, 154], [477, 374]], 445, 358, 914, 154, '#E3E9EE', '#C4CDD5');
  polyGrad(ctx, [[477, 374], [914, 154], [914, 200], [477, 420]], 477, 374, 914, 200, '#F58231', '#D15B12');
  poly(ctx, [[445, 358], [477, 374], [477, 420], [445, 404]], '#B84D0C');

  // Potted plants along edges (keep foreground queue & manager path completely clear)
  drawPottedPlant(ctx, 946, 226, 0.95);
  drawPottedPlant(ctx, 210, 472, 1.0);

  for (let i = 0; i < 3; i++) {
    const { x, y } = deskPos(i);
    poly(ctx, [[x + 48, y + 34], [x + 70, y + 23], [x + 84, y + 30], [x + 62, y + 41]], '#F7F7F7');
    poly(ctx, [[x + 48, y + 34], [x + 62, y + 41], [x + 62, y + 53], [x + 48, y + 46]], '#CFD6DC');
    poly(ctx, [[x + 62, y + 41], [x + 84, y + 30], [x + 84, y + 42], [x + 62, y + 53]], '#B0B8C0');
    poly(ctx, [[x + 58, y + 20], [x + 72, y + 13], [x + 72, y + 26], [x + 58, y + 33]], '#2E7DD1', '#F7F7F7', 2);
    const thisSel: Sel = { k: 'staff', idx: 3 + i };
    if (sameSel(sel, thisSel)) drawSelectionRing(ctx, x + 34, y + 24, 46, time);
    else if (sameSel(hover, thisSel)) drawSelectionRing(ctx, x + 34, y + 24, 46, time, true);
  }

  // Hanging Illuminated Menu Sign
  ctx.save();
  ctx.translate(455, 198);
  ctx.transform(1, -0.498, 0, 1, 0, 0);
  ctx.fillStyle = '#E87424';
  ctx.fillRect(0, 0, 440, 46);
  ctx.fillStyle = '#2E7DD1';
  ctx.fillRect(8, 5, 66, 36);
  ctx.fillStyle = '#D92626';
  ctx.fillRect(28, 18, 24, 20);
  ctx.fillStyle = '#FFD166';
  for (let k = 0; k < 4; k++) ctx.fillRect(30 + k * 6, 9, 4, 10);
  ctx.fillStyle = '#3A9D3A';
  ctx.fillRect(82, 5, 72, 36);
  drawBurgerMini(ctx, 118, 24, 0.9);
  ctx.fillStyle = '#181A1C';
  ctx.fillRect(162, 5, 136, 36);
  ctx.strokeStyle = '#FFF';
  ctx.lineWidth = 2;
  ctx.setLineDash([5, 3]);
  ctx.beginPath();
  ctx.moveTo(172, 14);
  ctx.lineTo(288, 14);
  ctx.moveTo(172, 22);
  ctx.lineTo(282, 22);
  ctx.moveTo(172, 30);
  ctx.lineTo(288, 30);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#F2F2F2';
  ctx.fillRect(306, 5, 60, 36);
  ctx.fillStyle = '#D92626';
  ctx.fillRect(328, 14, 16, 22);
  ctx.fillStyle = '#E87424';
  ctx.fillRect(372, 5, 60, 36);
  drawBurgerMini(ctx, 402, 24, 0.85);
  ctx.restore();

  // Pacing Manager (panics with raised arms when queues pile up or stock runs dry!)
  const mOff = s.speed > 0 ? (Math.sin(time * 0.9) * 0.5 + 0.5) * 32 : 0;
  const mx = 315 + mOff;
  const my = 415 - mOff * 0.48;
  const mgrPanic = r.customers.length >= 4 || (r.patties === 0 && r.burgers === 0);
  drawPerson(ctx, {
    x: mx, y: my, scale: 1.28, shirt: '#FFFFFF', shirtShade: '#CFD6DC', pants: '#283038',
    tie: '#2B2D42', hair: '#2C221E', hairEdge: '#140E0C', mood: mgrPanic ? 20 : 85,
    pose: mgrPanic ? 'panic' : 'front',
    anim: s.speed > 0 ? 'walk' : 'idle', time,
  });
  if (sameSel(sel, { k: 'manager' })) drawSelectionRing(ctx, mx, my - 3, 38, time);
  else if (sameSel(hover, { k: 'manager' })) drawSelectionRing(ctx, mx, my - 3, 38, time, true);

  // Walking arriving & queuing customers
  const C_SHIRTS: [string, string][] = [
    ['#4292E3', '#2864A8'], ['#58A642', '#377326'], ['#F08A3E', '#BA5E1B'],
    ['#8561C9', '#5A3A99'], ['#E05575', '#A32D48'], ['#4B84A6', '#2B5875'],
  ];
  const C_HAIRS: [string, string][] = [
    ['#543322', '#301A0F'], ['#D4A373', '#966A40'], ['#2B2D42', '#141524'],
    ['#A6552E', '#6B3116'], ['#6B3E26', '#3B2012'], ['#E9C46A', '#AE8A34'],
  ];
  const C_STYLES: ('round' | 'bob' | 'spiky')[] = ['round', 'bob', 'spiky', 'bob', 'round', 'spiky'];

  for (let d = 0; d < 3; d++) {
    const q = r.customers.filter(c => c.desk === d).slice(0, 6);
    q.forEach((c, qi) => {
      const base = deskPos(d);
      const tx = base.x + 108 + qi * 42;
      const ty = base.y + 62 + qi * 20;
      const wp = c.walkProgress ?? 1;
      const cx = tx + (1 - wp) * 70;
      const cy = ty + (1 - wp) * 35;
      const idx = Math.floor(c.seed * 6) % 6;
      const [sh, shE] = C_SHIRTS[idx];
      const [hr, hrE] = C_HAIRS[(idx + 2) % 6];
      drawPerson(ctx, {
        x: cx, y: cy, scale: 1.18, shirt: sh, shirtShade: shE, hair: hr, hairEdge: hrE,
        hairStyle: C_STYLES[idx], mood: c.patience > 10 ? 80 : c.patience > 5 ? 45 : 15,
        pose: 'back',
        glasses: idx === 3, anim: wp < 0.98 ? 'walk' : 'idle', seed: c.seed, time,
      });
      if (qi === 0 && wp > 0.8) {
        ctx.fillStyle = '#FFF8EC';
        ctx.strokeStyle = '#8C6B4F';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(cx + 18, cy - 36, 15, 11, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        drawBurgerMini(ctx, cx + 18, cy - 36, 0.55);
      }
    });
  }

  // Departing served customers carrying burger trays!
  for (const sc of r.recentlyServed ?? []) {
    const base = deskPos(sc.desk);
    const t = sc.age / 1.8;
    const cx = base.x + 115 + t * 90;
    const cy = base.y + 85 + t * 85;
    const idx = Math.floor(sc.seed * 6) % 6;
    const [sh, shE] = C_SHIRTS[idx];
    const [hr, hrE] = C_HAIRS[(idx + 2) % 6];
    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - Math.max(0, t - 0.6) / 0.4);
    drawPerson(ctx, {
      x: cx, y: cy, scale: 1.18, shirt: sh, shirtShade: shE, hair: hr, hairEdge: hrE,
      hairStyle: C_STYLES[idx], mood: 95, pose: 'front', anim: 'walk', holdingTray: true, seed: sc.seed, time,
    });
    ctx.restore();
  }

  // Floating +₺45 coins
  for (const c of r.coins) {
    const base = deskPos(c.desk);
    const alpha = Math.max(0, 1 - c.age / 1.2);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = 'bold 21px Fredoka, sans-serif';
    ctx.textAlign = 'center';
    ctx.strokeStyle = '#FFF';
    ctx.lineWidth = 4;
    ctx.strokeText(`+₺${c.amount}`, base.x + 64, base.y + 12 - c.age * 42);
    ctx.fillStyle = '#D99100';
    ctx.fillText(`+₺${c.amount}`, base.x + 64, base.y + 12 - c.age * 42);
    ctx.restore();
  }
}

// ============================================================================
// 4. HEADQUARTERS
// ============================================================================
function drawBoardChair(ctx: CanvasRenderingContext2D, x: number, y: number) {
  poly(ctx, [[x - 10, y - 18], [x + 4, y - 25], [x + 14, y - 20], [x, y - 13]], '#B84A27');
  poly(ctx, [[x - 10, y - 18], [x, y - 13], [x, y + 8], [x - 10, y + 3]], '#9E3A1B');
  poly(ctx, [[x, y - 13], [x + 14, y - 20], [x + 14, y + 1], [x, y + 8]], '#C95834');
}

function drawCRT(ctx: CanvasRenderingContext2D, x: number, y: number, body: string, screen: string) {
  poly(ctx, [[x - 10, y + 6], [x + 4, y - 1], [x + 14, y + 4], [x, y + 11]], '#8C9298');
  poly(ctx, [[x - 14, y - 18], [x + 2, y - 26], [x + 16, y - 19], [x, y - 11]], body);
  poly(ctx, [[x, y - 11], [x + 16, y - 19], [x + 16, y + 1], [x, y + 9]], body);
  poly(ctx, [[x - 14, y - 18], [x, y - 11], [x, y + 9], [x - 14, y + 2]], body);
  poly(ctx, [[x - 12, y - 14], [x - 2, y - 9], [x - 2, y + 5], [x - 12, y]], screen);
  poly(ctx, [[x - 16, y + 12], [x - 4, y + 6], [x + 6, y + 11], [x - 6, y + 17]], '#E8ECEF');
}

function drawHeadquarters(ctx: CanvasRenderingContext2D, s: GameState, time: number, sel: Sel, hover: Sel) {
  const tex = getTextures(ctx);
  const last = s.history[s.history.length - 1];
  const up = !last || last.net >= 0;

  ctx.fillStyle = '#76A83E';
  ctx.fillRect(-450, -150, 1900, 870);
  // Manicured lawn walkway & building exterior drop shadow
  poly(ctx, [[0, 445], [335, 495], [485, 570], [180, 570], [0, 515]], '#C8C2AE');
  poly(ctx, [[0, 328], [335, 495], [320, 520], [0, 355]], 'rgba(22, 38, 12, 0.22)');

  // 1. Boardroom
  const boardPts: [number, number][] = [[100, 122], [395, -26], [882, 216], [588, 364]];
  poly(ctx, boardPts, tex.board);
  polyGrad(ctx, [[100, 48], [395, -98], [395, -26], [100, 122]], 100, 0, 395, 100, '#FAFAFA', '#E5E5E5');
  polyGrad(ctx, [[395, -98], [882, 144], [882, 216], [395, -26]], 395, -98, 882, 216, '#E8E8E8', '#D0D0D0');
  drawAOStrip(ctx, 100, 122, 395, -26, 6, 8, 0.14);
  drawAOStrip(ctx, 395, -26, 882, 216, -6, 8, 0.14);
  drawPottedPlant(ctx, 795, 200, 0.85);

  // Projector screen
  ctx.strokeStyle = '#7A7E82';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(275, 82);
  ctx.lineTo(262, 115);
  ctx.moveTo(275, 82);
  ctx.lineTo(288, 115);
  ctx.stroke();
  poly(ctx, [[240, 12], [314, -24], [314, 52], [240, 88]], '#FFFFFF', '#8C9096', 2.5);
  const pulseArr = 1 + Math.sin(time * 3) * 0.08;
  ctx.fillStyle = up ? '#4CD137' : '#E63946';
  ctx.save();
  ctx.translate(277, 32);
  ctx.scale(pulseArr, pulseArr);
  if (!up) ctx.scale(1, -1);
  poly(ctx, [[0, -18], [14, -2], [6, -2], [6, 16], [-6, 16], [-6, -2], [-14, -2]], up ? '#4CD137' : '#E63946');
  ctx.restore();

  drawPerson(ctx, {
    x: 352, y: 48, scale: 1.18, shirt: '#6A727A', shirtShade: '#464D54', tie: '#2B2D42',
    hair: '#6E7278', hairEdge: '#383B40', anim: 'present', time,
  });

  for (const [bx, by, hr, st] of [
    [448, 66, '#9C9EA2', 'round'], [512, 98, '#D4A373', 'bald'],
    [576, 130, '#1A1412', 'round'], [640, 162, '#8D5524', 'round'],
  ] as [number, number, string, 'round' | 'bald'][]) {
    drawBoardChair(ctx, bx + 2, by - 2);
    drawPerson(ctx, { x: bx, y: by, scale: 1.14, shirt: '#6A727A', shirtShade: '#464D54', tie: '#2B2D42', hair: hr, hairEdge: '#383B40', hairStyle: st, sitting: true, seed: bx * 0.01, time });
  }
  // Oval walnut conference table with rounded ends
  ctx.fillStyle = '#593215';
  ctx.beginPath();
  ctx.ellipse(384, 108, 32, 16, 0.46, 0, Math.PI * 2);
  ctx.ellipse(644, 238, 32, 16, 0.46, 0, Math.PI * 2);
  ctx.fill();
  poly(ctx, [[355, 100], [615, 230], [615, 246], [355, 116]], '#593215');
  polyGrad(ctx, [[355, 92], [412, 64], [672, 194], [615, 222]], 355, 92, 672, 222, '#9E6234', '#6E3E1A');
  ctx.fillStyle = '#8C5226';
  ctx.beginPath();
  ctx.ellipse(384, 92, 32, 16, 0.46, 0, Math.PI * 2);
  ctx.ellipse(644, 222, 32, 16, 0.46, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 236, 205, 0.35)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(392, 86);
  ctx.lineTo(632, 206);
  ctx.stroke();

  for (const [fx, fy, hr, st] of [
    [422, 136, '#9C9EA2', 'bald'], [486, 168, '#6B3E26', 'round'], [550, 200, '#C4C4C4', 'round'],
  ] as [number, number, string, 'round' | 'bald'][]) {
    drawPerson(ctx, { x: fx, y: fy, scale: 1.16, shirt: '#6A727A', shirtShade: '#464D54', tie: '#2B2D42', hair: hr, hairEdge: '#383B40', hairStyle: st, pose: 'back', sitting: true, seed: fx * 0.01, time });
    drawBoardChair(ctx, fx, fy + 18);
  }

  if (sameSel(sel, { k: 'room', room: 'board' })) drawSelectionPoly(ctx, boardPts);
  else if (sameSel(hover, { k: 'room', room: 'board' })) drawSelectionPoly(ctx, boardPts, true);

  // 2. Marketing
  const mktPts: [number, number][] = [[0, 175], [100, 122], [588, 364], [335, 495], [0, 328]];
  poly(ctx, mktPts, tex.mkt);
  polyGrad(ctx, [[100, 122], [588, 364], [588, 292], [100, 48]], 100, 48, 588, 364, '#FAFAFA', '#DFDFDF');
  poly(ctx, [[100, 48], [588, 292], [596, 288], [108, 44]], '#C7C7C7');
  drawAOStrip(ctx, 100, 122, 588, 364, -6, 8, 0.14);
  // Vivid burger & fries campaign posters
  poly(ctx, [[222, 126], [258, 144], [258, 178], [222, 160]], '#FFD166', '#D92626', 2);
  drawBurgerMini(ctx, 240, 152, 0.52);
  poly(ctx, [[292, 162], [328, 180], [328, 214], [292, 196]], '#4FA4FF', '#FFF', 2);
  ctx.fillStyle = '#D92626';
  ctx.fillRect(305, 182, 10, 12);
  // Drafting whiteboard easel + scattered floor papers + crumpled paper balls
  poly(ctx, [[22, 184], [124, 134], [124, 190], [22, 240]], '#F7F9FA', '#9AA0A6', 2.5);
  ctx.strokeStyle = '#7A828A';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(46, 228);
  ctx.lineTo(36, 256);
  ctx.moveTo(100, 202);
  ctx.lineTo(110, 234);
  ctx.stroke();
  drawBurgerMini(ctx, 88, 174, 0.5);
  // Crumpled paper balls on floor near sketching punk
  ctx.fillStyle = '#FFFFFF';
  for (const [px, py] of [[254, 424], [268, 412], [192, 422]] as [number, number][]) {
    ctx.beginPath();
    ctx.arc(px, py, 4.2, 0, Math.PI * 2);
    ctx.fill();
  }
  drawPottedPlant(ctx, 520, 360, 0.85);

  poly(ctx, [[16, 296], [92, 258], [142, 283], [66, 321]], '#3A66B0');
  poly(ctx, [[16, 296], [66, 321], [66, 356], [16, 331]], '#2A4D8A');
  poly(ctx, [[66, 321], [142, 283], [142, 318], [66, 356]], '#234175');
  drawCRT(ctx, 78, 272, '#4FA4FF', '#BFE9FF');

  poly(ctx, [[315, 326], [392, 288], [442, 313], [365, 351]], '#3A66B0');
  poly(ctx, [[315, 326], [365, 351], [365, 386], [315, 361]], '#2A4D8A');
  poly(ctx, [[365, 351], [442, 313], [442, 348], [365, 386]], '#234175');
  drawCRT(ctx, 374, 302, '#4FA4FF', '#2B3036');

  // Green-spiky designer typing at iMac (back turned), blonde marketer, red-mohawk punk sketching on floor
  drawPerson(ctx, { x: 118, y: 325, scale: 1.18, shirt: '#32363B', shirtShade: '#1C1E22', pants: '#355C7D', hair: '#2E962E', hairEdge: '#1B5C1B', hairStyle: 'spiky', pose: 'typing', sitting: true, seed: 0.1, time });
  drawPerson(ctx, { x: 212, y: 248, scale: 1.18, shirt: '#ED74B4', shirtShade: '#B84480', pants: '#3A66B0', tie: '#C94B8E', hair: '#C98A4B', hairEdge: '#875828', hairStyle: 'bob', seed: 0.4, time });
  drawPerson(ctx, { x: 225, y: 405, scale: 1.18, shirt: '#F5CC4E', shirtShade: '#BF9824', pants: '#3A66B0', hair: '#E02E2E', hairEdge: '#941616', hairStyle: 'mohawk', pose: 'floorSketch', seed: 0.8, time });

  if (sameSel(sel, { k: 'room', room: 'marketing' })) drawSelectionPoly(ctx, mktPts);
  else if (sameSel(hover, { k: 'room', room: 'marketing' })) drawSelectionPoly(ctx, mktPts, true);

  // 3. PR Office
  const prPts: [number, number][] = [[335, 495], [882, 216], [1000, 275], [1000, 570], [485, 570]];
  poly(ctx, prPts, tex.pr);
  polyGrad(ctx, [[335, 495], [882, 216], [882, 144], [335, 423]], 335, 423, 882, 216, '#F2F2F2', '#DCDCDC');
  poly(ctx, [[335, 423], [882, 144], [874, 140], [327, 419]], '#C7C7C7');
  drawAOStrip(ctx, 335, 495, 882, 216, 6, 8, 0.14);
  poly(ctx, [[512, 354], [560, 330], [560, 368], [512, 392]], '#4B8EC2', '#FFF', 3);
  poly(ctx, [[610, 304], [648, 285], [648, 320], [610, 339]], '#FFF8EC', '#FFD166', 2.5);
  drawPottedPlant(ctx, 945, 315, 0.9);

  // Tall green metal filing cabinets + drawers
  poly(ctx, [[852, 188], [898, 165], [928, 180], [882, 203]], '#4A7A4A');
  poly(ctx, [[852, 188], [882, 203], [882, 265], [852, 250]], '#355E35');
  poly(ctx, [[882, 203], [928, 180], [928, 242], [882, 265]], '#2A4D2A');
  for (const dy of [214, 232, 250]) {
    ctx.strokeStyle = '#1E381E';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(856, dy - 10);
    ctx.lineTo(878, dy + 1);
    ctx.stroke();
  }

  drawPerson(ctx, { x: 645, y: 356, scale: 1.18, shirt: '#C43030', shirtShade: '#851A1A', hair: '#F2C94C', hairEdge: '#AE8A24', hairStyle: 'bob', glasses: true, sitting: true, seed: 0.2, time });
  poly(ctx, [[598, 390], [682, 348], [730, 372], [646, 414]], '#3A6B3A');
  poly(ctx, [[598, 390], [646, 414], [646, 454], [598, 430]], '#2B522B');
  poly(ctx, [[646, 414], [730, 372], [730, 412], [646, 454]], '#234523');
  drawCRT(ctx, 682, 354, '#EFE2B8', '#32363B');
  // Desktop telephone on PR desk
  poly(ctx, [[626, 392], [642, 384], [652, 389], [636, 397]], '#EAECEF');

  drawPerson(ctx, { x: 848, y: 264, scale: 1.18, shirt: '#6A727A', shirtShade: '#464D54', tie: '#222', hair: '#2C221E', hairEdge: '#140E0C', sitting: true, seed: 0.7, time });
  poly(ctx, [[760, 315], [844, 273], [892, 297], [808, 339]], '#3A6B3A');
  poly(ctx, [[760, 315], [808, 339], [808, 379], [760, 355]], '#2B522B');
  poly(ctx, [[808, 339], [892, 297], [892, 337], [808, 379]], '#234523');
  drawCRT(ctx, 788, 282, '#EFE2B8', '#32363B');
  // Red & blue binders on desk
  poly(ctx, [[838, 294], [854, 286], [864, 291], [848, 299]], '#FFFFFF');

  if (sameSel(sel, { k: 'room', room: 'pr' })) drawSelectionPoly(ctx, prPts);
  else if (sameSel(hover, { k: 'room', room: 'pr' })) drawSelectionPoly(ctx, prPts, true);
}

// ============================================================================
// PUBLIC API: drawScene & hitTestScene
// ============================================================================
export function drawScene(
  ctx: CanvasRenderingContext2D,
  s: GameState,
  time: number,
  sel: Sel,
  hover: Sel,
  ps: ParticleSystem
) {
  ctx.clearRect(-450, -150, 1900, 870);
  if (s.section === 'agriculture') drawAgriculture(ctx, s, time, sel, hover, ps);
  else if (s.section === 'feedlot') drawFeedlot(ctx, s, time, sel, hover, ps);
  else if (s.section === 'restaurant') drawRestaurant(ctx, s, time, sel, hover, ps);
  else drawHeadquarters(ctx, s, time, sel, hover);
  ps.draw(ctx);

  // Global Diorama Lighting Pass: warm top-left sunlight + subtle edge vignette
  const sun = ctx.createRadialGradient(180, 60, 40, 480, 280, 760);
  sun.addColorStop(0, 'rgba(255, 248, 210, 0.11)');
  sun.addColorStop(1, 'rgba(255, 248, 210, 0)');
  ctx.fillStyle = sun;
  ctx.fillRect(-450, -150, 1900, 870);

  const vig = ctx.createRadialGradient(500, 285, 320, 500, 285, 860);
  vig.addColorStop(0, 'rgba(32, 18, 12, 0)');
  vig.addColorStop(1, 'rgba(32, 18, 12, 0.14)');
  ctx.fillStyle = vig;
  ctx.fillRect(-450, -150, 1900, 870);
}

export function hitTestScene(s: GameState, x: number, y: number, time: number): HitResult | null {
  if (s.section === 'agriculture') {
    if (inPoly(x, y, [[0, 0], [245, 0], [245, 65], [110, 165], [0, 220]])) {
      return { sel: { k: 'town' }, anchorX: 130, anchorY: 115 };
    }
    const tiles = [...s.tiles].sort((a, b) => b.row + b.col - (a.row + a.col));
    for (const t of tiles) {
      const tx = tileX(t), ty = tileY(t);
      if (inPoly(x, y, tilePts(tx, ty))) {
        return { sel: { k: 'tile', id: t.id }, anchorX: tx, anchorY: ty };
      }
    }
    return null;
  }

  if (s.section === 'feedlot') {
    const f = s.feedlot;
    const { back, front } = feedlotCowCoords(f.cows);
    for (const c of [...front, ...back]) {
      if (Math.hypot(x - c.x, y - c.y) <= 28) {
        return { sel: { k: 'cow', index: c.idx, sick: c.idx < f.sickCows }, anchorX: c.x, anchorY: c.y };
      }
    }
    if (Math.hypot(x - 475, y - 318) <= 38) {
      return { sel: { k: 'farmer' }, anchorX: 475, anchorY: 318 };
    }
    if (inPoly(x, y, [[46, 34], [264, 34], [264, 304], [46, 304]])) {
      return { sel: { k: 'silo' }, anchorX: 155, anchorY: 170 };
    }
    if (inPoly(x, y, [[575, 5], [990, 198], [955, 315], [575, 135]])) {
      return { sel: { k: 'machine' }, anchorX: 730, anchorY: 145 };
    }
    return null;
  }

  if (s.section === 'restaurant') {
    const mOff = s.speed > 0 ? (Math.sin(time * 0.9) * 0.5 + 0.5) * 32 : 0;
    const mx = 315 + mOff, my = 415 - mOff * 0.48;
    if (Math.hypot(x - mx, y - my) <= 36) {
      return { sel: { k: 'manager' }, anchorX: mx, anchorY: my };
    }
    for (let i = 0; i < 3; i++) {
      const d = deskPos(i);
      if (Math.hypot(x - (d.x + 34), y - (d.y + 24)) <= 44) {
        return { sel: { k: 'staff', idx: 3 + i }, anchorX: d.x + 34, anchorY: d.y + 24 };
      }
    }
    for (let i = 0; i < 3; i++) {
      const l = linePos(i);
      if (inPoly(x, y, [[l.x - 36, l.y + 15], [l.x + 252, l.y + 123], [l.x + 216, l.y + 172], [l.x - 36, l.y + 46]])) {
        return { sel: { k: 'staff', idx: i }, anchorX: l.x + 120, anchorY: l.y + 55 };
      }
    }
    return null;
  }

  // headquarters
  if (inPoly(x, y, [[100, 122], [395, -26], [882, 216], [588, 364]])) {
    return { sel: { k: 'room', room: 'board' }, anchorX: 480, anchorY: 185 };
  }
  if (inPoly(x, y, [[0, 175], [100, 122], [588, 364], [335, 495], [0, 328]])) {
    return { sel: { k: 'room', room: 'marketing' }, anchorX: 250, anchorY: 310 };
  }
  if (inPoly(x, y, [[335, 495], [882, 216], [1000, 275], [1000, 570], [485, 570]])) {
    return { sel: { k: 'room', room: 'pr' }, anchorX: 700, anchorY: 380 };
  }
  return null;
}
