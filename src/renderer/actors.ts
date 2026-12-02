const DEFAULT_SKIN = '#F5CEA8';

export interface PersonDrawOpts {
  x: number;
  y: number;
  scale?: number;
  shirt: string;
  shirtShade: string;
  pants?: string;
  apron?: boolean;
  tie?: string;
  striped?: boolean;
  skin?: string;
  hair: string;
  hairEdge: string;
  hairStyle?: 'round' | 'bob' | 'spiky' | 'mohawk' | 'bald';
  hat?: 'chef' | 'visor' | 'straw' | 'none';
  overalls?: boolean;
  pose?: 'front' | 'back' | 'typing' | 'floorSketch' | 'panic' | 'clipboard';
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
  // Bottom bun
  ctx.fillStyle = '#E09A48';
  ctx.beginPath();
  ctx.roundRect(-11, 3, 22, 5, 2.5);
  ctx.fill();
  // Patty
  ctx.fillStyle = '#6E371B';
  ctx.beginPath();
  ctx.roundRect(-12, -1, 24, 5, 2);
  ctx.fill();
  // Cheddar
  ctx.fillStyle = '#FFD147';
  ctx.beginPath();
  ctx.moveTo(-11, -1);
  ctx.lineTo(11, -1);
  ctx.lineTo(5, 3.5);
  ctx.lineTo(-5, 3.5);
  ctx.closePath();
  ctx.fill();
  // Lettuce + tomato
  ctx.fillStyle = '#68B844';
  ctx.fillRect(-12, -3.2, 24, 2.6);
  ctx.fillStyle = '#E63B2E';
  ctx.fillRect(-9, -4.5, 18, 1.8);
  // Top bun dome + sesame seeds
  ctx.fillStyle = '#F2AA54';
  ctx.beginPath();
  ctx.arc(0, -3.5, 11, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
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
  ctx.fillStyle = '#4F2411';
  ctx.beginPath();
  ctx.ellipse(0, 2, 11, 5.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7D4126';
  ctx.beginPath();
  ctx.ellipse(0, 0, 11, 5.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#5B2B15';
  ctx.fillRect(-6, -1.5, 4, 1.4);
  ctx.fillRect(1, -0.5, 5, 1.4);
  ctx.restore();
}

export function drawTray(ctx: CanvasRenderingContext2D, x: number, y: number, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  // White fast-food tray
  ctx.fillStyle = '#D0D6DC';
  ctx.beginPath();
  ctx.roundRect(-15, -2, 30, 8, 2.5);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.roundRect(-14, -4, 28, 7, 2);
  ctx.fill();
  // Burger
  drawBurgerMini(ctx, -6, -5, 0.45);
  // Red fries box + golden fries
  ctx.fillStyle = '#E02B2B';
  ctx.fillRect(0.5, -9, 7, 6);
  ctx.fillStyle = '#FFD447';
  for (let i = 0; i < 4; i++) ctx.fillRect(1.2 + i * 1.6, -12, 1.1, 3.5);
  // Red & white striped soda cup + straw
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(9, -12, 4.5, 9);
  ctx.fillStyle = '#E02B2B';
  ctx.fillRect(9, -9.5, 4.5, 4);
  ctx.strokeStyle = '#E02B2B';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(11.2, -12);
  ctx.lineTo(13.5, -16);
  ctx.stroke();
  ctx.restore();
}

export function drawPerson(ctx: CanvasRenderingContext2D, o: PersonDrawOpts) {
  const {
    x, y, scale = 1, shirt, shirtShade, pants = '#2D3A4A', apron = false, tie,
    striped = false, skin = DEFAULT_SKIN,
    hair, hairEdge, hairStyle = 'round', hat = 'none', overalls = false,
    pose = 'front', mood = 80, strike = false, glasses = false, sitting = false,
    anim = 'idle', holdingTray = false, seed = 0.3, time,
  } = o;

  const phase = seed * 6.28;
  const walk = anim === 'walk';
  const isPanic = pose === 'panic' || strike || mood < 30;
  const isBack = pose === 'back' || pose === 'typing';
  const isFloor = pose === 'floorSketch';
  const bounce = isFloor
    ? 0
    : walk
      ? Math.abs(Math.sin(time * 7 + phase)) * 2.2
      : isPanic
        ? Math.abs(Math.sin(time * 10 + phase)) * 1.4
        : Math.sin(time * 2.4 + phase) * 0.7;

  const armRot =
    anim === 'cook' ? Math.sin(time * 9 + phase) * 0.4
      : anim === 'serve' ? Math.sin(time * 6 + phase) * 0.3
        : anim === 'present' ? Math.sin(time * 3 + phase) * 0.38
          : Math.sin(time * 2 + phase) * 0.05;
  const blink = ((time + seed * 4.1) % 3.8) > 3.66;

  const breath = Math.sin(time * 2.8 + phase);
  const sqX = isFloor ? 1 : 1 + breath * 0.025;
  const sqY = isFloor ? 1 : 1 - breath * 0.025;
  const headTilt = isPanic
    ? Math.sin(time * 16 + phase) * 0.06
    : anim === 'present' || anim === 'cook'
      ? Math.sin(time * 2.3 + phase) * 0.045
      : Math.sin(time * 1.4 + phase) * 0.025;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale * sqX, scale * sqY);

  // Soft lineless ground shadow
  if (!sitting) {
    ctx.fillStyle = 'rgba(28, 18, 12, 0.16)';
    ctx.beginPath();
    ctx.ellipse(0, isFloor ? 17 : 25, isFloor ? 15 : 12, 4.2, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Cute pointed triangular peg legs (lineless, no chunky shoes)
  if (!sitting && !isFloor) {
    const lSwing = walk ? Math.sin(time * 7 + phase) * 0.28 : 0;
    const rSwing = -lSwing;
    for (const [lx, sw] of [[-4, lSwing], [4, rSwing]] as [number, number][]) {
      ctx.save();
      ctx.translate(lx, 10.5);
      ctx.rotate(sw);
      ctx.fillStyle = overalls ? '#325C94' : pants;
      ctx.beginPath();
      ctx.moveTo(-2.8, 0);
      ctx.lineTo(2.8, 0);
      ctx.lineTo(0.8, 13);
      ctx.lineTo(-0.8, 13);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  } else if (isFloor) {
    // Cross-legged sitting pose
    ctx.fillStyle = pants;
    ctx.beginPath();
    ctx.ellipse(-5.5, 13, 6.5, 3, -0.2, 0, Math.PI * 2);
    ctx.ellipse(5.5, 13, 6.5, 3, 0.2, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.translate(0, -bounce + (isFloor ? 3 : 0));

  // Back arm
  if (isPanic && !isBack && !isFloor) {
    // Both arms raised high beside head in panic!
    const w = Math.sin(time * 12 + phase) * 0.14;
    for (const [ax, dir] of [[-9.5, -1], [9.5, 1]] as [number, number][]) {
      ctx.save();
      ctx.translate(ax, -3);
      ctx.rotate(dir * (0.55 + w));
      ctx.fillStyle = dir < 0 ? shirtShade : shirt;
      ctx.beginPath();
      ctx.roundRect(-2.4, -12, 4.8, 12, 2.4);
      ctx.fill();
      ctx.fillStyle = skin;
      ctx.beginPath();
      ctx.arc(0, -13, 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  } else if (pose === 'typing') {
    for (const ax of [-8.5, 8.5]) {
      ctx.fillStyle = shirtShade;
      ctx.beginPath();
      ctx.roundRect(ax - 2.2, -3, 4.4, 9, 2.2);
      ctx.fill();
      ctx.fillStyle = skin;
      ctx.beginPath();
      ctx.arc(ax, 6.5, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (isFloor) {
    // Sketching arm moving over white paper pad
    const sk = Math.sin(time * 8 + phase) * 1.6;
    ctx.fillStyle = shirtShade;
    ctx.beginPath();
    ctx.roundRect(-10, -2, 4.5, 9, 2.2);
    ctx.fill();
    ctx.fillStyle = shirt;
    ctx.beginPath();
    ctx.roundRect(6, -2, 4.5, 9, 2.2);
    ctx.fill();
    ctx.fillStyle = skin;
    ctx.beginPath();
    ctx.arc(-8, 7.5, 2.5, 0, Math.PI * 2);
    ctx.arc(7.5 + sk, 7.5, 2.5, 0, Math.PI * 2);
    ctx.fill();
    // White sketchpad on floor
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(-8, 8);
    ctx.lineTo(11, 5);
    ctx.lineTo(14, 14);
    ctx.lineTo(-5, 17);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#32363B';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-1, 10);
    ctx.quadraticCurveTo(3, 8, 6 + sk * 0.5, 11);
    ctx.stroke();
  } else {
    ctx.save();
    ctx.translate(-8.5, -2);
    ctx.rotate(-armRot * 0.45);
    ctx.fillStyle = shirtShade;
    ctx.beginPath();
    ctx.roundRect(-2.4, 0, 4.8, 10, 2.4);
    ctx.fill();
    ctx.fillStyle = skin;
    ctx.beginPath();
    ctx.arc(0, 10.5, 2.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Tapered lineless torso
  ctx.fillStyle = shirt;
  ctx.beginPath();
  ctx.moveTo(-8.5, -5);
  ctx.quadraticCurveTo(0, -7, 8.5, -5);
  ctx.lineTo(9.8, 11.5);
  ctx.quadraticCurveTo(0, 13.5, -9.8, 11.5);
  ctx.closePath();
  ctx.fill();

  // Horizontal red-and-white stripes (cashier uniform)
  if (striped) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-8.5, -5);
    ctx.quadraticCurveTo(0, -7, 8.5, -5);
    ctx.lineTo(9.8, 11.5);
    ctx.quadraticCurveTo(0, 13.5, -9.8, 11.5);
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = '#FFFFFF';
    for (const sy of [-2, 3, 8]) ctx.fillRect(-11, sy, 22, 2.5);
    ctx.restore();
  }

  // Subtle right-side torso shade
  ctx.fillStyle = shirtShade;
  ctx.globalAlpha = 0.26;
  ctx.beginPath();
  ctx.moveTo(2.5, -5.5);
  ctx.lineTo(8.5, -5);
  ctx.lineTo(9.8, 11.5);
  ctx.lineTo(2, 12.8);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;

  // Collar + tie
  if (!isBack && !overalls) {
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
      ctx.moveTo(-1.5, -3);
      ctx.lineTo(1.5, -3);
      ctx.lineTo(2, 5);
      ctx.lineTo(0, 8.5);
      ctx.lineTo(-2, 5);
      ctx.closePath();
      ctx.fill();
    }
  }

  // Overalls or Apron
  if (overalls) {
    ctx.fillStyle = '#325C94';
    ctx.beginPath();
    ctx.roundRect(-6.5, -1, 13, 12.8, 2);
    ctx.fill();
    ctx.fillRect(-6.8, -5.5, 2.6, 5.5);
    ctx.fillRect(4.2, -5.5, 2.6, 5.5);
    ctx.fillStyle = '#FFD166';
    ctx.beginPath();
    ctx.arc(-5.5, -0.2, 1.1, 0, Math.PI * 2);
    ctx.arc(5.5, -0.2, 1.1, 0, Math.PI * 2);
    ctx.fill();
  } else if (apron && !isBack) {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(-6.8, -3);
    ctx.lineTo(6.8, -3);
    ctx.lineTo(9.2, 12.2);
    ctx.quadraticCurveTo(0, 13.6, -9.2, 12.2);
    ctx.closePath();
    ctx.fill();
  }

  // Gold name-badge pin
  if ((tie || apron) && !isBack) {
    ctx.fillStyle = '#FFD166';
    ctx.fillRect(3.2, -1.6, 3.6, 1.9);
  }

  // Front arm (when not panic/typing/floorSketch)
  if (!isPanic && pose !== 'typing' && !isFloor) {
    ctx.save();
    ctx.translate(8.5, -2);
    ctx.rotate(armRot);
    ctx.fillStyle = shirt;
    ctx.beginPath();
    ctx.roundRect(-2.4, 0, 4.8, 9.5, 2.4);
    ctx.fill();
    ctx.fillStyle = skin;
    ctx.beginPath();
    ctx.arc(0, 10.2, 2.6, 0, Math.PI * 2);
    ctx.fill();
    if (pose === 'clipboard') {
      // Wooden clipboard with checklist paper
      ctx.fillStyle = '#8C5828';
      ctx.beginPath();
      ctx.roundRect(-3.5, 6, 9, 11, 1.5);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(-2, 7.5, 6, 8);
      ctx.fillStyle = '#C4CCD4';
      ctx.fillRect(-0.5, 5.5, 3, 2);
    } else if (anim === 'cook') {
      ctx.fillStyle = '#4A3222';
      ctx.fillRect(-1, 8, 2, 7);
      ctx.fillStyle = '#D8E0E8';
      ctx.fillRect(-2.5, 14, 5, 3.5);
    }
    ctx.restore();
  }

  if (holdingTray) {
    drawTray(ctx, 13, 4, 0.92);
  }

  // Head & hair & face with subtle tilt/nod
  ctx.save();
  ctx.translate(0, -10);
  ctx.rotate(headTilt);
  ctx.translate(0, 10);

  // Big circular ears
  ctx.fillStyle = skin;
  for (const ex of [-15.5, 15.5]) {
    ctx.beginPath();
    ctx.arc(ex, -14.5, 4.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Iconic wide horizontal oval head (lineless!)
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(0, -16.5, 16.5, 11.8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Animated blue flying sweat droplets when panicking
  if (isPanic && !isBack) {
    const sw = (time * 2.4 + seed) % 1;
    ctx.fillStyle = `rgba(80, 185, 255, ${(1 - sw).toFixed(2)})`;
    ctx.beginPath();
    ctx.ellipse(-18 - sw * 6, -24 - sw * 5, 2.1, 3.2, -0.5, 0, Math.PI * 2);
    ctx.ellipse(18 + sw * 6, -23 - sw * 5, 2.1, 3.2, 0.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Hair
  ctx.fillStyle = hair;
  if (isBack) {
    // Full back-of-head hair coverage
    if (hairStyle === 'spiky') {
      ctx.beginPath();
      ctx.ellipse(0, -17.5, 16.8, 12.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-15, -21);
      ctx.lineTo(-18, -32);
      ctx.lineTo(-8, -28);
      ctx.lineTo(-1, -37);
      ctx.lineTo(5, -29);
      ctx.lineTo(13, -34);
      ctx.lineTo(14, -24);
      ctx.lineTo(18, -25);
      ctx.lineTo(15, -18);
      ctx.closePath();
      ctx.fill();
    } else if (hairStyle === 'bald') {
      ctx.beginPath();
      ctx.arc(0, -16.5, 16, 0, Math.PI);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.ellipse(0, -17, 16.8, 12.2, 0, 0, Math.PI * 2);
      ctx.fill();
      if (hairStyle === 'bob') {
        ctx.fillRect(-15, -17, 30, 10);
      }
    }
  } else if (hairStyle === 'round') {
    ctx.beginPath();
    ctx.arc(0, -17.5, 16.6, Math.PI * 0.98, Math.PI * 0.02);
    ctx.quadraticCurveTo(6, -22, 0, -19.5);
    ctx.quadraticCurveTo(-6, -22, -16.6, -17.5);
    ctx.closePath();
    ctx.fill();
  } else if (hairStyle === 'bob') {
    ctx.beginPath();
    ctx.arc(0, -17.5, 17, Math.PI * 0.85, Math.PI * 0.15);
    ctx.lineTo(14.5, -7);
    ctx.quadraticCurveTo(6, -19, 0, -19);
    ctx.quadraticCurveTo(-6, -19, -14.5, -7);
    ctx.closePath();
    ctx.fill();
  } else if (hairStyle === 'spiky') {
    ctx.beginPath();
    ctx.moveTo(-15.5, -19);
    ctx.lineTo(-19, -31);
    ctx.lineTo(-9, -27);
    ctx.lineTo(-2, -37);
    ctx.lineTo(5, -28);
    ctx.lineTo(13, -34);
    ctx.lineTo(15, -23);
    ctx.lineTo(19, -24);
    ctx.lineTo(15.5, -19);
    ctx.quadraticCurveTo(0, -22, -15.5, -19);
    ctx.closePath();
    ctx.fill();
  } else if (hairStyle === 'mohawk') {
    ctx.beginPath();
    ctx.moveTo(-5, -24);
    ctx.lineTo(-8, -38);
    ctx.lineTo(-1, -30);
    ctx.lineTo(4, -39);
    ctx.lineTo(6, -29);
    ctx.lineTo(10, -35);
    ctx.lineTo(6, -24);
    ctx.closePath();
    ctx.fill();
  } else if (hairStyle === 'bald') {
    ctx.beginPath();
    ctx.arc(-13.5, -19, 4, 0, Math.PI * 2);
    ctx.arc(13.5, -19, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Facial features (only when facing camera)
  if (!isBack) {
    // Crisp pure-black dot eyes (Molleindustria style)
    if (blink) {
      ctx.strokeStyle = '#181412';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-7.5, -15.5);
      ctx.lineTo(-3.5, -15.5);
      ctx.moveTo(3.5, -15.5);
      ctx.lineTo(7.5, -15.5);
      ctx.stroke();
    } else {
      ctx.fillStyle = '#181412';
      ctx.beginPath();
      ctx.arc(-5.5, -15.5, 1.9, 0, Math.PI * 2);
      ctx.arc(5.5, -15.5, 1.9, 0, Math.PI * 2);
      ctx.fill();
    }

    // Bold bright blue glasses (PR rep)
    if (glasses) {
      ctx.strokeStyle = '#2078D8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-9.2, -18.5, 7.2, 5.5, 1.8);
      ctx.roundRect(2, -18.5, 7.2, 5.5, 1.8);
      ctx.moveTo(-2, -15.8);
      ctx.lineTo(2, -15.8);
      ctx.stroke();
    }

    // Expressive mouth: wide dark half-circle smile, neutral line, or solid black "o" gasp
    if (isPanic) {
      ctx.fillStyle = '#181412';
      ctx.beginPath();
      ctx.ellipse(0, -9.2, 3.2, 3.6, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (mood < 55) {
      ctx.strokeStyle = '#181412';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-4, -9.5);
      ctx.lineTo(4, -9.5);
      ctx.stroke();
    } else {
      ctx.fillStyle = '#181412';
      ctx.beginPath();
      ctx.arc(0, -10.5, 5.2, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
    }
  }

  // Hats (lineless)
  if (hat === 'chef') {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(0, -29, 13.5, 7.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#E6E9ED';
    ctx.fillRect(-11.5, -26, 23, 4.5);
  } else if (hat === 'visor') {
    ctx.fillStyle = '#B81C1C';
    ctx.beginPath();
    ctx.arc(0, -22, 13, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#D92626';
    ctx.beginPath();
    ctx.ellipse(0, -21.5, 15.5, 3.8, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (hat === 'straw') {
    ctx.fillStyle = '#E8BE52';
    ctx.beginPath();
    ctx.ellipse(0, -22.5, 19, 4.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#F5CF6B';
    ctx.beginPath();
    ctx.arc(0, -23.5, 10.5, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#D92B2B';
    ctx.fillRect(-10.2, -25.5, 20.4, 2.5);
  }

  // Strike sign
  if (strike) {
    const sw = Math.sin(time * 9) * 0.12;
    ctx.save();
    ctx.translate(19, -16);
    ctx.rotate(sw);
    ctx.fillStyle = '#7A5230';
    ctx.fillRect(-1.2, 0, 2.4, 20);
    ctx.fillStyle = '#FFF8EC';
    ctx.fillRect(-12, -12, 24, 13);
    ctx.fillStyle = '#D92626';
    ctx.font = 'bold 8.5px Fredoka, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('GREV', 0, -2.5);
    ctx.restore();
  }

  ctx.restore(); // end headTilt
  ctx.restore();
}

export function drawCow(
  ctx: CanvasRenderingContext2D,
  opts: { x: number; y: number; scale?: number; sick?: boolean; flip?: boolean; fatness?: number; time: number; seed?: number; active?: boolean }
) {
  const { x, y, scale = 1, sick = false, flip = false, fatness = 0.35, time, seed = 0, active = true } = opts;
  const fat = Math.max(0, Math.min(1, fatness));
  const variant = Math.floor(Math.abs(seed * 10)) % 3;
  // Smoothly shifts toward olive-gold as cows fatten up
  const coat = sick
    ? '#86AE55'
    : fat > 0.6
      ? '#C6A044'
      : variant === 0
        ? '#B8893A'
        : variant === 1
          ? '#A87434'
          : '#EFE2CB';
  const topHi = sick ? '#A4C970' : variant === 2 ? '#FFFBF2' : '#D9B15E';
  const shade = sick ? '#64853C' : variant === 2 ? '#CBBBA0' : '#8A6320';
  const patchColor = sick ? '#6D9242' : variant === 2 ? '#7A4B2A' : 'rgba(255, 244, 222, 0.82)';
  const snout = sick ? '#D4B8C0' : '#F8C4C8';

  const ph = seed * 5.2;
  const tremble = sick && active ? Math.sin(time * 28 + ph) * 1.4 : 0;
  const tailAng = active ? Math.sin(time * 3.1 + ph) * 0.24 + Math.sin(time * 6.2 + ph) * 0.06 : 0;
  const grazePhase = !sick && active ? Math.sin(time * 1.3 + ph) * 0.5 + 0.5 : 0;
  const headRot = grazePhase * -0.22;
  const chew = !sick && active && grazePhase > 0.4 ? Math.sin(time * 9 + ph) * 0.9 : 0;
  const earTwitch = !sick && active && ((time + seed * 2.3) % 3.4) > 3.18 ? Math.sin(time * 26) * 0.22 : 0;
  const breathe = active ? Math.sin(time * 2.2 + ph) * 0.45 : 0;
  const cowSqX = active ? 1 + Math.sin(time * 2.2 + ph) * 0.018 : 1;
  const cowSqY = active ? 1 - Math.sin(time * 2.2 + ph) * 0.018 : 1;
  const blink = ((time + seed * 3.7) % 4.2) > 4.06;

  ctx.save();
  ctx.translate(x + tremble, y);
  ctx.scale((flip ? -scale : scale) * cowSqX, scale * cowSqY);

  // Soft lineless ground shadow
  ctx.fillStyle = 'rgba(28, 18, 12, 0.16)';
  ctx.beginPath();
  ctx.ellipse(2, 19, 21 + fat * 5, 6.5 + fat * 1.2, 0, 0, Math.PI * 2);
  ctx.fill();

  if (sick) {
    ctx.fillStyle = 'rgba(255,43,43,0.22)';
    ctx.beginPath();
    ctx.ellipse(0, 4, 27, 19, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Back lineless legs
  for (const [lx, ly] of [[-9, 5], [10.5, 4]] as [number, number][]) {
    ctx.fillStyle = shade;
    ctx.beginPath();
    ctx.moveTo(lx - 3.2, ly);
    ctx.lineTo(lx + 3.4, ly);
    ctx.lineTo(lx + 2.2, ly + 13.5);
    ctx.lineTo(lx - 2.2, ly + 13.5);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#2E1E16';
    ctx.beginPath();
    ctx.ellipse(lx, ly + 13.8, 2.8, 1.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Swishing tail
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
  ctx.fillStyle = variant === 2 ? '#5A381E' : shade;
  ctx.beginPath();
  ctx.ellipse(4.5, 14, 2.5, 3.8, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Chunky organic lineless cow body
  const bellyDrop = 10.5 + fat * 6.5 + breathe * 0.4;
  const backRise = -12 - fat * 2.5;
  const traceBody = () => {
    ctx.beginPath();
    ctx.moveTo(-16, -9);
    ctx.bezierCurveTo(-11, backRise - 2, -2, backRise, 9, backRise + 1);
    ctx.bezierCurveTo(19, backRise + 2, 22 + fat * 2.5, -4, 21 + fat * 2.5, 3);
    ctx.bezierCurveTo(20 + fat * 2.5, bellyDrop, 9, bellyDrop + 2, 1, bellyDrop + 1.5);
    ctx.bezierCurveTo(-9, bellyDrop + 1, -18, 9, -18.5, 1);
    ctx.bezierCurveTo(-19, -4, -18, -7.5, -16, -9);
    ctx.closePath();
  };

  traceBody();
  ctx.fillStyle = coat;
  ctx.fill();

  // Clipped organic coat patches + sunlit top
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
  ctx.fillStyle = topHi;
  ctx.globalAlpha = 0.35;
  ctx.beginPath();
  ctx.ellipse(0, backRise + 3, 14 + fat * 2, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Front lineless legs
  for (const [lx, ly] of [[-12.5, 4.5], [7, 5.5]] as [number, number][]) {
    ctx.fillStyle = coat;
    ctx.beginPath();
    ctx.moveTo(lx - 3.3, ly);
    ctx.lineTo(lx + 3.5, ly);
    ctx.lineTo(lx + 2.2, ly + 13.5);
    ctx.lineTo(lx - 2.2, ly + 13.5);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#2E1E16';
    ctx.beginPath();
    ctx.ellipse(lx, ly + 14, 2.8, 1.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Sculpted lineless grazing head
  ctx.save();
  ctx.translate(-15, -5.5);
  ctx.rotate(headRot);

  // Soft ears with periodic twitch
  for (const [ex, rot] of [[-8.5, (sick ? 0.5 : -0.32) + earTwitch], [10.5, (sick ? -0.5 : 0.32) - earTwitch]] as [number, number][]) {
    ctx.save();
    ctx.translate(ex, -5.5);
    ctx.rotate(rot);
    ctx.fillStyle = shade;
    ctx.beginPath();
    ctx.ellipse(0, 0, 6.4, 2.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(244, 168, 174, 0.72)';
    ctx.beginPath();
    ctx.ellipse(0, 0.4, 3.6, 1.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Cream horns
  ctx.fillStyle = '#FFFDF5';
  ctx.beginPath();
  ctx.moveTo(-4.5, -9.5);
  ctx.quadraticCurveTo(-10, -17.5, -2.5, -16);
  ctx.quadraticCurveTo(-5, -13, -2, -10);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(7.5, -9.5);
  ctx.quadraticCurveTo(13, -17.5, 5.5, -16);
  ctx.quadraticCurveTo(8, -13, 5, -10);
  ctx.closePath();
  ctx.fill();

  // Head silhouette
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.ellipse(1.5, -2.5, 10.2, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  // Velvety pink muzzle with rhythmic chewing motion
  ctx.fillStyle = snout;
  ctx.beginPath();
  ctx.ellipse(1.5, 5.5 + chew * 0.6, 9.2, 5.6 + chew * 0.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#9E6468';
  ctx.beginPath();
  ctx.arc(-2.2, 5.4, 1.2, 0, Math.PI * 2);
  ctx.arc(5.2, 5.4, 1.2, 0, Math.PI * 2);
  ctx.fill();

  // Expressive eyes (drooping half-closed eyelids when fattened!)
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
    ctx.strokeStyle = '#2B1B1A';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-4.8, -2.5);
    ctx.lineTo(0, -2.5);
    ctx.moveTo(3, -2.5);
    ctx.lineTo(7.8, -2.5);
    ctx.stroke();
  } else {
    for (const ex of [-2.3, 5.5]) {
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(ex, -2.4, 3.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#181412';
      ctx.beginPath();
      ctx.arc(ex, -2.1, 1.6, 0, Math.PI * 2);
      ctx.fill();
      if (fat > 0.55) {
        // Half-closed sleepy/bloated eyelid like original feedlot cows
        ctx.fillStyle = coat;
        ctx.beginPath();
        ctx.arc(ex, -2.4, 3.3, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
      }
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
    ctx.fillRect(-24, -39, 18, 8);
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

  ctx.fillStyle = '#4A4A4A';
  ctx.fillRect(9, -20, 3.5, 11);

  ctx.fillStyle = '#D92B2B';
  ctx.beginPath();
  ctx.roundRect(-11, -19, 14, 14, 2.5);
  ctx.fill();
  ctx.fillStyle = '#BFE9FF';
  ctx.fillRect(-8, -16, 8.5, 7);

  ctx.fillStyle = '#E63939';
  ctx.beginPath();
  ctx.roundRect(-12, -7, 28, 10, 2);
  ctx.fill();
  ctx.fillStyle = '#E4ECF2';
  ctx.fillRect(13, -4, 3, 6);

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
