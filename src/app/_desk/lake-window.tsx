"use client";

import { useEffect, useMemo, useRef, type MouseEvent } from "react";
import { preload } from "react-dom";
import { delhiSun, lighting } from "./delhi-time";
import { useDelhiTime } from "./use-delhi-time";
import { riverCurrent } from "./river";
import s from "./lake-window.module.css";

const WIDTH = 450, HEIGHT = 800;
const waterline = .7825;

type Drop = { x: number; y: number; start: number };

export default function LakeWindow() {
  preload("/concepts/desk/window-frame.svg?v=2", { as: "image" });
  preload("/concepts/desk/lake-dusk.webp", { as: "image" });
  const canvas = useRef<HTMLCanvasElement>(null);
  const water = useRef<HTMLCanvasElement>(null);
  const ripple = useRef<Drop | null>(null);
  const live = useDelhiTime();
  const dayNumber = live?.dayNumber;
  const sun = useMemo(() => dayNumber === undefined ? null : delhiSun(dayNumber), [dayNumber]);
  const light = live && sun ? lighting(live.minutes, sun) : { daylight: 0, night: 0, amber: 0, dawn: 0, midnight: 0 };
  const exposure = useRef(light);
  const animate = useRef<() => void>();

  useEffect(() => {
    exposure.current = light;
  }, [light]);

  useEffect(() => {
    const el = canvas.current!;
    const river = water.current!;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const w = WIDTH, h = HEIGHT;
    let frame = 0, timer = 0;
    let pixelAspect = 1, visible = false;
    let current: ReturnType<typeof riverCurrent>;
    let lastWater = -Infinity;

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      window.clearTimeout(timer);
    }

    function render() {
      frame = 0;
      if (document.hidden || !visible || motion.matches || !ctx) return;
      ctx.clearRect(0, h * .32, w, h * .06);

      const now = performance.now();
      const { night, amber } = exposure.current;
      // Limit the water to 20 fps even while a tap ripple is animating.
      if (now - lastWater >= 48) {
        current ??= riverCurrent(river);
        current?.(now / 1000, night, amber);
        lastWater = now;
      }

      if (night < .8) {
        ctx.lineWidth = .95;
        ctx.strokeStyle = "#17202b";
        ctx.globalAlpha = .68 * (1 - night);
        ctx.beginPath();
        for (let i = 0; i < 3; i++) {
          const x = (now * .014 + 228 + i * 18) % (w + 230) - 100;
          const y = h * .35 + Math.sin(i * 2.2) * 8 + Math.sin(now / 1900 + i) * 3;
          const wing = Math.sin(now / 116 + i * 3) * 1.55 - .8;
          ctx.moveTo(x - 3, y + wing);
          ctx.quadraticCurveTo(x - 1, y - .8, x, y + .6);
          ctx.quadraticCurveTo(x + 1, y - .8, x + 3, y + wing);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      const drop = ripple.current;
      if (drop) {
        ctx.clearRect(0, h * waterline - 1, w, h * (1 - waterline) + 1);
        const t = (now - drop.start) / 1150;
        if (t >= 1) ripple.current = null;
        else {
          ctx.save();
          ctx.beginPath();
          ctx.rect(0, h * waterline, w, h * (1 - waterline));
          ctx.clip();
          for (let j = 0; j < 3; j++) {
            const r = (t - j * .09) * w * .14;
            if (r <= 0) continue;
            ctx.beginPath();
            ctx.ellipse(w * drop.x, h * drop.y, r, r * .22 / pixelAspect, 0, 0, 2 * Math.PI);
            ctx.strokeStyle = "rgba(255,238,213," + .75 * (1 - t) + ")";
            ctx.lineWidth = 1.15;
            ctx.stroke();
          }
          ctx.restore();
        }
      }
      timer = window.setTimeout(schedule, ripple.current ? 20 : 44);
    }
    function schedule() {
      window.clearTimeout(timer);
      if (!visible || document.hidden || motion.matches) {
        stop();
        if (motion.matches) {
          ctx?.clearRect(0, 0, w, h);
          river.getContext("2d")?.clearRect(0, 0, river.width, river.height);
        }
        return;
      }
      if (!frame) frame = requestAnimationFrame(render);
    }
    // Compensate for the different glass proportions on phones and desktops.
    const size = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width && height) {
        pixelAspect = (height / h) / (width / w);
        // Keep the same wave scale, but shade fewer pixels on a phone.
        const resolution = width < 250 ? 256 : 400;
        if (river.width !== resolution) {
          river.width = resolution;
          river.height = Math.round(resolution * .225);
        }
        schedule();
      }
    });
    size.observe(el);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(el);
    animate.current = schedule;
    document.addEventListener("visibilitychange", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      size.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", schedule);
      motion.removeEventListener("change", schedule);
      stop();
      animate.current = undefined;
    };
  }, []);

  function makeRipple(event: MouseEvent<HTMLButtonElement>) {
    const box = canvas.current!.getBoundingClientRect();
    // Keyboard activation makes a ripple in the open water.
    const x = event.detail ? (event.clientX - box.left) / box.width : .62;
    const y = event.detail ? (event.clientY - box.top) / box.height : .86;
    ripple.current = { x, y, start: performance.now() };
    animate.current?.();
  }

  return <div className={s.window}>
    <div className={s.landscape}>
      <div className={s.day} style={{ opacity: light.daylight }} />
      <div className={s.night} style={{ opacity: light.night }} />
      <button className={s.water} type="button" aria-label="Make ripples in the river" onClick={makeRipple}>
        <canvas aria-hidden="true" ref={water} width={400} height={90} />
      </button>
    </div>
    <div aria-hidden="true" className={s.tint + " " + s.sunrise} style={{ opacity: light.dawn }} />
    <div aria-hidden="true" className={s.tint + " " + s.sunset} style={{ opacity: light.amber }} />
    <div aria-hidden="true" className={s.tint + " " + s.midnight} style={{ opacity: light.midnight }} />
    <canvas className={s.glass} ref={canvas} width={WIDTH} height={HEIGHT} aria-hidden="true" />
  </div>;
}
