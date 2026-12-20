"use client";

import { useEffect, useRef, useState } from "react";

/** Decorative looping background video. Respects prefers-reduced-motion and Save-Data: then only the poster image (rendered underneath) shows. */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [show, setShow] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const update = () => setShow(!reduce.matches && !saveData);
    update();
    reduce.addEventListener("change", update);
    return () => reduce.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!show || !v) return;
    v.play().catch(() => {});
  }, [show]);

  if (!show) return null;
  return (
    <video
      ref={ref}
      aria-hidden
      tabIndex={-1}
      muted
      loop
      playsInline
      autoPlay
      preload="auto"
      onPlaying={() => setPlaying(true)}
      className={`absolute inset-0 h-full w-full object-cover object-[70%_50%] transition-opacity duration-700 ${playing ? "opacity-100" : "opacity-0"}`}
    >
      <source src="/video/hero-loop.webm" type="video/webm" />
      <source src="/video/hero-loop.mp4" type="video/mp4" />
    </video>
  );
}
