"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { site } from "@/data/site";
import { heroSlides } from "@/data/banners";

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [typing, setTyping] = useState({ slide: 0, count: 0 });
  const slide = heroSlides[activeSlide];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 7500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const title = heroSlides[activeSlide].title;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyping({ slide: activeSlide, count: title.length });
      return;
    }

    let count = 0;
    setTyping({ slide: activeSlide, count });
    const timer = window.setInterval(() => {
      count += 1;
      setTyping({ slide: activeSlide, count });
      if (count >= title.length) window.clearInterval(timer);
    }, 55);
    return () => window.clearInterval(timer);
  }, [activeSlide]);

  const typedTitle = slide.title.slice(0, typing.slide === activeSlide ? typing.count : 0);

  return (
    <header className="hero hero-banner" id="top">
      <div className="hero-banner-images" aria-hidden="true">
        {heroSlides.map((item, index) => (
          <Image
            key={item.img}
            className={`hero-banner-image${index === activeSlide ? " on" : ""}`}
            src={item.img}
            alt=""
            fill
            priority={index === 0}
            sizes="100vw"
          />
        ))}
      </div>
      <div className="hero-banner-wash" aria-hidden="true" />

      <div className="hero-banner-content">
        <motion.div
          className="hero-banner-copy"
          key={activeSlide}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease }}
        >
          <p className="hero-banner-eyebrow">{slide.eyebrow}</p>
          <h1 aria-label={slide.title}>
            <span>{typedTitle}</span>
            {typing.slide === activeSlide && typing.count < slide.title.length && (
              <span className="tw-cursor" aria-hidden="true">|</span>
            )}
          </h1>
          <span className="hero-ornament" aria-hidden="true">
            <i />
            <b>✧</b>
            <i />
          </span>
          <p className="hero-banner-description">{slide.description}</p>
          <Button href="#collections">{slide.cta}</Button>
        </motion.div>
      </div>

      <div className="hero-banner-dots" role="group" aria-label="Choose a banner">
        {heroSlides.map((item, index) => (
          <button
            key={item.img}
            className={index === activeSlide ? "on" : ""}
            onClick={() => setActiveSlide(index)}
            aria-label={`Show banner ${index + 1}: ${item.eyebrow}`}
            aria-current={index === activeSlide ? "true" : undefined}
          />
        ))}
      </div>

      <div className="hero-contact-actions">
        <a className="contact-icon" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="Message us on WhatsApp" title="WhatsApp">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20.4 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20l1.2-4.9a8.4 8.4 0 1 1 16.2-3.6Z" />
            <path d="M8.6 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .5.4l.7 1.7c.1.3.1.5-.1.7l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 2 .3.2.5.2.7 0l.7-.8c.2-.2.4-.3.7-.2l1.6.8c.3.1.4.3.4.5 0 .3-.2 1.1-.7 1.5-.5.4-1.1.6-1.8.4-1-.2-2.2-.8-3.5-2-1.1-1-2-2.3-2.2-3.2-.3-1 .1-1.9.4-2.3Z" />
          </svg>
        </a>
        <a className="contact-icon" href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} aria-label={`Call ${site.name}`} title="Call">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 8.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2.1Z" />
          </svg>
        </a>
      </div>
    </header>
  );
}
