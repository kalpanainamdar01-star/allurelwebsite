"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import Button from "@/components/ui/Button";

const cards = [
  { cls: "f2", img: "img23.jpg", alt: "Model wearing a burgundy saree with gold embroidery" },
  { cls: "f1", img: "img24.jpg", alt: "Model wearing a teal embroidered gown" },
  { cls: "f3", img: "img25.jpg", alt: "Model wearing a gold embroidered lehenga" },
];

export default function ParallaxBanner() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <div className="ban" ref={ref}>
      <motion.div className="bg" style={{ y }} />
      <div className="bt">
        <div>
          <h2>Woven in gold.<br />Worn with grace.</h2>
          <Button href="#visit" variant="outline">Visit our store</Button>
        </div>
        <div className="fan">
          {cards.map((c) => (
            <div key={c.cls} className={`fc ${c.cls}`}>
              <Image className="il" src={`/images/${c.img}`} alt={c.alt} width={300} height={360} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
