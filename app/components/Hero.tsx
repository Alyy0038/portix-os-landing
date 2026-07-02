"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden px-8 md:px-16 lg:px-24">
      <div className="absolute inset-0 -z-10" style={{ background: `radial-gradient(ellipse 80% 60% at 20% 50%, rgba(220,220,230,0.07) 0%, transparent 60%), radial-gradient(ellipse 60% 80% at 80% 20%, rgba(150,150,170,0.05) 0%, transparent 50%), #000` }} />
      <div className="absolute inset-0 -z-10 pointer-events-none select-none" aria-hidden="true" style={{ backgroundImage: `linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)`, backgroundSize: "80px 80px" }} />
      <div className="absolute inset-0 -z-10 flex items-center justify-center select-none pointer-events-none" aria-hidden="true">
        <span className="text-[28vw] font-black leading-none tracking-tighter text-white" style={{ opacity: 0.025, fontFamily: "var(--font-playfair)" }}>OS</span>
      </div>
      <div className="absolute right-0 top-0 h-full w-full md:w-[55%] pointer-events-none" aria-hidden="true">
        <img src="/hero-object.webp" alt="" className="h-full w-full object-cover object-center md:object-left" style={{ opacity: 0.65, maskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.3) 25%, black 55%)", WebkitMaskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.3) 25%, black 55%)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #000 0%, transparent 40%)" }} />
        
      </div>
      <div className="absolute top-28 left-8 flex flex-col gap-2" aria-hidden="true">
        <div className="flex items-center gap-2"><div className="h-px w-6 bg-zinc-700" /><span className="text-[9px] uppercase tracking-[0.2em] text-zinc-600">v0.1.0</span></div>
        <div className="h-px w-10 bg-zinc-900" /><div className="h-px w-5 bg-zinc-900" />
      </div>
      <div className="absolute top-28 right-8 flex flex-col items-end gap-2" aria-hidden="true">
        <div className="flex items-center gap-2"><span className="text-[9px] uppercase tracking-[0.2em] text-zinc-600">x86_64</span><div className="h-px w-6 bg-zinc-700" /></div>
        <div className="h-px w-10 bg-zinc-900" /><div className="h-px w-5 bg-zinc-900" />
      </div>
      <div className="absolute inset-5 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-0 w-10 h-10 border-t border-l border-zinc-700/40" />
        <div className="absolute top-0 right-0 w-10 h-10 border-t border-r border-zinc-700/40" />
        <div className="absolute bottom-0 left-0 w-10 h-10 border-b border-l border-zinc-700/40" />
        <div className="absolute bottom-0 right-0 w-10 h-10 border-b border-r border-zinc-700/40" />
      </div>
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex items-center gap-3" aria-hidden="true">
        <div className="h-px w-8 bg-zinc-800" />
        <span className="text-[9px] uppercase tracking-[0.15em] text-zinc-700">19.4326° N — 99.1332° W</span>
        <div className="h-px w-8 bg-zinc-800" />
      </div>
      <div className="relative z-10 max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-4 py-1.5 text-xs text-zinc-400">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-zinc-400" />En desarrollo activo
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }} style={{ fontFamily: "var(--font-playfair)" }} className="mb-6 text-[clamp(4rem,10vw,9rem)] font-black leading-[0.9] tracking-tight text-white">
          Portix<br />
          <span style={{ WebkitTextStroke: "1px rgba(200,200,200,0.4)", color: "transparent" }}>OS</span>
        </motion.h1>
        <motion.div initial={{ scaleX: 0, opacity: 0 }} animate={{ scaleX: 1, opacity: 1 }} transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }} className="mb-8 h-px w-40 origin-left" style={{ background: "linear-gradient(to right, rgba(200,200,200,0.5), transparent)" }} />
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.45 }} className="mb-2 text-xl text-zinc-200 leading-snug max-w-md">
          Un kernel x86_64 escrito en Rust, desde cero.
        </motion.p>
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }} className="mb-10 text-zinc-500 max-w-sm leading-relaxed">
          Desde el arranque hasta la interfaz gráfica — cada línea escrita a mano.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.6 }} className="flex flex-wrap gap-4">
          <button onClick={() => document.getElementById('proyecto')?.scrollIntoView({ behavior: 'smooth' })} className="rounded-lg bg-white px-7 py-3 text-sm font-semibold text-black transition-all duration-200 hover:bg-zinc-100 active:scale-95">Ver Proyecto</button>
          <a href="https://github.com/omarPVP123131/Portix-OS" className="rounded-lg border border-zinc-800 px-7 py-3 text-sm font-semibold text-zinc-400 transition-all duration-200 hover:border-zinc-600 hover:text-white active:scale-95">GitHub →</a>
        </motion.div>
      </div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 1.0 }} className="absolute bottom-8 left-8 flex flex-col items-start gap-2 text-zinc-600" aria-hidden="true">
        <span className="text-[9px] uppercase tracking-[0.2em]">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }} className="text-base">↓</motion.div>
      </motion.div>
    </section>
  );
}