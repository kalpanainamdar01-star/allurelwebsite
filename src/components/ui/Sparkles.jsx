"use client";
import { useEffect, useRef } from "react";

/** Floating gold sparkles drawn on a canvas behind the hero. */
export default function Sparkles({ count = 55 }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dots = Array.from({ length: count }, () => ({
      x: Math.random(), y: Math.random(), r: Math.random() * 2 + 0.6,
      v: Math.random() * 0.0004 + 0.0001, a: Math.random() * 6,
    }));
    let w = 0, h = 0, raf;
    const resize = () => { w = canvas.width = canvas.offsetWidth; h = canvas.height = canvas.offsetHeight; };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      dots.forEach((p) => {
        p.y -= p.v; p.a += 0.03;
        if (p.y < 0) p.y = 1;
        ctx.fillStyle = `rgba(240,213,138,${0.25 + 0.35 * Math.sin(p.a)})`;
        ctx.beginPath(); ctx.arc(p.x * w, p.y * h, p.r, 0, 7); ctx.fill();
      });
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    resize(); draw();
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [count]);

  return <canvas ref={ref} aria-hidden="true" />;
}
