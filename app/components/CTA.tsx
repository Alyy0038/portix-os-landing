"use client";
import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="relative overflow-hidden py-12 max-md:py-12 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 flex items-center gap-4">
          <span className="font-mono text-[10px] text-zinc-700">06</span>
          <div className="h-px flex-1 bg-zinc-900" />
          <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-700">Código abierto</span>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-6">
        <motion.h2 initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} style={{ fontFamily: "var(--font-playfair)" }} className="mb-6 text-5xl font-black leading-tight md:text-6xl lg:text-7xl">
          Explora el<br />
          <span style={{ WebkitTextStroke: "1px rgba(255,255,255,0.3)", color: "transparent" }}>proyecto</span>
        </motion.h2>

        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <motion.p initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="max-w-sm text-zinc-500 leading-relaxed">
            Todo el código está disponible. Revisa cómo está construido, aprende del proceso y sigue su evolución.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }} className="flex flex-wrap gap-4">
            <a href="https://github.com/omarPVP123131/Portix-OS" className="rounded-lg bg-white px-7 py-3 text-sm font-semibold text-black transition-all duration-200 hover:bg-zinc-200 active:scale-95">
              Visitar GitHub
            </a>
            <a href="/docs" className="rounded-lg border border-zinc-800 px-7 py-3 text-sm font-semibold text-zinc-400 transition-all duration-200 hover:border-zinc-600 hover:text-white active:scale-95">
              Ver documentación
            </a>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <div className="mt-16 h-px bg-zinc-900" />
      </div>
    </section>
  );
}