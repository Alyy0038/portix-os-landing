"use client";
import { motion } from "framer-motion";
import { Cpu, BookOpen, Zap } from "lucide-react";

export default function Caracteristicas() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="mb-16 flex items-start gap-6">
        <span className="mt-1 text-xs font-mono text-zinc-700 select-none" aria-hidden="true">04</span>
        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.2em] text-zinc-600">El proyecto</p>
          <h2 className="text-4xl font-black leading-tight md:text-5xl" style={{ fontFamily: "var(--font-playfair)" }}>
            ¿Por qué Portix?
          </h2>
        </div>
      </div>

      <div className="grid gap-px md:grid-cols-3 border border-zinc-900 rounded-2xl overflow-hidden">
        <motion.article initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} className="group relative bg-zinc-950 p-8 transition-colors duration-500 hover:bg-zinc-900">
          <span className="mb-6 block font-mono text-[10px] tracking-[0.2em] text-zinc-700">01</span>
          <Cpu className="mb-4 h-6 w-6 text-zinc-500 transition-colors group-hover:text-white" />
          <h3 className="mb-3 text-lg font-semibold text-white">Construido desde cero</h3>
          <p className="text-sm text-zinc-600 leading-relaxed group-hover:text-zinc-400 transition-colors">
            Sin Linux, sin libc, sin GRUB. Desde el MBR hasta la interfaz gráfica — cada byte existe porque fue escrito para este proyecto. Rust nightly en modo freestanding puro.
          </p>
          <div className="absolute bottom-0 left-0 h-px w-0 bg-white transition-all duration-500 group-hover:w-full" />
        </motion.article>

        <motion.article initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }} className="group relative bg-zinc-950 p-8 transition-colors duration-500 hover:bg-zinc-900">
          <span className="mb-6 block font-mono text-[10px] tracking-[0.2em] text-zinc-700">02</span>
          <BookOpen className="mb-4 h-6 w-6 text-zinc-500 transition-colors group-hover:text-white" />
          <h3 className="mb-3 text-lg font-semibold text-white">Aprendizaje continuo</h3>
          <p className="text-sm text-zinc-600 leading-relaxed group-hover:text-zinc-400 transition-colors">
            CPU modes, paginación, gestión de interrupciones, drivers de hardware real. Portix es una universidad de sistemas en código — cada commit enseña algo que ningún curso cubre.
          </p>
          <div className="absolute bottom-0 left-0 h-px w-0 bg-white transition-all duration-500 group-hover:w-full" />
        </motion.article>

        <motion.article initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }} className="group relative bg-zinc-950 p-8 transition-colors duration-500 hover:bg-zinc-900">
          <span className="mb-6 block font-mono text-[10px] tracking-[0.2em] text-zinc-700">03</span>
          <Zap className="mb-4 h-6 w-6 text-zinc-500 transition-colors group-hover:text-white" />
          <h3 className="mb-3 text-lg font-semibold text-white">Evolución constante</h3>
          <p className="text-sm text-zinc-600 leading-relaxed group-hover:text-zinc-400 transition-colors">
            Paginación virtual, scheduler de procesos, networking. El principio que guía cada decisión sigue siendo el mismo: pureza técnica, cero capas innecesarias. La v1.0 será perfecta.
          </p>
          <div className="absolute bottom-0 left-0 h-px w-0 bg-white transition-all duration-500 group-hover:w-full" />
        </motion.article>
      </div>
    </section>
  );
}