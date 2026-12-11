"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { site } from "@/data/site";

export default function Preloader() {
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setGone(true), 900);
    return () => clearTimeout(t);
  }, []);
  return (
    <div id="pre" className={gone ? "gone" : ""} aria-hidden="true">
      <Image src="/images/img2.png" alt="" width={120} height={120} priority />
      <span>{site.name}</span>
      <i />
    </div>
  );
}
