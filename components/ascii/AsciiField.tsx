"use client";

import { useEffect, useRef } from "react";

import { ASCII_PRESETS, type AsciiVariant } from "./presets";

/** Glyph ramp, darkest → brightest. Index 0 is never drawn. */
const RAMP = [" ", ".", "-", "+", "^", "*", "$", "#", "@"] as const;

const MARK_SRC = "/graphics/asterisk-mark.webp";
const BG = "#0a0908";
const FPS = 30;

type AsciiFieldProps = {
  variant: AsciiVariant;
  className?: string;
};

/** Cheap deterministic hash → [0, 1). Drives glyph shimmer. */
function hash(n: number) {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
}

/**
 * Live ASCII-art field. A tiny "scene" (drifting light + the Duka asterisk
 * spinning in faux-3D) is painted at one pixel per character cell, then
 * every cell is redrawn as a glyph chosen by brightness and tinted by the
 * scene's color underneath it.
 *
 * Purely decorative: hidden from assistive tech, pauses off-screen and in
 * background tabs, and renders a single still frame for reduced motion.
 */
export function AsciiField({ variant, className }: AsciiFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const preset = ASCII_PRESETS[variant];
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = document.createElement("canvas");
    const sceneCtx = scene.getContext("2d", { willReadFrequently: true });
    const tint = document.createElement("canvas");
    const tintCtx = tint.getContext("2d");
    const atlas = document.createElement("canvas");
    const atlasCtx = atlas.getContext("2d");
    if (!sceneCtx || !tintCtx || !atlasCtx) return;
    let tintData: ImageData | null = null;

    const mark = new Image();
    mark.src = MARK_SRC;
    let markReady = false;
    mark.onload = () => {
      markReady = true;
      if (reduceMotion) draw(performance.now());
    };

    let W = 0;
    let H = 0;
    let dpr = 1;
    let cw = 9;
    let ch = 13;
    let cols = 0;
    let rows = 0;
    let raf = 0;
    let visible = true;
    let last = 0;

    // Pointer, smoothed toward its target every frame (−1..1 around center).
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, active: 0, tActive: 0 };

    const buildAtlas = () => {
      const family = getComputedStyle(canvas).fontFamily || "monospace";
      const gw = Math.ceil(cw * dpr);
      const gh = Math.ceil(ch * dpr);
      atlas.width = gw * RAMP.length;
      atlas.height = gh;
      atlasCtx.clearRect(0, 0, atlas.width, atlas.height);
      atlasCtx.fillStyle = "#fff";
      atlasCtx.textAlign = "center";
      atlasCtx.textBaseline = "middle";
      atlasCtx.font = `${Math.round(ch * 0.86 * dpr)}px ${family}`;
      RAMP.forEach((glyph, i) => {
        atlasCtx.fillText(glyph, i * gw + gw / 2, gh / 2 + dpr * 0.5);
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      W = Math.max(1, rect.width);
      H = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const small = W < 768;
      cw = small ? 7 : 9;
      ch = small ? 10 : 13;
      cols = Math.ceil(W / cw);
      rows = Math.ceil(H / ch);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      scene.width = cols;
      scene.height = rows;
      tint.width = cols;
      tint.height = rows;
      tintData = tintCtx.createImageData(cols, rows);
      buildAtlas();
    };

    const paintScene = (t: number) => {
      const s = sceneCtx;
      const min = Math.min(W, H);
      const small = W < 768;
      const scroll = Math.min(window.scrollY / Math.max(H, 1), 1.5);

      s.setTransform(1, 0, 0, 1, 0, 0);
      s.globalCompositeOperation = "source-over";
      s.globalAlpha = 1;
      s.fillStyle = BG;
      s.fillRect(0, 0, cols, rows);

      // From here on, draw in CSS pixels: one scene pixel == one glyph cell.
      s.setTransform(1 / cw, 0, 0, 1 / ch, 0, 0);
      s.globalCompositeOperation = "screen";

      for (const b of preset.blobs) {
        const x = (b.x + b.ax * Math.sin(t * b.speed + b.phase) + pointer.x * 0.04) * W;
        const y =
          (b.y + b.ay * Math.cos(t * b.speed * 0.8 + b.phase) + pointer.y * 0.04 - scroll * 0.15) * H;
        const r = b.r * Math.max(W, H);
        const g = s.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, b.color);
        g.addColorStop(1, "rgba(0,0,0,0)");
        s.fillStyle = g;
        s.fillRect(x - r, y - r, r * 2, r * 2);
      }

      // Pointer spotlight — the field "wakes up" where you look.
      if (pointer.active > 0.01) {
        const px = (0.5 + pointer.x * 0.5) * W;
        const py = (0.5 + pointer.y * 0.5) * H;
        const r = min * 0.32;
        const g = s.createRadialGradient(px, py, 0, px, py, r);
        g.addColorStop(0, `rgba(255,190,80,${0.55 * pointer.active})`);
        g.addColorStop(1, "rgba(0,0,0,0)");
        s.fillStyle = g;
        s.fillRect(px - r, py - r, r * 2, r * 2);
      }

      if (markReady) {
        const m = preset.mark;
        const mx = (small ? m.x + (0.5 - m.x) * 0.55 : m.x) * W + pointer.x * min * 0.05;
        const my = m.y * H + pointer.y * min * 0.05 - scroll * H * 0.25;
        const size = m.size * min * (small ? 0.9 : 1) * (1 + 0.03 * Math.sin(t * 0.9));
        // Faux-3D: squash horizontally as if turning on a vertical axis.
        const turn = 0.62 + 0.38 * Math.abs(Math.cos(t * 0.35 + pointer.x * 0.6));
        s.globalCompositeOperation = "source-over";
        s.save();
        s.translate(mx, my);
        s.rotate(m.tilt + t * m.spin + scroll * 0.8);
        s.scale(turn, 1);
        s.drawImage(mark, -size / 2, -size / 2, size, size);
        s.restore();
      }
    };

    const draw = (now: number) => {
      const t = reduceMotion ? 4 : now / 1000;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      pointer.active += (pointer.tActive - pointer.active) * 0.05;

      paintScene(t);
      const pixels = sceneCtx.getImageData(0, 0, cols, rows).data;
      if (!tintData || tintData.width !== cols || tintData.height !== rows) {
        tintData = tintCtx.createImageData(cols, rows);
      }
      const tintPx = tintData.data;

      const gw = atlas.width / RAMP.length;
      const gh = atlas.height;
      const tick = Math.floor(t * 8);

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.imageSmoothingEnabled = true;

      // 1 — stamp white glyphs, picked by each cell's brightness.
      const top = RAMP.length - 1;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const r = pixels[i];
          const gr = pixels[i + 1];
          const bl = pixels[i + 2];
          const lum = (0.299 * r + 0.587 * gr + 0.114 * bl) / 255;

          // Glyph color: same hue, lifted so even shadows read as colored type.
          const peak = Math.max(r, gr, bl, 1);
          const lift = (70 + peak * 0.85) / peak;
          tintPx[i] = Math.min(255, r * lift + 6);
          tintPx[i + 1] = Math.min(255, gr * lift + 4);
          tintPx[i + 2] = Math.min(255, bl * lift + 2);
          tintPx[i + 3] = 255;

          if (lum < 0.012) continue;
          const jitter = (hash(x * 31.7 + y * 17.3 + (reduceMotion ? 0 : tick)) - 0.5) * 0.07;
          const level = Math.round(Math.pow(Math.max(0, lum + jitter), 0.8) * top * 1.2);
          const g = Math.min(Math.max(level, 1), top);
          ctx.drawImage(atlas, g * gw, 0, gw, gh, x * cw * dpr, y * ch * dpr, gw, gh);
        }
      }

      // 2 — tint every glyph with the (lifted) scene color beneath it, crisp per cell.
      tintCtx.putImageData(tintData, 0, 0);
      ctx.globalCompositeOperation = "source-in";
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(tint, 0, 0, cols, rows, 0, 0, cols * cw * dpr, rows * ch * dpr);

      // 3 — soft glow of the same scene behind the glyphs.
      ctx.globalCompositeOperation = "destination-over";
      ctx.imageSmoothingEnabled = true;
      ctx.globalAlpha = 0.3;
      ctx.drawImage(scene, 0, 0, cols, rows, 0, 0, cols * cw * dpr, rows * ch * dpr);
      ctx.globalAlpha = 1;
      ctx.fillStyle = BG;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = "source-over";
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || document.hidden) return;
      if (now - last < 1000 / FPS) return;
      last = now;
      draw(now);
    };

    const start = () => {
      resize();
      if (reduceMotion) {
        draw(performance.now());
      } else {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(loop);
      }
    };

    const onPointer = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      const rect = canvas.getBoundingClientRect();
      pointer.ty = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      pointer.tActive = e.pointerType === "mouse" ? 1 : 0;
    };
    const onLeave = () => {
      pointer.tActive = 0;
    };

    const ro = new ResizeObserver(() => {
      resize();
      if (reduceMotion) draw(performance.now());
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);

    if (!reduceMotion) {
      window.addEventListener("pointermove", onPointer, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }

    // Build the glyph atlas only once the mono face is ready.
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled) start();
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`pointer-events-none block h-full w-full font-mono ${className ?? ""}`}
      style={{ backgroundColor: BG }}
    />
  );
}
