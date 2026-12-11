"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { site, navLinks } from "@/data/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav id="nv" className={`${scrolled ? "s" : ""} ${open ? "open" : ""}`}>
      <Link className="br" href="/">
        <Image src="/images/img2.png" alt={`${site.name} logo`} width={50} height={50} priority />
        <span><b>{site.name}</b><small>{site.shortLegal}</small></span>
      </Link>
      <button className="bg" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <i /><i /><i />
      </button>
      <div className="lk">
        {navLinks.map((l) => (
          <Link
            key={l.href}
            className={l.href === "/contact" ? "btn f" : undefined}
            href={l.href}
            onClick={() => setOpen(false)}
          >
            {l.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
