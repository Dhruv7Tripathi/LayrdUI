'use client';

import { useRef, useEffect, useState, useCallback } from 'react';

// ─── Constants ────────────────────────────────────────────────────────────────
const W = 800;
const H = 280;
const GROUND_Y = H - 55;
const TREX_X = 90;
const TREX_W = 38;
const TREX_H = 46;
const GRAVITY = 0.55;
const JUMP_V = -13.5;
const BASE_SPEED = 5;

// ─── Types ────────────────────────────────────────────────────────────────────
type Phase = 'idle' | 'running' | 'dead';

interface Obstacle {
  x: number;
  y: number;
  w: number;
  h: number;
  type: 'cactus' | 'bird';
  bwing?: number;
  clustered?: boolean;
}

interface Cloud {
  x: number;
  y: number;
  w: number;
  speed: number;
}

interface Dust {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  size: number;
}

interface Star {
  x: number;
  y: number;
  r: number;
  flicker: number;
}

interface GameState {
  phase: Phase;
  trexY: number;
  velY: number;
  jumpsLeft: number;
  obstacles: Obstacle[];
  clouds: Cloud[];
  stars: Star[];
  score: number;
  speed: number;
  spawnTimer: number;
  spawnInterval: number;
  groundOffset: number;
  legToggle: number;
  legTimer: number;
  deathFlash: number;
  dust: Dust[];
  shakeX: number;
  shakeY: number;
  shakeTimer: number;
  milestone: number;
  milestoneAlpha: number;
  nightMode: boolean;
  skyTransition: number; // 0 = day, 1 = night
  trexBlink: number;
  blinkTimer: number;
  invincible: number;
}

// ─── Colour themes ────────────────────────────────────────────────────────────
const DAY = {
  sky: '#e8f4fd',
  groundLine: '#1a1a2e',
  groundDash: '#b0bec5',
  trex: '#1a1a2e',
  trexEye: '#fff',
  trexPupil: '#1a1a2e',
  cloud: '#cfd8dc',
  obstacle: '#2e7d32',
  obstacleShade: '#4caf50',
  bird: '#546e7a',
  scoreText: '#1a1a2e',
  dust: '#90a4ae',
  accent: '#6c63ff',
  groundFill: '#f5f5f5',
};

const NIGHT = {
  sky: '#0d1117',
  groundLine: '#e0e0e0',
  groundDash: '#37474f',
  trex: '#e0e0e0',
  trexEye: '#0d1117',
  trexPupil: '#e0e0e0',
  cloud: '#1e2a38',
  obstacle: '#1b5e20',
  obstacleShade: '#388e3c',
  bird: '#b0bec5',
  scoreText: '#e0e0e0',
  dust: '#546e7a',
  accent: '#a78bfa',
  groundFill: '#161b22',
};

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function lerpColor(c1: string, c2: string, t: number): string {
  const h2d = (h: string) => parseInt(h, 16);
  const r1 = h2d(c1.slice(1, 3)), g1 = h2d(c1.slice(3, 5)), b1 = h2d(c1.slice(5, 7));
  const r2 = h2d(c2.slice(1, 3)), g2 = h2d(c2.slice(3, 5)), b2 = h2d(c2.slice(5, 7));
  const r = Math.round(lerp(r1, r2, t));
  const g = Math.round(lerp(g1, g2, t));
  const b = Math.round(lerp(b1, b2, t));
  return `rgb(${r},${g},${b})`;
}

// ─── Component ────────────────────────────────────────────────────────────────
export function TRexGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<GameState>(initState());
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef(0);

  const [uiScore, setUiScore] = useState(0);
  const [uiHi, setUiHi] = useState(0);
  const [uiPhase, setUiPhase] = useState<Phase>('idle');
  const [uiSpeed, setUiSpeed] = useState(1);
  const hiRef = useRef(0);

  function initState(): GameState {
    return {
      phase: 'idle',
      trexY: GROUND_Y,
      velY: 0,
      jumpsLeft: 2,
      obstacles: [],
      clouds: [
        { x: 600, y: 35, w: 80, speed: 0.5 },
        { x: 300, y: 55, w: 55, speed: 0.3 },
        { x: 150, y: 28, w: 65, speed: 0.4 },
      ],
      stars: Array.from({ length: 40 }, () => ({
        x: Math.random() * W,
        y: Math.random() * (GROUND_Y - 60),
        r: Math.random() * 1.5 + 0.3,
        flicker: Math.random() * Math.PI * 2,
      })),
      score: 0,
      speed: BASE_SPEED,
      spawnTimer: 0,
      spawnInterval: 110,
      groundOffset: 0,
      legToggle: 0,
      legTimer: 0,
      deathFlash: 0,
      dust: [],
      shakeX: 0,
      shakeY: 0,
      shakeTimer: 0,
      milestone: 0,
      milestoneAlpha: 0,
      nightMode: false,
      skyTransition: 0,
      trexBlink: 0,
      blinkTimer: 0,
      invincible: 0,
    };
  }

  function startOrJump() {
    const s = stateRef.current;
    if (s.phase === 'idle' || s.phase === 'dead') {
      stateRef.current = initState();
      stateRef.current.phase = 'running';
      setUiPhase('running');
    } else {
      doJump(s);
    }
  }

  function doJump(s: GameState) {
    if (s.jumpsLeft > 0) {
      const isDoubleJump = s.jumpsLeft === 1;
      s.velY = JUMP_V * (isDoubleJump ? 0.80 : 1);
      s.jumpsLeft--;
      spawnDust(s, isDoubleJump);
    }
  }

  function spawnDust(s: GameState, big = false) {
    const count = big ? 10 : 6;
    for (let i = 0; i < count; i++) {
      s.dust.push({
        x: TREX_X + TREX_W / 2 + (Math.random() - 0.5) * (big ? 28 : 16),
        y: s.trexY + TREX_H - 2,
        vx: (Math.random() - 0.5) * (big ? 3.5 : 2),
        vy: -(Math.random() * 3 + 0.5),
        life: 1,
        size: Math.random() * (big ? 5 : 3) + 1.5,
      });
    }
  }

  function triggerShake(s: GameState) {
    s.shakeTimer = 12;
  }

  function getTheme(s: GameState) {
    const t = s.skyTransition;
    const blend = (a: string, b: string) => lerpColor(a, b, t);
    return {
      sky: blend(DAY.sky, NIGHT.sky),
      groundLine: blend(DAY.groundLine, NIGHT.groundLine),
      groundDash: blend(DAY.groundDash, NIGHT.groundDash),
      trex: blend(DAY.trex, NIGHT.trex),
      trexEye: blend(DAY.trexEye, NIGHT.trexEye),
      trexPupil: blend(DAY.trexPupil, NIGHT.trexPupil),
      cloud: blend(DAY.cloud, NIGHT.cloud),
      obstacle: blend(DAY.obstacle, NIGHT.obstacle),
      obstacleShade: blend(DAY.obstacleShade, NIGHT.obstacleShade),
      bird: blend(DAY.bird, NIGHT.bird),
      scoreText: blend(DAY.scoreText, NIGHT.scoreText),
      dust: blend(DAY.dust, NIGHT.dust),
      accent: blend(DAY.accent, NIGHT.accent),
      groundFill: blend(DAY.groundFill, NIGHT.groundFill),
    };
  }

  // ─── Update ────────────────────────────────────────────────────────────────
  function update(s: GameState, dt: number) {
    if (s.phase !== 'running') return;

    const px = s.speed * dt * 0.016 * 60;

    s.score += dt * 0.05 * (s.speed / BASE_SPEED);
    s.speed = BASE_SPEED + Math.pow(s.score * 0.004, 0.9);

    // Night mode toggle every 300 points
    const nightCycle = Math.floor(s.score / 300) % 2;
    s.nightMode = nightCycle === 1;
    const targetNight = s.nightMode ? 1 : 0;
    s.skyTransition += (targetNight - s.skyTransition) * 0.01 * dt;

    // Milestone banner
    const milestoneCheck = [100, 250, 500, 750, 1000, 1500, 2000];
    const curMile = Math.floor(s.score);
    for (const m of milestoneCheck) {
      if (curMile === m && s.milestone !== m) {
        s.milestone = m;
        s.milestoneAlpha = 3;
        s.invincible = 60;
      }
    }
    if (s.milestoneAlpha > 0) s.milestoneAlpha -= 0.04 * dt;

    if (s.invincible > 0) s.invincible -= dt;

    // Shake
    if (s.shakeTimer > 0) {
      s.shakeTimer -= dt;
      s.shakeX = (Math.random() - 0.5) * 6;
      s.shakeY = (Math.random() - 0.5) * 4;
    } else {
      s.shakeX = 0; s.shakeY = 0;
    }

    // Ground
    s.groundOffset = (s.groundOffset + px * 0.6) % 40;

    // Physics
    s.velY += GRAVITY * dt;
    s.trexY += s.velY * dt;
    if (s.trexY >= GROUND_Y) {
      s.trexY = GROUND_Y; s.velY = 0; s.jumpsLeft = 2;
    }

    // Legs
    s.legTimer += dt;
    if (s.legTimer > Math.max(4, 8 - s.speed * 0.3)) { s.legTimer = 0; s.legToggle ^= 1; }

    // Blink
    s.blinkTimer += dt;
    if (s.blinkTimer > 180 + Math.random() * 120) { s.blinkTimer = 0; s.trexBlink = 8; }
    if (s.trexBlink > 0) s.trexBlink -= dt;

    // Clouds
    s.clouds.forEach(c => { c.x -= c.speed * px * 0.15; if (c.x < -120) c.x = W + 80; });

    // Stars flicker
    s.stars.forEach(star => { star.flicker += 0.05 * dt; });

    // Dust
    s.dust.forEach(p => {
      p.x += p.vx * dt; p.y += p.vy * dt;
      p.vy += 0.15 * dt; p.life -= 0.045 * dt;
    });
    s.dust = s.dust.filter(p => p.life > 0);

    // Spawn
    s.spawnTimer += dt;
    if (s.spawnTimer >= s.spawnInterval) {
      s.spawnTimer = 0;
      s.spawnInterval = Math.max(55, 90 + Math.random() * 55 - s.score * 0.03);

      if (Math.random() > 0.25) {
        const count = Math.random() > 0.55 ? 2 : 1;
        const h = 30 + Math.random() * 24;
        for (let i = 0; i < count; i++) {
          s.obstacles.push({ x: W + i * 24, y: GROUND_Y - h, w: 20, h, type: 'cactus', clustered: count > 1 });
        }
      } else {
        const birdY = GROUND_Y - 80 - Math.random() * 50;
        s.obstacles.push({ x: W, y: birdY, w: 52, h: 20, type: 'bird', bwing: 0 });
      }
    }

    // Move obstacles
    s.obstacles.forEach(o => {
      o.x -= px;
      if (o.type === 'bird') o.bwing = (o.bwing || 0) + 0.25 * dt;
    });
    s.obstacles = s.obstacles.filter(o => o.x > -100);

    // Collision
    if (s.invincible <= 0) {
      for (const o of s.obstacles) {
        const margin = 5;
        const tx = TREX_X + margin, ty = s.trexY + margin;
        const tw = TREX_W - margin * 2, th = TREX_H - margin;
        if (tx < o.x + o.w && tx + tw > o.x && ty < o.y + o.h && ty + th > o.y) {
          s.phase = 'dead';
          s.deathFlash = 14;
          triggerShake(s);
          if (Math.floor(s.score) > hiRef.current) {
            hiRef.current = Math.floor(s.score);
            setUiHi(hiRef.current);
          }
          setUiPhase('dead');
          return;
        }
      }
    }

    setUiScore(Math.floor(s.score));
    setUiSpeed(parseFloat(s.speed.toFixed(1)));
  }

  // ─── Draw ──────────────────────────────────────────────────────────────────
  function draw(ctx: CanvasRenderingContext2D, s: GameState) {
    const theme = getTheme(s);

    ctx.save();
    if (s.shakeTimer > 0) ctx.translate(s.shakeX, s.shakeY);

    // Sky
    ctx.fillStyle = theme.sky;
    ctx.fillRect(0, 0, W, H);

    // Stars (visible during night transition)
    if (s.skyTransition > 0.1) {
      s.stars.forEach(star => {
        const alpha = s.skyTransition * (0.5 + 0.5 * Math.sin(star.flicker));
        ctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // Moon / Sun
    if (s.skyTransition > 0.3) {
      ctx.globalAlpha = (s.skyTransition - 0.3) / 0.7;
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath(); ctx.arc(W - 80, 40, 18, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = theme.sky;
      ctx.beginPath(); ctx.arc(W - 72, 36, 14, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
    } else {
      ctx.globalAlpha = 1 - s.skyTransition * 2;
      ctx.fillStyle = '#fef08a';
      ctx.beginPath(); ctx.arc(W - 80, 40, 14, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
    }

    // Clouds
    s.clouds.forEach(c => drawCloud(ctx, c, theme.cloud));

    // Ground
    drawGround(ctx, s, theme);

    // Dust
    s.dust.forEach(p => {
      ctx.globalAlpha = Math.max(0, p.life) * 0.7;
      ctx.fillStyle = theme.dust;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    // Obstacles
    s.obstacles.forEach(o => {
      if (o.type === 'cactus') drawCactus(ctx, o, theme);
      else drawBird(ctx, o, theme);
    });

    // Trex
    drawTrex(ctx, s, theme);

    // Milestone banner
    if (s.milestoneAlpha > 0) {
      const alpha = Math.min(1, s.milestoneAlpha);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = 'rgba(108,99,255,0.18)';
      roundRect(ctx, W / 2 - 120, H / 2 - 28, 240, 52, 12);
      ctx.fill();
      ctx.strokeStyle = 'rgba(108,99,255,0.7)';
      ctx.lineWidth = 1.5;
      roundRect(ctx, W / 2 - 120, H / 2 - 28, 240, 52, 12);
      ctx.stroke();
      ctx.fillStyle = '#6c63ff';
      ctx.font = 'bold 22px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`🏆 ${s.milestone} Points!`, W / 2, H / 2 + 8);
      ctx.restore();
    }

    // Overlays
    if (s.phase !== 'running') drawOverlay(ctx, s, theme);

    if (s.deathFlash > 0) s.deathFlash -= 0.5;

    ctx.restore();
  }

  function drawCloud(ctx: CanvasRenderingContext2D, c: Cloud, color: string) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(c.x, c.y, c.w / 2, 10, 0, 0, Math.PI * 2);
    ctx.ellipse(c.x - c.w * 0.28, c.y + 3, c.w * 0.22, 7, 0, 0, Math.PI * 2);
    ctx.ellipse(c.x + c.w * 0.3, c.y + 3, c.w * 0.2, 7, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawGround(ctx: CanvasRenderingContext2D, s: GameState, theme: ReturnType<typeof getTheme>) {
    const gy = GROUND_Y + TREX_H;
    ctx.fillStyle = theme.groundFill;
    ctx.fillRect(0, gy, W, H - gy);
    ctx.strokeStyle = theme.groundLine;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();

    // Dashes
    ctx.lineWidth = 1;
    ctx.strokeStyle = theme.groundDash;
    for (let i = -s.groundOffset; i < W; i += 40) {
      ctx.beginPath(); ctx.moveTo(i, gy + 8); ctx.lineTo(i + 22, gy + 8); ctx.stroke();
    }
    for (let i = -s.groundOffset + 22; i < W; i += 80) {
      ctx.beginPath(); ctx.moveTo(i, gy + 14); ctx.lineTo(i + 10, gy + 14); ctx.stroke();
    }
  }

  function drawTrex(ctx: CanvasRenderingContext2D, s: GameState, theme: ReturnType<typeof getTheme>) {
    const x = TREX_X, y = s.trexY;
    const isDead = s.phase === 'dead';
    const flash = isDead && Math.floor(s.deathFlash) % 2 === 0;
    const invincFlash = s.invincible > 0 && Math.floor(s.invincible * 0.3) % 2 === 0;

    if (invincFlash) { ctx.globalAlpha = 0.4; }

    const col = flash ? '#e53935' : theme.trex;
    ctx.fillStyle = col;

    // Body
    ctx.fillRect(x + 6, y + 8, TREX_W - 8, TREX_H - 20);
    // Neck / head
    ctx.fillRect(x + 16, y - 14, 22, 24);
    // Jaw lower
    ctx.fillRect(x + 16, y + 8, 26, 6);
    // Arm
    ctx.fillRect(x + 2, y + 10, 10, TREX_H - 26);

    // Eye
    const blinking = s.trexBlink > 0 && s.trexBlink < 6;
    ctx.fillStyle = theme.trexEye;
    if (!blinking) ctx.fillRect(x + 24, y - 9, 7, 7);
    ctx.fillStyle = theme.trexPupil;
    if (!blinking) ctx.fillRect(x + 27, y - 7, 3, 3);

    // Nostril
    ctx.fillStyle = col === '#e53935' ? '#e53935' : theme.trexEye;
    ctx.fillRect(x + 38, y + 2, 3, 2);

    // Tail
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(x + 6, y + 22);
    ctx.lineTo(x - 16, y + 34);
    ctx.lineTo(x - 10, y + 40);
    ctx.lineTo(x + 6, y + 32);
    ctx.closePath();
    ctx.fill();

    // Legs
    const onGround = s.trexY >= GROUND_Y - 1;
    const l1extra = s.legToggle && onGround ? 10 : 0;
    const l2extra = !s.legToggle && onGround ? 10 : 0;
    const legW = 9, legBase = y + TREX_H - 18;

    ctx.fillRect(x + 10, legBase, legW, 14 + l1extra);
    ctx.fillRect(x + 24, legBase, legW, 14 + l2extra);
    // Feet
    ctx.fillRect(x + 8, legBase + 13 + l1extra, legW + 5, 5);
    ctx.fillRect(x + 22, legBase + 13 + l2extra, legW + 5, 5);

    ctx.globalAlpha = 1;
  }

  function drawCactus(ctx: CanvasRenderingContext2D, o: Obstacle, theme: ReturnType<typeof getTheme>) {
    ctx.fillStyle = theme.obstacle;
    ctx.fillRect(o.x + 6, o.y, 8, o.h);
    if (o.h > 26) {
      ctx.fillRect(o.x, o.y + 10, 20, 7);
      ctx.fillRect(o.x, o.y + 4, 6, 14);
      ctx.fillRect(o.x + 14, o.y + 8, 6, 12);
    }
    ctx.fillStyle = theme.obstacleShade;
    ctx.fillRect(o.x + 9, o.y + 2, 3, Math.min(o.h - 4, 16));
  }

  function drawBird(ctx: CanvasRenderingContext2D, o: Obstacle, theme: ReturnType<typeof getTheme>) {
    const wing = Math.sin(o.bwing || 0) * 10;
    ctx.fillStyle = theme.bird;

    // Body
    ctx.beginPath();
    ctx.ellipse(o.x + 26, o.y + 10, 14, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    // Wings
    ctx.beginPath();
    ctx.moveTo(o.x + 14, o.y + 10);
    ctx.quadraticCurveTo(o.x + 26, o.y - 2 + wing, o.x + 40, o.y + 10);
    ctx.quadraticCurveTo(o.x + 26, o.y + 18 - wing, o.x + 14, o.y + 10);
    ctx.fill();

    // Beak
    ctx.fillStyle = '#f57c00';
    ctx.beginPath();
    ctx.moveTo(o.x + 38, o.y + 9);
    ctx.lineTo(o.x + 50, o.y + 11);
    ctx.lineTo(o.x + 38, o.y + 13);
    ctx.closePath();
    ctx.fill();

    // Eye
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(o.x + 34, o.y + 8, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#212121';
    ctx.beginPath(); ctx.arc(o.x + 35, o.y + 8, 1.2, 0, Math.PI * 2); ctx.fill();
  }

  function drawOverlay(ctx: CanvasRenderingContext2D, s: GameState, theme: ReturnType<typeof getTheme>) {
    ctx.fillStyle = 'rgba(0,0,0,0.62)';
    ctx.fillRect(0, 0, W, H);

    const cx = W / 2, cy = H / 2;

    if (s.phase === 'idle') {
      // Logo dino silhouette
      ctx.fillStyle = '#6c63ff';
      ctx.font = 'bold 28px system-ui, sans-serif';
      ctx.textAlign = 'center';
      // ctx.fillText('DINO RUN', cx, cy - 30);

      ctx.fillStyle = 'rgba(108,99,255,0.25)';
      ctx.beginPath(); ctx.arc(cx, cy - 42, 22, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.55)';
      ctx.font = '22px system-ui';
      // ctx.fillText('🦕', cx, cy - 32);

      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.font = '15px system-ui, sans-serif';
      ctx.fillText('Press Space or tap to start', cx, cy + 6);

      ctx.fillStyle = 'rgba(255,255,255,0.4)';
      ctx.font = '12px system-ui, sans-serif';
      ctx.fillText('Double jump supported  ·  Day/Night cycle  ·  Speed ramps up', cx, cy + 30);

    } else if (s.phase === 'dead') {
      // Red x icon
      ctx.fillStyle = '#ef5350';
      ctx.font = 'bold 32px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('GAME OVER', cx, cy - 24);

      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      ctx.font = '500 16px system-ui, sans-serif';
      ctx.fillText(`Score: ${Math.floor(s.score)}`, cx - 70, cy + 10);
      ctx.fillText(`Best: ${hiRef.current}`, cx + 70, cy + 10);

      // Divider
      ctx.strokeStyle = 'rgba(255,255,255,0.2)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(cx - 50, cy + 14); ctx.lineTo(cx + 50, cy + 14); ctx.stroke();

      if (Math.floor(s.score) === hiRef.current && hiRef.current > 0) {
        ctx.fillStyle = '#fbbf24';
        ctx.font = '13px system-ui, sans-serif';
        ctx.fillText('🏅 New High Score!', cx, cy + 32);
      }

      // Restart prompt
      ctx.fillStyle = 'rgba(108,99,255,0.7)';
      roundRect(ctx, cx - 80, cy + 42, 160, 32, 8);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = '500 14px system-ui, sans-serif';
      ctx.fillText('Space / Tap to Restart', cx, cy + 62);
    }
  }

  function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  // ─── Loop ──────────────────────────────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    function loop(ts: number) {
      const dt = Math.min((ts - lastTimeRef.current) / 16.67, 3);
      lastTimeRef.current = ts;
      update(stateRef.current, dt);
      draw(ctx!, stateRef.current);
      rafRef.current = requestAnimationFrame(loop);
    }

    rafRef.current = requestAnimationFrame((ts) => { lastTimeRef.current = ts; loop(ts); });
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, []);

  // ─── Input ─────────────────────────────────────────────────────────────────
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        startOrJump();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // ─── Render ────────────────────────────────────────────────────────────────
  const speedPercent = Math.min(100, ((uiSpeed - BASE_SPEED) / 6) * 100);

  return (
    <div className="flex flex-col items-center gap-0 select-none font-sans">
      {/* HUD Bar */}
      <div className="w-full max-w-[800px] flex items-center justify-between px-4 py-2.5 bg-gray-950/90 border border-gray-800 rounded-t-xl backdrop-blur">
        <div className="flex items-center gap-3">
          <span className="text-[10px] uppercase tracking-widest text-gray-500 font-semibold">Score</span>
          <span className="text-white font-mono text-lg font-bold tabular-nums">
            {String(uiScore).padStart(6, '0')}
          </span>
        </div>

        {/* Speed bar */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase tracking-widest text-gray-500 font-semibold">Speed</span>
          <div className="w-28 h-1.5 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${speedPercent}%`,
                background: speedPercent > 70 ? '#ef4444' : speedPercent > 40 ? '#f59e0b' : '#6c63ff',
              }}
            />
          </div>
          <span className="text-gray-400 font-mono text-xs tabular-nums">{uiSpeed.toFixed(1)}×</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[10px] uppercase tracking-widest text-gray-500 font-semibold">Best</span>
          <span className="text-amber-400 font-mono text-lg font-bold tabular-nums">
            {String(uiHi).padStart(6, '0')}
          </span>
        </div>
      </div>

      {/* Canvas */}
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        onClick={startOrJump}
        className="w-full max-w-[800px] cursor-pointer block border-x border-gray-800"
        style={{ touchAction: 'none', imageRendering: 'pixelated' }}
        onTouchStart={(e) => { e.preventDefault(); startOrJump(); }}
      />

      {/* Footer bar */}
      <div className="w-full max-w-[800px] flex items-center justify-between px-4 py-2 bg-gray-950/90 border border-gray-800 rounded-b-xl">
        <div className="flex items-center gap-4">
          <kbd className="text-[11px] bg-gray-800 text-gray-300 px-2 py-0.5 rounded font-mono border border-gray-700">Space</kbd>
          <span className="text-gray-500 text-xs">or tap canvas to jump</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className={`w-2 h-2 rounded-full ${uiPhase === 'running' ? 'bg-green-400 animate-pulse' : uiPhase === 'dead' ? 'bg-red-400' : 'bg-gray-600'}`} />
          <span className="text-[11px] text-gray-500 uppercase tracking-wider font-semibold">
            {uiPhase === 'running' ? 'Running' : uiPhase === 'dead' ? 'Dead' : 'Idle'}
          </span>
        </div>
        <span className="text-gray-600 text-xs hidden sm:block">🌙 Night mode at 300pts</span>
      </div>
    </div>
  );
}