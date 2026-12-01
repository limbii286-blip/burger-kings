const SKIN = '#F7CFA8';
const SKIN_HI = '#FFEAD4';
const SKIN_SHADE = '#DFA078';
const SKIN_LINE = '#8E5638';
const INK = '#2C1A15';

export interface PersonDrawOpts {
  x: number;
  y: number;
  scale?: number;
  shirt: string;
  shirtShade: string;
  pants?: string;
  apron?: boolean;
  tie?: string;
  hair: string;
  hairEdge: string;
  hairStyle?: 'round' | 'bob' | 'spiky' | 'mohawk' | 'bald';
  hat?: 'chef' | 'visor' | 'none';
  mood?: number;
  strike?: boolean;
  glasses?: boolean;
  sitting?: boolean;
  anim?: 'idle' | 'cook' | 'serve' | 'walk' | 'present';
  holdingTray?: boolean;
  seed?: number;
  time: number;
}

export function drawBurgerMini(ctx: CanvasRenderingContext2D, x: number, y: number, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  // bottom bun
  ctx.fillStyle = '#D98A3C';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.roundRect(-11, 3, 22, 5, 2.5);
  ctx.fill();
  ctx.stroke();
  // patty
  const pg = ctx.createLinearGradient(0, -1, 0, 4);
  pg.addColorStop(0, '#7D4427');
  pg.addColorStop(1, '#4E2613');
  ctx.fillStyle = pg;
  ctx.beginPath();
  ctx.roundRect(-12, -1, 24, 5, 2);
  ctx.fill();
  // cheese wedge
  ctx.fillStyle = '#FFD166';
  ctx.beginPath();
  ctx.moveTo(-11, -1);
  ctx.lineTo(11, -1);
  ctx.lineTo(5.5, 3.5);
  ctx.lineTo(-5.5, 3.5);
  ctx.closePath();
  ctx.fill();
  // wavy crisp lettuce
  ctx.fillStyle = '#6AB04C';
  ctx.beginPath();
  ctx.moveTo(-12.5, -2.5);
  for (let lx = -10; lx <= 12; lx += 4) {
    ctx.quadraticCurveTo(lx - 2, -4.5, lx, -2.2);
  }
  ctx.lineTo(12.5, -0.5);
  ctx.lineTo(-12.5, -0.5);
  ctx.closePath();
  ctx.fill();
  // top bun with radial sheen
  const bg = ctx.createRadialGradient(-3, -9, 1, 0, -4, 12);
  bg.addColorStop(0, '#FFC87E');
  bg.addColorStop(0.55, '#F2A65A');
  bg.addColorStop(1, '#CE7D36');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.arc(0, -3, 11, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // toasted sesame seeds
  ctx.fillStyle = '#FFF5D6';
  for (const [sx, sy] of [[-5, -7.5], [-1, -10], [4, -8], [7, -5.5]]) {
    ctx.beginPath();
    ctx.ellipse(sx, sy, 1.1, 0.6, 0.3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawPattyMini(ctx: CanvasRenderingContext2D, x: number, y: number, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = '#4A2312';
  ctx.beginPath();
  ctx.ellipse(0, 2, 11, 5.5, 0, 0, Math.PI * 2);
  ctx.fill();
  const pg = ctx.createRadialGradient(-3, -1.5, 1, 0, 0, 11);
  pg.addColorStop(0, '#965434');
  pg.addColorStop(1, '#68341D');
  ctx.fillStyle = pg;
  ctx.beginPath();
  ctx.ellipse(0, 0, 11, 5.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#3B190B';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-5, -2);
  ctx.lineTo(-1, 2);
  ctx.moveTo(2, -2);
  ctx.lineTo(6, 2);
  ctx.stroke();
  ctx.restore();
}

export function drawTray(ctx: CanvasRenderingContext2D, x: number, y: number, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = '#D92B2B';
  ctx.beginPath();
  ctx.roundRect(-12, -3, 24, 7, 2);
  ctx.fill();
  drawBurgerMini(ctx, -3, -4, 0.45);
  ctx.fillStyle = '#FFE08A';
  ctx.fillRect(4, -8, 5, 6);
  ctx.restore();
}

export function drawPerson(ctx: CanvasRenderingContext2D, o: PersonDrawOpts) {
  const {
    x, y, scale = 1, shirt, shirtShade, pants = '#3B4856', apron = false, tie,
    hair, hairEdge, hairStyle = 'round', hat = 'none', mood = 80, strike = false,
    glasses = false, sitting = false, anim = 'idle', holdingTray = false, seed = 0.3, time,
  } = o;

  const phase = seed * 6.28;
  const walk = anim === 'walk';
  const bounce = walk ? Math.abs(Math.sin(time * 7 + phase)) * 2.2 : Math.sin(time * 2.4 + phase) * 0.9;
  const armRot =
    anim === 'cook' ? Math.sin(time * 9 + phase) * 0.45
      : anim === 'serve' ? Math.sin(time * 6 + phase) * 0.32
        : anim === 'present' ? Math.sin(time * 3 + phase) * 0.42
          : Math.sin(time * 2 + phase) * 0.05;
  const blink = ((time + seed * 4.1) % 3.8) > 3.66;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Multi-layer soft ground contact shadow
  if (!sitting) {
    ctx.fillStyle = 'rgba(31,18,14,0.12)';
    ctx.beginPath();
    ctx.ellipse(0, 26, 15, 5.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(31,18,14,0.22)';
    ctx.beginPath();
    ctx.ellipse(0, 26, 10.5, 3.6, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Legs
  if (!sitting) {
    const lSwing = walk ? Math.sin(time * 7 + phase) * 0.25 : 0;
    const rSwing = -lSwing;
    for (const [lx, sw] of [[-4.5, lSwing], [4.5, rSwing]] as [number, number][]) {
      ctx.save();
      ctx.translate(lx, 11);
      ctx.rotate(sw);
      ctx.fillStyle = pants;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(-2.5, 0, 5, 12, 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#2A201D';
      ctx.beginPath();
      ctx.ellipse(0, 13, 4.2, 2.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.25)';
      ctx.beginPath();
      ctx.ellipse(-1, 12.2, 1.8, 0.7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  ctx.translate(0, -bounce);

  // Back arm
  ctx.strokeStyle = shirtShade;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-8, -2);
  ctx.lineTo(-12, 7);
  ctx.stroke();
  ctx.fillStyle = SKIN;
  ctx.strokeStyle = SKIN_LINE;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(-12, 8, 2.7, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Torso with vertical gradient + shoulder highlight
  const tg = ctx.createLinearGradient(0, -6, 0, 13);
  tg.addColorStop(0, shirt);
  tg.addColorStop(1, shirtShade);
  ctx.fillStyle = tg;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(-9, -4);
  ctx.quadraticCurveTo(0, -7, 9, -4);
  ctx.lineTo(10.5, 12);
  ctx.quadraticCurveTo(0, 13.5, -10.5, 12);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Top-left shoulder highlight & right-side cel shade
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.beginPath();
  ctx.ellipse(-4.5, -3.5, 4, 1.5, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = shirtShade;
  ctx.globalAlpha = 0.3;
  ctx.beginPath();
  ctx.moveTo(3, -5);
  ctx.lineTo(9, -4);
  ctx.lineTo(10.5, 12);
  ctx.lineTo(2.5, 13);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;

  // Collar
  ctx.fillStyle = '#FFF8EC';
  ctx.beginPath();
  ctx.moveTo(-4.5, -6);
  ctx.lineTo(0, -2.5);
  ctx.lineTo(4.5, -6);
  ctx.closePath();
  ctx.fill();

  if (tie) {
    ctx.fillStyle = tie;
    ctx.beginPath();
    ctx.moveTo(-1.4, -3);
    ctx.lineTo(1.4, -3);
    ctx.lineTo(2, 5);
    ctx.lineTo(0, 8.5);
    ctx.lineTo(-2, 5);
    ctx.closePath();
    ctx.fill();
  }

  if (apron) {
    ctx.fillStyle = '#FFFDF8';
    ctx.strokeStyle = '#D8CEBE';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-7, -3);
    ctx.lineTo(7, -3);
    ctx.lineTo(9, 12.5);
    ctx.quadraticCurveTo(0, 13.5, -9, 12.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Front rigged arm
  ctx.save();
  ctx.translate(8.5, -2);
  ctx.rotate(armRot);
  ctx.strokeStyle = shirt;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(4, 9);
  ctx.stroke();
  ctx.fillStyle = SKIN;
  ctx.strokeStyle = SKIN_LINE;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(4, 10, 2.7, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  if (anim === 'cook') {
    ctx.save();
    ctx.translate(5, 8);
    ctx.rotate(0.4);
    ctx.strokeStyle = '#5C3D2E';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.lineTo(0, -8);
    ctx.stroke();
    ctx.fillStyle = '#C4CCD4';
    ctx.fillRect(-3, -12, 6, 4.5);
    ctx.restore();
  }
  ctx.restore();

  if (holdingTray) {
    drawTray(ctx, 11, 5, 0.9);
  }

  // Neck
  ctx.fillStyle = SKIN_SHADE;
  ctx.fillRect(-2.8, -9.5, 5.6, 5);

  // Ears
  ctx.fillStyle = SKIN_SHADE;
  ctx.strokeStyle = SKIN_LINE;
  ctx.lineWidth = 1.1;
  for (const ex of [-13, 13]) {
    ctx.beginPath();
    ctx.arc(ex, -14.5, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Head with radial skin shading
  const hg = ctx.createRadialGradient(-4, -20, 2, 0, -16.5, 14);
  hg.addColorStop(0, SKIN_HI);
  hg.addColorStop(0.55, SKIN);
  hg.addColorStop(1, SKIN_SHADE);
  ctx.fillStyle = hg;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.ellipse(0, -16.5, 12.5, 10.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Hair
  ctx.fillStyle = hair;
  ctx.strokeStyle = hairEdge;
  ctx.lineWidth = 1.3;
  if (hairStyle === 'round') {
    ctx.beginPath();
    ctx.arc(0, -17, 12.6, Math.PI, 0);
    ctx.quadraticCurveTo(0, -21, -12.6, -17);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(-2, -18, 9, Math.PI * 1.15, Math.PI * 1.65);
    ctx.stroke();
  } else if (hairStyle === 'bob') {
    ctx.beginPath();
    ctx.arc(0, -17, 13.2, Math.PI * 0.88, Math.PI * 0.12);
    ctx.lineTo(10, -8);
    ctx.quadraticCurveTo(0, -18, -10, -8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (hairStyle === 'spiky') {
    ctx.beginPath();
    ctx.moveTo(-12, -18);
    ctx.lineTo(-14, -27);
    ctx.lineTo(-7, -24);
    ctx.lineTo(-2, -31);
    ctx.lineTo(3, -25);
    ctx.lineTo(9, -30);
    ctx.lineTo(11, -22);
    ctx.lineTo(15, -24);
    ctx.lineTo(12, -18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (hairStyle === 'mohawk') {
    ctx.beginPath();
    ctx.moveTo(-4, -23);
    ctx.lineTo(-6, -34);
    ctx.lineTo(0, -28);
    ctx.lineTo(5, -34);
    ctx.lineTo(4, -23);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (hairStyle === 'bald') {
    ctx.beginPath();
    ctx.arc(-9, -18, 3.5, 0, Math.PI * 2);
    ctx.arc(9, -18, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Cheeks
  ctx.fillStyle = 'rgba(255,143,163,0.55)';
  ctx.beginPath();
  ctx.ellipse(-7.5, -11.5, 2.3, 1.2, 0, 0, Math.PI * 2);
  ctx.ellipse(7.5, -11.5, 2.3, 1.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Blinking eyes + catchlights
  if (blink) {
    ctx.strokeStyle = '#231917';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-6, -14.8);
    ctx.lineTo(-2.5, -14.8);
    ctx.moveTo(2.5, -14.8);
    ctx.lineTo(6, -14.8);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#231917';
    ctx.beginPath();
    ctx.ellipse(-4.3, -14.8, 1.9, 2.2, 0, 0, Math.PI * 2);
    ctx.ellipse(4.3, -14.8, 1.9, 2.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFF';
    ctx.beginPath();
    ctx.arc(-4.9, -15.5, 0.65, 0, Math.PI * 2);
    ctx.arc(3.7, -15.5, 0.65, 0, Math.PI * 2);
    ctx.fill();
  }

  // Brows
  ctx.strokeStyle = hairEdge;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  if (strike || mood < 30) {
    ctx.moveTo(-6.8, -19);
    ctx.lineTo(-2.2, -17.5);
    ctx.moveTo(6.8, -19);
    ctx.lineTo(2.2, -17.5);
  } else {
    ctx.moveTo(-6.5, -18.2);
    ctx.quadraticCurveTo(-4.3, -19.8, -2.2, -18.2);
    ctx.moveTo(2.2, -18.2);
    ctx.quadraticCurveTo(4.3, -19.8, 6.5, -18.2);
  }
  ctx.stroke();

  if (glasses) {
    ctx.strokeStyle = '#2980B9';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(-7.4, -17.4, 5.8, 4.8);
    ctx.strokeRect(1.6, -17.4, 5.8, 4.8);
  }

  // Mouth
  ctx.strokeStyle = SKIN_LINE;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  if (strike || mood < 30) {
    ctx.moveTo(-3.8, -7.8);
    ctx.quadraticCurveTo(0, -10.8, 3.8, -7.8);
  } else if (mood < 55) {
    ctx.moveTo(-3.5, -9);
    ctx.lineTo(3.5, -9);
  } else {
    ctx.moveTo(-4, -9.5);
    ctx.quadraticCurveTo(0, -6, 4, -9.5);
  }
  ctx.stroke();

  // Hats
  if (hat === 'chef') {
    ctx.fillStyle = '#FFFDF8';
    ctx.strokeStyle = '#C9BFA9';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-10, -23);
    ctx.bezierCurveTo(-14, -35, 14, -35, 10, -23);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#F4EFE4';
    ctx.fillRect(-10, -25, 20, 4.5);
  } else if (hat === 'visor') {
    ctx.fillStyle = '#D92B2B';
    ctx.beginPath();
    ctx.arc(0, -22, 10.5, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#FFD166';
    ctx.beginPath();
    ctx.moveTo(-12, -22);
    ctx.lineTo(13, -22);
    ctx.lineTo(9, -18.5);
    ctx.lineTo(-9, -18.5);
    ctx.closePath();
    ctx.fill();
  }

  // Strike sign
  if (strike) {
    const sw = Math.sin(time * 9) * 0.12;
    ctx.save();
    ctx.translate(17, -16);
    ctx.rotate(sw);
    ctx.strokeStyle = '#7A5230';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 20);
    ctx.stroke();
    ctx.fillStyle = '#FFF8EC';
    ctx.strokeStyle = '#D92626';
    ctx.lineWidth = 1.8;
    ctx.fillRect(-11, -11, 22, 13);
    ctx.strokeRect(-11, -11, 22, 13);
    ctx.fillStyle = '#D92626';
    ctx.font = 'bold 8.5px Fredoka, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('GREV', 0, -2);
    ctx.restore();
  }

  ctx.restore();
}

export function drawCow(
  ctx: CanvasRenderingContext2D,
  opts: { x: number; y: number; scale?: number; sick?: boolean; flip?: boolean; fatness?: number; time: number; seed?: number; active?: boolean }
) {
  const { x, y, scale = 1, sick = false, flip = false, fatness = 0.35, time, seed = 0, active = true } = opts;
  const fat = Math.max(0, Math.min(1, fatness));
  const coat = sick ? '#84AB56' : '#B58F32';
  const topHi = sick ? '#9EC26E' : '#CEA946';
  const shade = sick ? '#64853C' : '#8A6B1E';
  const line = sick ? '#4A6629' : '#634A12';
  const snout = sick ? '#D4B8C0' : '#FAD6D6';
  const ph = seed * 5.2;
  const tremble = sick && active ? Math.sin(time * 28 + ph) * 1.4 : 0;
  const tailAng = active ? Math.sin(time * 3.1 + ph) * 0.2 : 0;
  const headRot = !sick && active ? (Math.sin(time * 1.4 + ph) * 0.5 + 0.5) * -0.22 : 0;
  const breathe = active ? Math.sin(time * 2.2 + ph) * 0.45 : 0;
  const blink = ((time + seed * 3.7) % 4.2) > 4.06;

  ctx.save();
  ctx.translate(x + tremble, y);
  ctx.scale(flip ? -scale : scale, scale);

  ctx.fillStyle = 'rgba(31,18,14,0.18)';
  ctx.beginPath();
  ctx.ellipse(2, 19, 20 + fat * 5, 6.5 + fat * 1.2, 0, 0, Math.PI * 2);
  ctx.fill();

  if (sick) {
    ctx.fillStyle = 'rgba(255,43,43,0.22)';
    ctx.beginPath();
    ctx.ellipse(0, 4, 27, 19, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Back legs
  ctx.fillStyle = shade;
  ctx.strokeStyle = line;
  ctx.lineWidth = 1.2;
  for (const [lx, ly] of [[-9, 5], [10, 4]] as [number, number][]) {
    ctx.beginPath();
    ctx.roundRect(lx - 2, ly, 5, 13, 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#3B2B22';
    ctx.beginPath();
    ctx.ellipse(lx + 0.5, ly + 13, 2.8, 1.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = shade;
  }

  // Tail
  ctx.save();
  ctx.translate(20, -4);
  ctx.rotate(tailAng);
  ctx.strokeStyle = shade;
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(7, 4, 4, 12);
  ctx.stroke();
  ctx.fillStyle = line;
  ctx.beginPath();
  ctx.ellipse(4, 13.5, 2.6, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Body with 3D cylindrical gradient
  const rx = 17.5 + fat * 5.0;
  const ry = 11 + fat * 5.2 + breathe * 0.4;
  const cg = ctx.createLinearGradient(0, -14, 0, 14);
  cg.addColorStop(0, topHi);
  cg.addColorStop(0.55, coat);
  cg.addColorStop(1, shade);
  ctx.fillStyle = cg;
  ctx.strokeStyle = '#3E2A0E';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(2, -1 + fat * 1.2, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Highlight & cream spots
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.beginPath();
  ctx.ellipse(0, -8.5 - fat * 1.5, 10 + fat * 2.5, 3 + fat * 0.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,244,220,0.82)';
  ctx.beginPath();
  ctx.ellipse(5, -3.5, 5.2 + fat * 1.5, 3.2 + fat * 0.9, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(-7, 2.5, 3.6 + fat, 2.3 + fat * 0.5, -0.3, 0, Math.PI * 2);
  ctx.fill();

  // Front legs
  for (const [lx, ly] of [[-13, 4], [7, 5]] as [number, number][]) {
    ctx.fillStyle = coat;
    ctx.strokeStyle = line;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(lx - 2, ly, 5, 14, 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#3B2B22';
    ctx.beginPath();
    ctx.ellipse(lx + 0.5, ly + 14, 2.8, 1.4, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Rigged grazing head
  ctx.save();
  ctx.translate(-15, -5);
  ctx.rotate(headRot);

  // Ears with inner pink
  ctx.fillStyle = shade;
  ctx.strokeStyle = '#3E2A0E';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.ellipse(-7, -5, 6, 2.5, sick ? 0.45 : -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(9, -5, 6, 2.5, sick ? -0.45 : 0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = 'rgba(244, 168, 174, 0.72)';
  ctx.beginPath();
  ctx.ellipse(-7, -4.6, 3.3, 1.1, sick ? 0.45 : -0.35, 0, Math.PI * 2);
  ctx.ellipse(9, -4.6, 3.3, 1.1, sick ? -0.45 : 0.35, 0, Math.PI * 2);
  ctx.fill();

  // Horns
  ctx.fillStyle = '#FFFDF5';
  ctx.strokeStyle = '#C7B898';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(-4, -8);
  ctx.quadraticCurveTo(-9, -16, -2, -15);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(8, -8);
  ctx.quadraticCurveTo(13, -16, 6, -15);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Skull
  ctx.fillStyle = coat;
  ctx.strokeStyle = '#3E2A0E';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(-8, -12, 19, 17, 7);
  ctx.fill();
  ctx.stroke();

  // Gradient Snout with gloss
  const sg = ctx.createLinearGradient(0, 0, 0, 11);
  sg.addColorStop(0, '#FFE4E6');
  sg.addColorStop(1, snout);
  ctx.fillStyle = sg;
  ctx.strokeStyle = '#C79494';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(1.5, 5.5, 9, 5.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  ctx.beginPath();
  ctx.ellipse(-1, 3, 4, 1.3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#9E6A6A';
  ctx.beginPath();
  ctx.arc(-2, 5.5, 1.2, 0, Math.PI * 2);
  ctx.arc(5, 5.5, 1.2, 0, Math.PI * 2);
  ctx.fill();

  // Eyes
  if (sick) {
    ctx.strokeStyle = '#2B1B1A';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-4, -4);
    ctx.lineTo(-1, -1);
    ctx.moveTo(-1, -4);
    ctx.lineTo(-4, -1);
    ctx.moveTo(4, -4);
    ctx.lineTo(7, -1);
    ctx.moveTo(7, -4);
    ctx.lineTo(4, -1);
    ctx.stroke();
  } else if (blink) {
    ctx.strokeStyle = line;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-4.5, -2);
    ctx.lineTo(0, -2);
    ctx.moveTo(3, -2);
    ctx.lineTo(7.5, -2);
    ctx.stroke();
  } else {
    for (const ex of [-2.2, 5.4]) {
      ctx.fillStyle = '#FFF';
      ctx.beginPath();
      ctx.arc(ex, -2.2, 3.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1F1815';
      ctx.beginPath();
      ctx.arc(ex, -1.6, 1.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFF';
      ctx.beginPath();
      ctx.arc(ex - 0.5, -2.1, 0.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  if (sick) {
    const a = time * 4;
    ctx.fillStyle = '#FFD166';
    ctx.beginPath();
    ctx.arc(-15 + Math.cos(a) * 9, -27 + Math.sin(a) * 3, 2.2, 0, Math.PI * 2);
    ctx.arc(-15 + Math.cos(a + Math.PI) * 9, -27 + Math.sin(a + Math.PI) * 3, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFF8EC';
    ctx.strokeStyle = '#D92626';
    ctx.lineWidth = 1.4;
    ctx.fillRect(-24, -39, 18, 8);
    ctx.strokeRect(-24, -39, 18, 8);
    ctx.strokeStyle = '#D92626';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-18, -35);
    ctx.lineTo(-12, -35);
    ctx.moveTo(-15, -38);
    ctx.lineTo(-15, -32);
    ctx.stroke();
  }

  ctx.restore();
}

export function drawTractor(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number, time: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  ctx.beginPath();
  ctx.ellipse(0, 14, 22, 6.5, 0, 0, Math.PI * 2);
  ctx.fill();

  const bounce = Math.sin(time * 14) * 0.9;
  ctx.translate(0, bounce);

  // Orange plow harrow
  ctx.strokeStyle = '#E06224';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-21, 6);
  ctx.lineTo(-27, 13);
  ctx.moveTo(-17, 8);
  ctx.lineTo(-23, 15);
  ctx.moveTo(-23, 6);
  ctx.lineTo(-14, 6);
  ctx.stroke();

  // Exhaust
  ctx.fillStyle = '#4A4A4A';
  ctx.fillRect(9, -20, 3.5, 11);

  // Cab & hood with metallic red gradient + glass gloss
  const cabG = ctx.createLinearGradient(0, -19, 0, 4);
  cabG.addColorStop(0, '#FF5454');
  cabG.addColorStop(1, '#BD1F1F');
  ctx.fillStyle = cabG;
  ctx.strokeStyle = '#731212';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(-11, -19, 14, 14, 2.5);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#BFE9FF';
  ctx.fillRect(-8, -16, 8.5, 7);
  ctx.strokeStyle = 'rgba(255,255,255,0.7)';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(-7, -10);
  ctx.lineTo(-2, -15);
  ctx.stroke();

  ctx.fillStyle = cabG;
  ctx.strokeStyle = '#731212';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(-12, -7, 28, 10, 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#E4ECF2';
  ctx.fillRect(13, -4, 3, 6);
  ctx.strokeStyle = '#7D8B99';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(13.5, -2);
  ctx.lineTo(15.5, -2);
  ctx.moveTo(13.5, 0);
  ctx.lineTo(15.5, 0);
  ctx.stroke();

  // Rotating wheels
  for (const [wx, wy, wr] of [[-8, 6, 9], [12, 8.5, 5]] as [number, number, number][]) {
    ctx.save();
    ctx.translate(wx, wy);
    ctx.rotate(time * 6);
    ctx.fillStyle = '#2A2626';
    ctx.beginPath();
    ctx.arc(0, 0, wr, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#888';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-wr + 2, 0);
    ctx.lineTo(wr - 2, 0);
    ctx.moveTo(0, -wr + 2);
    ctx.lineTo(0, wr - 2);
    ctx.stroke();
    ctx.fillStyle = '#C4C4C4';
    ctx.beginPath();
    ctx.arc(0, 0, wr * 0.42, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}
