"use client";

import { useEffect, useRef } from "react";

// Full-screen fireworks for the New Year theme. Does nothing on any other theme
// and nothing for visitors who prefer reduced motion. Tap or click anywhere to
// launch one at that spot. Phones get a dimmer, sparser show because there the
// text fills the screen and has no empty margins for the fireworks to sit in.

type Rocket = { x: number; y: number; tx: number; ty: number; speed: number; color: string };
type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  color: string;
  size: number;
  gravity: number;
  drag: number;
};
type Glitter = { x: number; y: number; vy: number; phase: number; size: number; color: string };

const PALETTE = ["#e8cf8f", "#b8a9ff", "#ffffff", "#ff9ec4", "#8ce3ff", "#ffb86b"];
const MAX_SPARKS = 900;
const PHONE_WIDTH = 640; // Tailwind's `sm`, matching the canvas's max-sm:opacity.

export default function Fireworks() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || document.documentElement.dataset.theme !== "new-year") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let phone = false;
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      phone = w < PHONE_WIDTH;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const rockets: Rocket[] = [];
    const sparks: Spark[] = [];
    const glitter: Glitter[] = [];
    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    const pick = () => PALETTE[Math.floor(Math.random() * PALETTE.length)];

    const launch = (tx = rand(w * 0.12, w * 0.88), ty = rand(h * 0.1, h * (phone ? 0.3 : 0.5))) => {
      rockets.push({ x: tx + rand(-90, 90), y: h + 10, tx, ty, speed: rand(9, 12), color: pick() });
    };

    const burst = (x: number, y: number, color: string) => {
      const style = Math.random();
      const count = (style < 0.3 ? 64 : style < 0.7 ? 96 : 120) * (phone ? 0.375 : 1);
      const spread = phone ? 0.6 : 1;
      const ring = style > 0.8;
      const second = Math.random() < 0.4 ? pick() : null;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + rand(-0.05, 0.05);
        const speed = (ring ? 4.4 : rand(1.4, 5.6)) * spread;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          max: rand(55, 100),
          color: second && i % 2 ? second : color,
          size: rand(1.2, 2.6) * (phone ? 0.75 : 1),
          gravity: 0.045,
          drag: 0.985,
        });
      }
      if (sparks.length > MAX_SPARKS) sparks.splice(0, sparks.length - MAX_SPARKS);
    };

    const spawnGlitter = () => {
      glitter.push({
        x: rand(0, w),
        y: -6,
        vy: rand(0.35, 0.9),
        phase: rand(0, Math.PI * 2),
        size: rand(1.2, 2.6),
        color: Math.random() < 0.7 ? "#e8cf8f" : "#ffffff",
      });
    };
    const glitterCount = () => (phone ? 14 : 40);
    for (let i = 0; i < glitterCount(); i++) {
      spawnGlitter();
      glitter[i].y = rand(0, h);
    }

    let raf = 0;
    let nextLaunch = 0;
    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);

      // Fade the previous frame to leave trails.
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.2)";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      if (t >= nextLaunch) {
        launch();
        nextLaunch = t + (phone ? rand(3000, 5000) : rand(700, 1500));
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        const dx = r.tx - r.x;
        const dy = r.ty - r.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= r.speed) {
          burst(r.tx, r.ty, r.color);
          rockets.splice(i, 1);
          continue;
        }
        r.x += (dx / dist) * r.speed;
        r.y += (dy / dist) * r.speed;
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.vx *= s.drag;
        s.vy = s.vy * s.drag + s.gravity;
        s.x += s.vx;
        s.y += s.vy;
        s.life++;
        if (s.life >= s.max) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = 1 - s.life / s.max;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Slow gold glitter drifting down.
      ctx.globalAlpha = 1;
      if (glitter.length < glitterCount()) spawnGlitter();
      for (let i = glitter.length - 1; i >= 0; i--) {
        const g = glitter[i];
        g.y += g.vy;
        g.x += Math.sin(g.phase + g.y * 0.02) * 0.4;
        if (g.y > h + 8) {
          glitter.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(g.phase + t * 0.004));
        ctx.fillStyle = g.color;
        ctx.fillRect(g.x, g.y, g.size, g.size);
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(frame);

    const timers = (phone ? [] : [150, 450, 800]).map((ms) => setTimeout(() => launch(), ms));
    // Touches launch on release: a scroll ends in pointercancel instead, so
    // scrolling the page doesn't set off fireworks.
    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "touch") launch(e.clientX, e.clientY);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType === "touch") launch(e.clientX, e.clientY);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="pointer-events-none fixed inset-0 z-0 hidden size-full max-sm:opacity-50 new-year:block"
      aria-hidden="true"
    />
  );
}
