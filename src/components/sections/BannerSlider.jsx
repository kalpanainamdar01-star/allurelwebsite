"use client";
import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import { banners } from "@/data/banners";

export default function BannerSlider() {
  const [k, setK] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (i) => setK((i + banners.length) % banners.length);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setK((i) => (i + 1) % banners.length), 6000);
    return () => clearInterval(t);
  }, [k, paused]);

  return (
    <div className="bn" id="trending" aria-label="Featured banners" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {banners.map((b, i) => (
        <div key={b.title} className={`sd ${i === k ? "on" : ""}`}>
          <div className="im" style={{ backgroundImage: `url(${b.img})` }} />
          <div className="sc">
            <h2>{b.title}</h2>
            <p>{b.text}</p>
            <Button href={b.href}>{b.cta}</Button>
          </div>
        </div>
      ))}
      <button className="ar pv" aria-label="Previous banner" onClick={() => go(k - 1)}>‹</button>
      <button className="ar nx" aria-label="Next banner" onClick={() => go(k + 1)}>›</button>
      <div className="bd">
        {banners.map((b, i) => (
          <button key={b.title} className={i === k ? "on" : ""} onClick={() => go(i)} aria-label={`Show banner ${i + 1}`} />
        ))}
      </div>
    </div>
  );
}
