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
  hat?: 'chef' | 'visor' | 'straw' | 'none';
  overalls?: boolean;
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
    hair, hairEdge, hairStyle = 'round', hat = 'none', overalls = false,
    mood = 80, strike = false, glasses = false, sitting = false,
    anim = 'idle', holdingTray = false, seed = 0.3, time,
  } = o;

  const phase = seed * 6.28;
  const walk = anim === 'walk';
  const bounce = walk ? Math.abs(Math.sin(time * 7 + phase)) * 2.1 : Math.sin(time * 2.4 + phase) * 0.85;
  const armRot =
    anim === 'cook' ? Math.sin(time * 9 + phase) * 0.42
      : anim === 'serve' ? Math.sin(time * 6 + phase) * 0.3
        : anim === 'present' ? Math.sin(time * 3 + phase) * 0.38
          : Math.sin(time * 2 + phase) * 0.05;
  const blink = ((time + seed * 4.1) % 3.8) > 3.66;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Soft multi-layer ground shadow
  if (!sitting) {
    ctx.fillStyle = 'rgba(31,18,14,0.12)';
    ctx.beginPath();
    ctx.ellipse(0, 26, 14.5, 5.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(31,18,14,0.22)';
    ctx.beginPath();
    ctx.ellipse(0, 26, 10, 3.4, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Tailored trousers + rounded shoes with sole
  if (!sitting) {
    const lSwing = walk ? Math.sin(time * 7 + phase) * 0.24 : 0;
    const rSwing = -lSwing;
    for (const [lx, sw] of [[-4.4, lSwing], [4.4, rSwing]] as [number, number][]) {
      ctx.save();
      ctx.translate(lx, 11);
      ctx.rotate(sw);
      ctx.fillStyle = overalls ? '#355B8C' : pants;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(-2.7, 0, 5.4, 11.5, 2.2);
      ctx.fill();
      ctx.stroke();
      // Trouser cuff
      ctx.fillStyle = 'rgba(0,0,0,0.16)';
      ctx.fillRect(-2.4, 9.2, 4.8, 2);
      // Rounded shoe + sole + gloss
      ctx.fillStyle = '#2B201C';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(0.6, 13.2, 4.4, 2.4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.beginPath();
      ctx.ellipse(-0.4, 12.2, 1.8, 0.7, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  ctx.translate(0, -bounce);

  // Sculpted back sleeve & hand
  ctx.save();
  ctx.translate(-8.5, -2.5);
  ctx.rotate(-armRot * 0.45);
  ctx.fillStyle = shirtShade;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(0, -2.2);
  ctx.quadraticCurveTo(-5, 2, -4.5, 9.5);
  ctx.lineTo(-0.5, 10.2);
  ctx.quadraticCurveTo(0.8, 4, 1.5, 1.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = SKIN;
  ctx.strokeStyle = SKIN_LINE;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(-2.5, 11, 2.7, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Tailored sculpted torso
  const tg = ctx.createLinearGradient(0, -7, 0, 13.5);
  tg.addColorStop(0, shirt);
  tg.addColorStop(1, shirtShade);
  ctx.fillStyle = tg;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(-8.8, -4.5);
  ctx.bezierCurveTo(-4, -7.2, 4, -7.2, 8.8, -4.5);
  ctx.bezierCurveTo(10.6, 2, 10.8, 8, 10, 12.2);
  ctx.quadraticCurveTo(0, 14, -10, 12.2);
  ctx.bezierCurveTo(-10.8, 8, -10.6, 2, -8.8, -4.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Shoulder rim light + subtle fold shade
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.beginPath();
  ctx.ellipse(-4.2, -3.8, 4.2, 1.4, -0.2, 0, Math.PI * 2);
  ctx.fill();

  // Collar / lapels
  ctx.fillStyle = '#FFF8EC';
  ctx.strokeStyle = 'rgba(44,26,21,0.35)';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(-4.8, -6.2);
  ctx.lineTo(0, -2.2);
  ctx.lineTo(4.8, -6.2);
  ctx.lineTo(2.4, -7.1);
  ctx.lineTo(0, -4.4);
  ctx.lineTo(-2.4, -7.1);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Silk tie with sheen
  if (tie) {
    ctx.fillStyle = tie;
    ctx.strokeStyle = 'rgba(0,0,0,0.28)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(-1.6, -3.2);
    ctx.lineTo(1.6, -3.2);
    ctx.lineTo(2.2, 5.2);
    ctx.lineTo(0, 8.8);
    ctx.lineTo(-2.2, 5.2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.24)';
    ctx.fillRect(-0.8, -1.5, 0.9, 5);
  }

  // Denim overalls (for farmer)
  if (overalls) {
    const og = ctx.createLinearGradient(0, -3, 0, 13);
    og.addColorStop(0, '#4472AD');
    og.addColorStop(1, '#2D4F7A');
    ctx.fillStyle = og;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.1;
    // Bib & waist
    ctx.beginPath();
    ctx.roundRect(-6.5, -1, 13, 13.5, 2);
    ctx.fill();
    ctx.stroke();
    // Straps
    ctx.fillRect(-6.8, -5.5, 2.6, 5.5);
    ctx.strokeRect(-6.8, -5.5, 2.6, 5.5);
    ctx.fillRect(4.2, -5.5, 2.6, 5.5);
    ctx.strokeRect(4.2, -5.5, 2.6, 5.5);
    // Brass buttons
    ctx.fillStyle = '#FFD166';
    ctx.beginPath();
    ctx.arc(-5.5, -0.2, 1.1, 0, Math.PI * 2);
    ctx.arc(5.5, -0.2, 1.1, 0, Math.PI * 2);
    ctx.fill();
    // Front pocket
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 0.9;
    ctx.strokeRect(-3.4, 3.2, 6.8, 4.5);
  } else if (apron) {
    // Pleated white apron with neck strap, waist sash & pocket
    ctx.strokeStyle = '#E0D6C4';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-4.5, -5.5);
    ctx.lineTo(-6, -2);
    ctx.moveTo(4.5, -5.5);
    ctx.lineTo(6, -2);
    ctx.stroke();

    const ag = ctx.createLinearGradient(0, -3, 0, 13.5);
    ag.addColorStop(0, '#FFFFFF');
    ag.addColorStop(1, '#EDE5D5');
    ctx.fillStyle = ag;
    ctx.strokeStyle = '#BFB29B';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-6.8, -2.6);
    ctx.lineTo(6.8, -2.6);
    ctx.lineTo(9.2, 12.6);
    ctx.quadraticCurveTo(0, 14, -9.2, 12.6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Waist band & pocket
    ctx.strokeStyle = '#D5C9B4';
    ctx.beginPath();
    ctx.moveTo(-8, 3);
    ctx.lineTo(8, 3);
    ctx.stroke();
    ctx.strokeRect(-3.6, 5.2, 7.2, 4.2);
  }

  // Gold name-badge pin on uniformed staff/managers
  if (tie || apron) {
    ctx.fillStyle = '#FFD166';
    ctx.strokeStyle = '#8C5E14';
    ctx.lineWidth = 0.7;
    ctx.fillRect(3.2, -1.6, 3.6, 2);
    ctx.strokeRect(3.2, -1.6, 3.6, 2);
  }

  // Sculpted front sleeve & hand
  ctx.save();
  ctx.translate(8.5, -2.5);
  ctx.rotate(armRot);
  ctx.fillStyle = shirt;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-1, -2);
  ctx.quadraticCurveTo(5, 1.5, 4.8, 9);
  ctx.lineTo(0.8, 9.8);
  ctx.quadraticCurveTo(0, 4, -1.2, 1.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = SKIN;
  ctx.strokeStyle = SKIN_LINE;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(3, 10.6, 2.7, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  if (anim === 'cook') {
    ctx.save();
    ctx.translate(4, 8.5);
    ctx.rotate(0.38);
    ctx.strokeStyle = '#5C3D2E';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.lineTo(0, -8.5);
    ctx.stroke();
    ctx.fillStyle = '#D0D8E0';
    ctx.strokeStyle = '#6A7480';
    ctx.lineWidth = 0.9;
    ctx.fillRect(-3.2, -13, 6.4, 4.8);
    ctx.strokeRect(-3.2, -13, 6.4, 4.8);
    ctx.restore();
  }
  ctx.restore();

  if (holdingTray) {
    drawTray(ctx, 11.5, 5, 0.92);
  }

  // Neck + chin shadow
  ctx.fillStyle = SKIN_SHADE;
  ctx.fillRect(-3, -10, 6, 5.2);

  // Ears with inner fold
  for (const ex of [-12.6, 12.6]) {
    ctx.fillStyle = SKIN;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.ellipse(ex, -15, 2.8, 3.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = SKIN_SHADE;
    ctx.beginPath();
    ctx.arc(ex * 0.97, -15, 1.4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Sculpted chibi-indie head with multi-stop radial skin gradient
  const hg = ctx.createRadialGradient(-4, -21, 2, 0, -17, 14.5);
  hg.addColorStop(0, SKIN_HI);
  hg.addColorStop(0.55, SKIN);
  hg.addColorStop(1, SKIN_SHADE);
  ctx.fillStyle = hg;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.35;
  ctx.beginPath();
  ctx.moveTo(0, -28);
  ctx.bezierCurveTo(9, -28, 12.6, -23, 12.4, -15.5);
  ctx.bezierCurveTo(12.2, -9.2, 6.5, -5.8, 0, -5.8);
  ctx.bezierCurveTo(-6.5, -5.8, -12.2, -9.2, -12.4, -15.5);
  ctx.bezierCurveTo(-12.6, -23, -9, -28, 0, -28);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Layered sculpted hair
  ctx.fillStyle = hair;
  ctx.strokeStyle = hairEdge;
  ctx.lineWidth = 1.3;
  if (hairStyle === 'round') {
    ctx.beginPath();
    ctx.arc(0, -18, 12.9, Math.PI * 0.96, Math.PI * 0.04);
    ctx.quadraticCurveTo(8, -21, 3.5, -18.5);
    ctx.quadraticCurveTo(0, -22, -4.5, -18.2);
    ctx.quadraticCurveTo(-9, -21, -12.9, -18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.3)';
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.arc(-2, -19, 8.8, Math.PI * 1.15, Math.PI * 1.65);
    ctx.stroke();
  } else if (hairStyle === 'bob') {
    ctx.beginPath();
    ctx.arc(0, -18, 13.4, Math.PI * 0.85, Math.PI * 0.15);
    ctx.bezierCurveTo(13, -10, 10, -7, 8.5, -9.5);
    ctx.quadraticCurveTo(4, -18.5, 0, -18.5);
    ctx.quadraticCurveTo(-4, -18.5, -8.5, -9.5);
    ctx.bezierCurveTo(-10, -7, -13, -10, -13.4, -18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.32)';
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.arc(-2.5, -19.5, 9.2, Math.PI * 1.15, Math.PI * 1.65);
    ctx.stroke();
  } else if (hairStyle === 'spiky') {
    ctx.beginPath();
    ctx.moveTo(-12.2, -18.5);
    ctx.lineTo(-14.5, -27.5);
    ctx.lineTo(-7.2, -24.5);
    ctx.lineTo(-2.5, -32.2);
    ctx.lineTo(2.8, -25.5);
    ctx.lineTo(9.2, -31);
    ctx.lineTo(11.2, -22.5);
    ctx.lineTo(15.2, -24.5);
    ctx.lineTo(12.2, -18.5);
    ctx.quadraticCurveTo(0, -21, -12.2, -18.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (hairStyle === 'mohawk') {
    ctx.beginPath();
    ctx.moveTo(-4.2, -23.5);
    ctx.lineTo(-6.5, -35.5);
    ctx.lineTo(0, -29);
    ctx.lineTo(5.8, -35.5);
    ctx.lineTo(4.2, -23.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (hairStyle === 'bald') {
    ctx.beginPath();
    ctx.arc(-10, -18.5, 3.2, 0, Math.PI * 2);
    ctx.arc(10, -18.5, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.beginPath();
    ctx.ellipse(-4, -24.5, 3.5, 1.4, -0.3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft rosy cheeks + tiny gloss dot
  ctx.fillStyle = 'rgba(255, 130, 154, 0.52)';
  ctx.beginPath();
  ctx.ellipse(-7.4, -11.5, 2.5, 1.4, 0, 0, Math.PI * 2);
  ctx.ellipse(7.4, -11.5, 2.5, 1.4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Cute tiny nose curve
  ctx.strokeStyle = SKIN_LINE;
  ctx.lineWidth = 1.1;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, -12.8, 1.1, 0.2, Math.PI - 0.2);
  ctx.stroke();

  // Expressive large eyes with iris, sclera, lash line & double catchlights
  if (blink) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(-6.4, -15);
    ctx.quadraticCurveTo(-4.3, -13.6, -2.2, -15);
    ctx.moveTo(2.2, -15);
    ctx.quadraticCurveTo(4.3, -13.6, 6.4, -15);
    ctx.stroke();
  } else {
    for (const ex of [-4.4, 4.4]) {
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.ellipse(ex, -15.2, 2.5, 2.7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#2B1D19';
      ctx.beginPath();
      ctx.ellipse(ex, -15, 1.85, 2.15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(ex - 0.7, -15.8, 0.75, 0, Math.PI * 2);
      ctx.arc(ex + 0.6, -14.2, 0.35, 0, Math.PI * 2);
      ctx.fill();
      // Upper lash arc
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(ex, -15.2, 2.5, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
    }
  }

  // Expressive eyebrows
  ctx.strokeStyle = hairEdge;
  ctx.lineWidth = 1.35;
  ctx.beginPath();
  if (strike || mood < 30) {
    ctx.moveTo(-7, -19.5);
    ctx.lineTo(-2.2, -17.8);
    ctx.moveTo(7, -19.5);
    ctx.lineTo(2.2, -17.8);
  } else {
    ctx.moveTo(-6.8, -18.5);
    ctx.quadraticCurveTo(-4.4, -20.2, -2.1, -18.5);
    ctx.moveTo(2.1, -18.5);
    ctx.quadraticCurveTo(4.4, -20.2, 6.8, -18.5);
  }
  ctx.stroke();

  if (glasses) {
    ctx.strokeStyle = '#2980B9';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(-7.6, -18, 6.2, 5.2, 1.6);
    ctx.roundRect(1.4, -18, 6.2, 5.2, 1.6);
    ctx.moveTo(-1.4, -15.4);
    ctx.lineTo(1.4, -15.4);
    ctx.stroke();
  }

  // Expressive mouth
  ctx.strokeStyle = SKIN_LINE;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  if (strike || mood < 30) {
    ctx.moveTo(-3.6, -8.2);
    ctx.quadraticCurveTo(0, -10.8, 3.6, -8.2);
  } else if (mood < 55) {
    ctx.moveTo(-3.2, -9.2);
    ctx.lineTo(3.2, -9.2);
  } else {
    ctx.moveTo(-4, -9.8);
    ctx.quadraticCurveTo(0, -6.2, 4, -9.8);
  }
  ctx.stroke();

  // Hats
  if (hat === 'chef') {
    const cg = ctx.createLinearGradient(0, -36, 0, -22);
    cg.addColorStop(0, '#FFFFFF');
    cg.addColorStop(1, '#EFE8D8');
    ctx.fillStyle = cg;
    ctx.strokeStyle = '#BFB29B';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(-9.5, -24);
    ctx.bezierCurveTo(-15, -31, -8, -37, -3, -34);
    ctx.bezierCurveTo(-1, -38, 4, -38, 5, -34);
    ctx.bezierCurveTo(10, -37, 15, -30, 9.5, -24);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#F7F1E5';
    ctx.fillRect(-9.5, -25.5, 19, 4.2);
    ctx.strokeRect(-9.5, -25.5, 19, 4.2);
  } else if (hat === 'visor') {
    ctx.fillStyle = '#D92B2B';
    ctx.strokeStyle = '#8C1818';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(0, -22.5, 11, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFD166';
    ctx.beginPath();
    ctx.moveTo(-12.2, -22.5);
    ctx.quadraticCurveTo(0, -20.5, 13.2, -22.5);
    ctx.lineTo(9.5, -18.6);
    ctx.quadraticCurveTo(0, -17.5, -9.5, -18.6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (hat === 'straw') {
    const sg = ctx.createLinearGradient(0, -34, 0, -21);
    sg.addColorStop(0, '#FCE08B');
    sg.addColorStop(1, '#D6A438');
    // Wide curved straw brim
    ctx.fillStyle = sg;
    ctx.strokeStyle = '#8F6418';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.ellipse(0, -22.5, 17, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Crown
    ctx.beginPath();
    ctx.moveTo(-9.5, -23);
    ctx.quadraticCurveTo(-8, -33.5, 0, -33.5);
    ctx.quadraticCurveTo(8, -33.5, 9.5, -23);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Red hatband
    ctx.fillStyle = '#D92B2B';
    ctx.fillRect(-9.2, -25.5, 18.4, 2.8);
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
  const variant = Math.floor(Math.abs(seed * 10)) % 3;
  const coat = sick ? '#86AE55' : variant === 0 ? '#C79B46' : variant === 1 ? '#B57F38' : '#F4EAD7';
  const topHi = sick ? '#A4C970' : variant === 0 ? '#DFB662' : variant === 1 ? '#CF9A52' : '#FFFBF2';
  const shade = sick ? '#64853C' : variant === 0 ? '#916B22' : variant === 1 ? '#82551B' : '#D3C3A8';
  const patchColor = sick ? '#6D9242' : variant === 2 ? '#6E4526' : 'rgba(255, 246, 226, 0.85)';
  const line = sick ? '#445C24' : '#3E2A0E';
  const snout = sick ? '#D4B8C0' : '#F8C4C8';

  const ph = seed * 5.2;
  const tremble = sick && active ? Math.sin(time * 28 + ph) * 1.4 : 0;
  const tailAng = active ? Math.sin(time * 3.1 + ph) * 0.2 : 0;
  const headRot = !sick && active ? (Math.sin(time * 1.4 + ph) * 0.5 + 0.5) * -0.22 : 0;
  const breathe = active ? Math.sin(time * 2.2 + ph) * 0.45 : 0;
  const blink = ((time + seed * 3.7) % 4.2) > 4.06;

  ctx.save();
  ctx.translate(x + tremble, y);
  ctx.scale(flip ? -scale : scale, scale);

  // Soft multi-layer ground shadow
  ctx.fillStyle = 'rgba(31,18,14,0.14)';
  ctx.beginPath();
  ctx.ellipse(2, 19.5, 21 + fat * 5, 7 + fat * 1.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(31,18,14,0.18)';
  ctx.beginPath();
  ctx.ellipse(2, 19.5, 14 + fat * 3.5, 4.4 + fat * 0.8, 0, 0, Math.PI * 2);
  ctx.fill();

  if (sick) {
    ctx.fillStyle = 'rgba(255,43,43,0.22)';
    ctx.beginPath();
    ctx.ellipse(0, 4, 27, 19, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Back anatomical legs (darker shade) + cloven hooves
  for (const [lx, ly] of [[-9, 5], [10.5, 4]] as [number, number][]) {
    ctx.fillStyle = shade;
    ctx.strokeStyle = line;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(lx - 3.2, ly);
    ctx.quadraticCurveTo(lx - 2.6, ly + 7, lx - 2.2, ly + 13);
    ctx.lineTo(lx + 2.4, ly + 13);
    ctx.quadraticCurveTo(lx + 3, ly + 7, lx + 3.6, ly);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#2E1E16';
    ctx.beginPath();
    ctx.ellipse(lx + 0.2, ly + 13.5, 3, 1.6, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Flowing swishing tail + fluffy tip
  ctx.save();
  ctx.translate(19.5, -5);
  ctx.rotate(tailAng);
  ctx.strokeStyle = shade;
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(8, 3, 4.5, 12.5);
  ctx.stroke();
  ctx.fillStyle = variant === 2 ? '#5A381E' : line;
  ctx.beginPath();
  ctx.moveTo(4.5, 11.5);
  ctx.quadraticCurveTo(8.5, 14.5, 5, 18.5);
  ctx.quadraticCurveTo(1.5, 15, 4.5, 11.5);
  ctx.fill();
  ctx.restore();

  // Soft pink udder tucked underneath
  if (!sick) {
    ctx.fillStyle = '#F7B7C2';
    ctx.strokeStyle = '#C27E8C';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(7, 10.5 + fat * 2.5, 5.2, 3.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Sculpted cubic-Bézier cow body (withers, back curve, rump, expanding belly, connected neck)
  const bellyDrop = 10.5 + fat * 6.2 + breathe * 0.4;
  const backRise = -12.5 - fat * 2.2;
  const traceBody = () => {
    ctx.beginPath();
    ctx.moveTo(-16, -9);
    ctx.bezierCurveTo(-11, backRise - 2, -2, backRise, 9, backRise + 1);
    ctx.bezierCurveTo(19, backRise + 2, 22 + fat * 2, -4, 21 + fat * 2, 3);
    ctx.bezierCurveTo(20 + fat * 2, bellyDrop, 9, bellyDrop + 2, 1, bellyDrop + 1.5);
    ctx.bezierCurveTo(-9, bellyDrop + 1, -18, 9, -18.5, 1);
    ctx.bezierCurveTo(-19, -4, -18, -7.5, -16, -9);
    ctx.closePath();
  };

  traceBody();
  const cg = ctx.createLinearGradient(0, backRise, 0, bellyDrop);
  cg.addColorStop(0, topHi);
  cg.addColorStop(0.55, coat);
  cg.addColorStop(1, shade);
  ctx.fillStyle = cg;
  ctx.fill();

  // Clipped organic coat patches + sunlit highlight
  ctx.save();
  traceBody();
  ctx.clip();
  ctx.fillStyle = patchColor;
  ctx.beginPath();
  ctx.ellipse(5, -4, 6.2 + fat * 1.4, 4.2 + fat, 0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(-6, 3, 4.4 + fat, 3.2 + fat * 0.6, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(14, -7, 4.5, 3.5, 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.2)';
  ctx.beginPath();
  ctx.ellipse(0, backRise + 3, 12 + fat * 2, 3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  traceBody();
  ctx.strokeStyle = line;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Front anatomical legs + cloven hooves
  for (const [lx, ly] of [[-12.5, 4.5], [7, 5.5]] as [number, number][]) {
    ctx.fillStyle = coat;
    ctx.strokeStyle = line;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(lx - 3.3, ly);
    ctx.quadraticCurveTo(lx - 2.6, ly + 7, lx - 2.2, ly + 13.5);
    ctx.lineTo(lx + 2.4, ly + 13.5);
    ctx.quadraticCurveTo(lx + 3, ly + 7, lx + 3.6, ly);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#2E1E16';
    ctx.beginPath();
    ctx.ellipse(lx + 0.2, ly + 14, 3, 1.6, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Red leather collar & golden cowbell on healthy cows
  if (!sick) {
    ctx.strokeStyle = '#D92B2B';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-17, -6.5);
    ctx.quadraticCurveTo(-13.5, 1, -9, 4.5);
    ctx.stroke();
    ctx.save();
    ctx.translate(-12.5, 3);
    ctx.rotate(headRot * 0.7);
    ctx.fillStyle = '#FFD166';
    ctx.strokeStyle = '#8C5E14';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(-2.5, 0);
    ctx.lineTo(2.5, 0);
    ctx.lineTo(3.4, 4.5);
    ctx.lineTo(-3.4, 4.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Sculpted 3/4 illustrated grazing head
  ctx.save();
  ctx.translate(-15, -5.5);
  ctx.rotate(headRot);

  // Leaf-shaped ears with pink inner folds
  for (const [ex, rot] of [[-8.5, sick ? 0.5 : -0.32], [10.5, sick ? -0.5 : 0.32]] as [number, number][]) {
    ctx.save();
    ctx.translate(ex, -5.5);
    ctx.rotate(rot);
    ctx.fillStyle = shade;
    ctx.strokeStyle = line;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.ellipse(0, 0, 6.2, 2.7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(244, 168, 174, 0.78)';
    ctx.beginPath();
    ctx.ellipse(0, 0.4, 3.6, 1.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Curved ivory horns with base rings
  ctx.fillStyle = '#FFFDF5';
  ctx.strokeStyle = '#B8A682';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-4.5, -9.5);
  ctx.quadraticCurveTo(-10, -17.5, -2.5, -16);
  ctx.quadraticCurveTo(-5, -13, -2, -10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(7.5, -9.5);
  ctx.quadraticCurveTo(13, -17.5, 5.5, -16);
  ctx.quadraticCurveTo(8, -13, 5, -10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Pear-shaped brow & cheeks
  ctx.fillStyle = coat;
  ctx.strokeStyle = line;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(1.5, -12.5);
  ctx.bezierCurveTo(8.5, -12.5, 11.5, -7, 11, 0);
  ctx.bezierCurveTo(10.5, 5.5, 6, 7.5, 1.5, 7.5);
  ctx.bezierCurveTo(-3, 7.5, -7.5, 5.5, -8, 0);
  ctx.bezierCurveTo(-8.5, -7, -5.5, -12.5, 1.5, -12.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Fluffy forehead fur tuft
  ctx.fillStyle = topHi;
  ctx.beginPath();
  ctx.moveTo(-2, -12.5);
  ctx.quadraticCurveTo(0, -16, 1.5, -13);
  ctx.quadraticCurveTo(3.5, -16, 5, -12.5);
  ctx.closePath();
  ctx.fill();

  // Velvety gradient pink muzzle + gloss + teardrop nostrils + smile
  const sg = ctx.createLinearGradient(0, -0.5, 0, 11);
  sg.addColorStop(0, '#FFE4E8');
  sg.addColorStop(1, snout);
  ctx.fillStyle = sg;
  ctx.strokeStyle = '#B87C82';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(1.5, 5.5, 9.2, 5.6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.48)';
  ctx.beginPath();
  ctx.ellipse(-1, 2.8, 4.2, 1.3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8F5A5E';
  ctx.beginPath();
  ctx.ellipse(-2.2, 5.2, 1.3, 1.7, -0.3, 0, Math.PI * 2);
  ctx.ellipse(5.2, 5.2, 1.3, 1.7, 0.3, 0, Math.PI * 2);
  ctx.fill();
  if (!sick) {
    ctx.strokeStyle = '#9E6468';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(1.5, 7.2, 2.8, 0.25, Math.PI - 0.25);
    ctx.stroke();
  }

  // Expressive glossy eyes
  if (sick) {
    ctx.strokeStyle = '#2B1B1A';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-4, -4.5);
    ctx.lineTo(-1, -1.5);
    ctx.moveTo(-1, -4.5);
    ctx.lineTo(-4, -1.5);
    ctx.moveTo(4, -4.5);
    ctx.lineTo(7, -1.5);
    ctx.moveTo(7, -4.5);
    ctx.lineTo(4, -1.5);
    ctx.stroke();
  } else if (blink) {
    ctx.strokeStyle = line;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-4.8, -2.5);
    ctx.quadraticCurveTo(-2.4, -1.2, 0, -2.5);
    ctx.moveTo(3, -2.5);
    ctx.quadraticCurveTo(5.4, -1.2, 7.8, -2.5);
    ctx.stroke();
  } else {
    for (const ex of [-2.3, 5.5]) {
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.ellipse(ex, -2.5, 3.1, 3.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#2B1B12';
      ctx.beginPath();
      ctx.arc(ex, -2.1, 1.85, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(ex - 0.7, -2.9, 0.75, 0, Math.PI * 2);
      ctx.arc(ex + 0.6, -1.5, 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = line;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(ex, -2.5, 3.1, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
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
