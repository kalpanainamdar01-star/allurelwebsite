"use client";
import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";

/** Counts from 0 to `to` when scrolled into view. */
export default function Counter({ to }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, { duration: 2, ease: "easeOut", onUpdate: (v) => setValue(Math.round(v)) });
    return () => controls.stop();
  }, [inView, to]);

  return <b ref={ref}>{value}</b>;
}
