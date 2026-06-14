"use client";
import { motion } from "framer-motion";

export default function Vision() {
  return (
    <section className="relative overflow-hidden py-12 max-md:py-12 md:py-40">
      <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none" aria-hidden="true">
        <span className="text-[20vw] font-black leading-none tracking-tighter text-white" style={{ opacity: 0.03, fontFamily: "var(--font-playfair)" }}>VISIÓN</span>
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 flex items-center gap-4">
          <span className="font-mono text-[10px] text-zinc-700">05</span>
          <div className="h-px flex-1 bg-zinc-900" />
          <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-700">La visión</span>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-6 text-center">
        <motion.h2 initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} style={{ fontFamily: "var(--font-playfair)" }} className="mb-10 text-5xl font-black leading-tight md:text-7xl lg:text-8xl">
          Una aventura<br />
          <span style={{ WebkitTextStroke: "1px rgba(255,255,255,0.3)", color: "transparent" }}>de ingeniería</span>
        </motion.h2>

        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="mx-auto max-w-md text-zinc-500 leading-relaxed">
          Portix es la prueba de que con curiosidad y disciplina se pueden alcanzar niveles de ingeniería profesional construyendo desde cero. Tardará lo que tenga que tardar — pero la 1.0 será perfecta.
        </motion.p>
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <div className="mt-16 h-px bg-zinc-900" />
      </div>
    </section>
  );
}
