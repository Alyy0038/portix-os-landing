"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const slides = [
  { label: "TERMINAL", desc: "Interfaz de línea de comandos", img: "/terminal.jpeg" },
  { label: "SISTEMA", desc: "Panel de estado: CPU, memoria y almacenamiento", img: "/system.jpeg" },
  { label: "MEMORY MAP", desc: "Gestión de memoria Buddy System (placeholder)", img: "/1.png" },
  { label: "BOOTLOADER", desc: "Arranque BIOS + UEFI (placeholder)", img: "/2.png" },
];

export default function Galeria() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(n => (n + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent(n => (n - 1 + slides.length) % slides.length);
  const next = () => setCurrent(n => (n + 1) % slides.length);

  return (
    <section id="galeria" className="mx-auto max-w-7xl px-6 py-24">
      <div className="mb-12 flex items-start gap-6">
        <span className="mt-1 text-xs font-mono text-zinc-700 select-none" aria-hidden="true">03</span>
        <div className="flex-1 flex items-end justify-between">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-zinc-600">El sistema</p>
            <h2 className="text-4xl font-black leading-tight md:text-5xl" style={{ fontFamily: "var(--font-playfair)" }}>
  Capturas del{" "}
<span style={{ WebkitTextStroke: "1px rgba(255,255,255,0.25)", color: "transparent" }}>sistema</span>
</h2>
          </div>
          <span className="font-mono text-xs text-zinc-700 mb-2">
            {String(current + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </span>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-zinc-900">
        <motion.div key={current} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} className="relative h-[28rem] md:h-[36rem] bg-zinc-950">
          <img src={slides[current].img} alt={slides[current].label} className="h-full w-full object-cover" />
          <div className="absolute bottom-0 left-0 right-0 p-6" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)" }}>
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-500 mb-1">{slides[current].label}</p>
            <p className="text-sm text-zinc-300">{slides[current].desc}</p>
          </div>
        </motion.div>
        <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800 bg-black/60 text-zinc-400 backdrop-blur-sm transition-all hover:border-zinc-600 hover:text-white">←</button>
        <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800 bg-black/60 text-zinc-400 backdrop-blur-sm transition-all hover:border-zinc-600 hover:text-white">→</button>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)} className={`h-px transition-all duration-300 ${i === current ? "w-8 bg-white" : "w-4 bg-zinc-700 hover:bg-zinc-500"}`} />
          ))}
        </div>
        <p className="text-xs text-zinc-700 font-mono">Auto · 4s</p>
      </div>
    </section>
  );
}