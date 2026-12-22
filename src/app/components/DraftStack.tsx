"use client";

import { useEffect, useRef, type RefObject } from "react";
import { P_COUNTER, P_DOT, P_OUTER } from "./PMark";

export const DRAFTS = 24;
const GAP = 7;
const SAMPLES = [110, 60, 36];

type Point = [number, number];

/** Repeatable randomness, so every visitor sees the same drafts. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

function sample(d: string, count: number): Point[] {
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", d);
  const length = path.getTotalLength();
  return Array.from({ length: count }, (_, i) => {
    const p = path.getPointAtLength((i / count) * length);
    return [p.x - 49, p.y - 50];
  });
}

/** Early drafts wobble, later ones settle. The last is exact. */
function buildDrafts(): Point[][][] {
  const shapes = [P_OUTER, P_COUNTER, P_DOT].map((d, i) => sample(d, SAMPLES[i]));
  const random = seeded(20260);
  return Array.from({ length: DRAFTS }, (_, draft) => {
    const amount = 3.4 * Math.pow(1 - draft / (DRAFTS - 1), 1.7);
    return shapes.map((shape, part) => {
      const waves = [2, 3, 5, 8].map((f) => ({
        f,
        a: random() * Math.PI * 2,
        b: random() * Math.PI * 2,
        size: (amount * (part === 2 ? 0.4 : 1) * (0.5 + random())) / Math.sqrt(f / 2),
      }));
      return shape.map(([x, y], i): Point => {
        const u = (i / shape.length) * Math.PI * 2;
        let dx = 0;
        let dy = 0;
        for (const w of waves) {
          dx += Math.sin(u * w.f + w.a) * w.size;
          dy += Math.cos(u * w.f + w.b) * w.size;
        }
        return [x + dx, y + dy];
      });
    });
  });
}

const mix = (a: number[], b: number[], t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(",");

/** Written by the hero on scroll, read here on the next frame. */
export type Scene = { draft: number; zoom: number; wake: () => void };

/** A spot inside the P's stem, 20 units wide, that the camera flies into. */
const STEM_X = -25;
const STEM_Y = 6;
const STEM_WIDTH = 20;

export default function DraftStack({ scene, label }: { scene: RefObject<Scene>; label: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const stage = canvas?.parentElement?.querySelector<HTMLElement>("[data-stage]");
    if (!canvas || !ctx || !stage) return;
    const live = scene.current;

    const drafts = buildDrafts();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let shown = still ? live.draft : 1;
    let yaw = -0.62;
    let pitch = 0.2;
    let spin = 0;
    let lookX = 0;
    let lookY = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let frame = 0;
    let visible = true;
    let width = 0;
    let height = 0;
    let slot = { x: 0, y: 0, w: 1, h: 1 };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const base = Math.min(slot.w / 176, slot.h / 128);
      const { zoom } = live;
      // Flying in: turn to face the P, then grow until its stem covers the screen
      const face = 1 - Math.min(zoom * 2.5, 1);
      const cover = ((Math.max(width, height) / STEM_WIDTH) * 1.15) / base;
      const scale = base * Math.pow(Math.max(cover, 1), zoom * zoom * (3 - 2 * zoom));
      const travel = 1 - base / scale;
      const slotX = slot.x + slot.w / 2;
      const slotY = slot.y + slot.h / 2;
      const originX = slotX + (width / 2 - slotX) * travel - STEM_X * (scale - base);
      const originY = slotY + (height / 2 - slotY) * travel - STEM_Y * (scale - base);

      const turn = (yaw + lookX - 0.35 * Math.sin(((shown - 1) / (DRAFTS - 1)) * Math.PI)) * face;
      const tilt = (pitch + lookY) * face;
      const cy = Math.cos(turn);
      const sy = Math.sin(turn);
      const cp = Math.cos(tilt);
      const sp = Math.sin(tilt);
      const count = Math.max(1, Math.round(shown));
      const middle = ((shown - 1) * GAP) / 2;

      const order = Array.from({ length: count }, (_, i) => i);
      if (cy * cp < 0) order.reverse(); // seen from behind: paint the front draft first

      for (const i of order) {
        const z = i * GAP - middle;
        const front = i === count - 1;
        const age = i / (DRAFTS - 1);
        const trace = (shape: Point[]) => {
          shape.forEach(([x, y], k) => {
            const x1 = x * cy + z * sy;
            const z1 = z * cy - x * sy;
            const y1 = y * cp - z1 * sp;
            const depth = 420 / (420 - (z1 * cp + y * sp));
            const px = originX + x1 * depth * scale;
            const py = originY + y1 * depth * scale;
            if (k === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          });
          ctx.closePath();
        };

        ctx.lineWidth = front ? 2 : 1.25;
        ctx.strokeStyle = front ? "#F4F1EA" : `rgb(${mix([52, 78, 118], [71, 123, 255], age)})`;

        ctx.beginPath();
        trace(drafts[i][0]);
        trace(drafts[i][1]);
        ctx.fillStyle = front ? "#F4F1EA" : "rgba(20,36,58,0.55)";
        ctx.fill("evenodd");
        ctx.stroke();

        ctx.beginPath();
        trace(drafts[i][2]);
        ctx.fillStyle = front ? "#F2A65A" : "rgba(20,36,58,0.55)";
        ctx.strokeStyle = front ? "#F2A65A" : ctx.strokeStyle;
        ctx.fill();
        ctx.stroke();
      }
    };

    let goalX = 0;
    let goalY = 0;
    const tick = () => {
      frame = 0;
      const gap = live.draft - shown;
      shown = still || Math.abs(gap) < 0.01 ? live.draft : shown + gap * 0.14;
      lookX += (goalX - lookX) * 0.07;
      lookY += (goalY - lookY) * 0.07;
      if (!dragging) {
        yaw += spin;
        spin *= 0.94;
      }
      draw();
      const moving =
        shown !== live.draft || Math.abs(goalX - lookX) + Math.abs(goalY - lookY) > 0.001 || Math.abs(spin) > 0.0005;
      if (moving && visible) request();
    };
    // Only draws while something changes; an idle page costs nothing.
    const request = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    live.wake = request;

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const box = canvas.getBoundingClientRect();
      const area = stage.getBoundingClientRect();
      slot = { x: area.left - box.left, y: area.top - box.top, w: area.width, h: area.height };
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
      request();
    });
    resize.observe(canvas);
    resize.observe(stage);

    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) request();
    });
    seen.observe(canvas);

    const down = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      spin = still ? 0 : (e.clientX - lastX) * 0.007;
      yaw += (e.clientX - lastX) * 0.007;
      pitch = Math.max(-0.7, Math.min(0.7, pitch - (e.clientY - lastY) * 0.004));
      lastX = e.clientX;
      lastY = e.clientY;
      request();
    };
    const up = () => {
      dragging = false;
      request();
    };
    const look = (e: PointerEvent) => {
      if (still || dragging || e.pointerType !== "mouse" || !visible) return;
      goalX = (e.clientX / window.innerWidth - 0.5) * 0.35;
      goalY = (e.clientY / window.innerHeight - 0.5) * -0.2;
      request();
    };
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    window.addEventListener("pointermove", look, { passive: true });

    return () => {
      live.wake = () => {};
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      window.removeEventListener("pointermove", look);
    };
  }, [scene]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={label}
      className="absolute inset-0 h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"
    />
  );
}
