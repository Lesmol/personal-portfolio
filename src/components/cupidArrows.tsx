"use client";

import { useEffect, useRef } from "react";

// Cupid's arrows for the Valentine's theme: arrows curve in from the edges of
// the screen, land, and pop into tiny hearts that drift up and fade. Tap or
// click anywhere to fire one at that spot. Does nothing on any other theme and
// nothing for visitors who prefer reduced motion.

type Pt = [number, number];
type Arrow = { p0: Pt; c: Pt; p1: Pt; t: number; step: number; color: string };
type Heart = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  size: number;
  rot: number;
  spin: number;
  color: string;
};
type Ring = { x: number; y: number; life: number };

const PALETTE = ["#ff7fa3", "#ff9ec4", "#ffd0de", "#ff5c8a", "#ffffff"];
const MAX_HEARTS = 400;

export default function CupidArrows() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || document.documentElement.dataset.theme !== "valentines") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const heartShape = new Path2D("M0 0.35C-0.55-0.35-1.2 0.25 0 1C1.2 0.25 0.55-0.35 0 0.35Z");
    const arrows: Arrow[] = [];
    const hearts: Heart[] = [];
    const rings: Ring[] = [];
    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    const pick = () => PALETTE[Math.floor(Math.random() * PALETTE.length)];

    const shoot = (tx = rand(w * 0.1, w * 0.9), ty = rand(h * 0.12, h * 0.75)) => {
      const fromLeft = Math.random() < 0.5;
      const p0: Pt = [fromLeft ? -60 : w + 60, rand(h * 0.05, h * 0.95)];
      const p1: Pt = [tx, ty];
      const mid: Pt = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2];
      const len = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
      const bend = rand(-0.35, 0.35) * len;
      const c: Pt = [
        mid[0] + (-(p1[1] - p0[1]) / len) * bend,
        mid[1] + ((p1[0] - p0[0]) / len) * bend,
      ];
      arrows.push({ p0, c, p1, t: 0, step: rand(8, 11) / (len * 1.1), color: "#ffd9e2" });
    };

    const pop = (x: number, y: number) => {
      rings.push({ x, y, life: 0 });
      const n = Math.floor(rand(9, 15));
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + rand(-0.3, 0.3);
        const s = rand(1.2, 3.4);
        hearts.push({
          x,
          y,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s - 0.8,
          life: 0,
          max: rand(60, 110),
          size: rand(4, 8),
          rot: rand(-0.6, 0.6),
          spin: rand(-0.04, 0.04),
          color: pick(),
        });
      }
      if (hearts.length > MAX_HEARTS) hearts.splice(0, hearts.length - MAX_HEARTS);
    };

    const bez = (a: Arrow, t: number): Pt => {
      const u = 1 - t;
      return [
        u * u * a.p0[0] + 2 * u * t * a.c[0] + t * t * a.p1[0],
        u * u * a.p0[1] + 2 * u * t * a.c[1] + t * t * a.p1[1],
      ];
    };

    const drawHeart = (
      x: number,
      y: number,
      size: number,
      rot: number,
      color: string,
      alpha: number,
    ) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.scale(size, size);
      ctx.translate(0, -0.6);
      ctx.fillStyle = color;
      ctx.fill(heartShape);
      ctx.restore();
    };

    const drawArrow = (a: Arrow) => {
      const [x, y] = bez(a, a.t);
      const [x2, y2] = bez(a, Math.min(1, a.t + 0.01));
      const ang = Math.atan2(y2 - y, x2 - x) || 0;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(ang);
      ctx.lineCap = "round";
      ctx.strokeStyle = a.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-38, 0);
      ctx.lineTo(0, 0);
      ctx.stroke();
      ctx.fillStyle = "#ff5c8a";
      ctx.beginPath();
      ctx.moveTo(8, 0);
      ctx.lineTo(-3, -5.5);
      ctx.lineTo(-3, 5.5);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#ff9ec4";
      for (const k of [0, 8]) {
        ctx.beginPath();
        ctx.moveTo(-38 + k, 0);
        ctx.lineTo(-46 + k, -6);
        ctx.lineTo(-41 + k, 0);
        ctx.lineTo(-46 + k, 6);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    };

    let raf = 0;
    let next = 0;
    let tick = 0;
    const frame = (time: number) => {
      raf = requestAnimationFrame(frame);
      tick++;
      ctx.clearRect(0, 0, w, h);
      if (time >= next) {
        shoot();
        next = time + rand(900, 1700);
      }
      for (let i = arrows.length - 1; i >= 0; i--) {
        const a = arrows[i];
        a.t += a.step;
        if (a.t >= 1) {
          pop(a.p1[0], a.p1[1]);
          arrows.splice(i, 1);
          continue;
        }
        drawArrow(a);
        if (tick % 5 === 0) {
          const [x, y] = bez(a, a.t);
          hearts.push({
            x,
            y,
            vx: rand(-0.3, 0.3),
            vy: rand(-0.6, -0.2),
            life: 0,
            max: 36,
            size: 2.5,
            rot: 0,
            spin: 0,
            color: "#ffb3c6",
          });
        }
      }
      for (let i = rings.length - 1; i >= 0; i--) {
        const r = rings[i];
        r.life++;
        if (r.life > 18) {
          rings.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = 1 - r.life / 18;
        ctx.strokeStyle = "#ffd0de";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 4 + r.life * 1.8, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (let i = hearts.length - 1; i >= 0; i--) {
        const p = hearts[i];
        p.vx *= 0.97;
        p.vy = p.vy * 0.97 - 0.02;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.spin;
        p.life++;
        if (p.life >= p.max) {
          hearts.splice(i, 1);
          continue;
        }
        drawHeart(p.x, p.y, p.size, p.rot, p.color, 1 - p.life / p.max);
      }
      ctx.globalAlpha = 1;
    };

    const onDown = (e: PointerEvent) => shoot(e.clientX, e.clientY);
    window.addEventListener("resize", resize);
    window.addEventListener("pointerdown", onDown);
    const t1 = window.setTimeout(() => shoot(), 150);
    const t2 = window.setTimeout(() => shoot(), 600);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="pointer-events-none fixed inset-0 z-0 hidden size-full valentines:block"
      aria-hidden="true"
    />
  );
}
