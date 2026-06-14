"use client";
import { motion } from "framer-motion";

export default function Historia() {
  return (
    <section id="proyecto" className="mx-auto max-w-5xl px-6 py-24">
      <div className="mb-20 flex items-start gap-6">
        <span className="mt-1 text-xs font-mono text-zinc-700 select-none" aria-hidden="true">02</span>
        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.2em] text-zinc-600">El origen</p>
          <h2 className="text-4xl font-black leading-tight md:text-5xl" style={{ fontFamily: "var(--font-playfair)" }}>
            ¿Cómo comenzó<br />Portix?
          </h2>
        </div>
      </div>

      <div className="relative pl-12">
        <div className="absolute left-0 top-2 h-full w-px" style={{ background: "linear-gradient(to bottom, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.1) 60%, transparent 100%)" }} />

        <motion.div className="relative mb-16" initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
          <div className="absolute -left-[49px] top-1 flex h-5 w-5 items-center justify-center">
            <div className="h-2 w-2 rounded-full bg-zinc-600 ring-4 ring-black" />
          </div>
          <p className="mb-1 text-[10px] uppercase tracking-[0.2em] text-zinc-600">El inicio</p>
          <h3 className="mb-3 text-xl font-semibold text-white">Nació una idea</h3>
          <p className="max-w-lg text-zinc-500 leading-relaxed">
            El objetivo inicial era uno solo: mostrar "Hola Mundo" en VGA usando ASM y Rust. Entender el booteo desde cero, ver código propio ejecutándose directamente sobre el hardware.
          </p>
        </motion.div>

        <motion.div className="relative mb-16" initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}>
          <div className="absolute -left-[49px] top-1 flex h-5 w-5 items-center justify-center">
            <div className="h-2 w-2 rounded-full bg-zinc-600 ring-4 ring-black" />
          </div>
          <p className="mb-1 text-[10px] uppercase tracking-[0.2em] text-zinc-600">El proceso</p>
          <h3 className="mb-3 text-xl font-semibold text-white">Primeras líneas de código</h3>
          <p className="max-w-lg text-zinc-500 leading-relaxed">
            Cuatro preguntas lo desencadenaron todo: ¿cómo pasa la CPU de Real Mode a Long Mode? ¿Cómo se escribe texto en memoria VGA? ¿Cómo se enlaza ASM con Rust sin libc? Lo que empezó como experimento terminó en una arquitectura completa.
          </p>
        </motion.div>

        <motion.div className="relative" initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}>
          <div className="absolute -left-[49px] top-1 flex h-5 w-5 items-center justify-center">
            <div className="h-3 w-3 rounded-full bg-white ring-4 ring-black" />
            <div className="absolute h-5 w-5 animate-ping rounded-full bg-white opacity-20" />
          </div>
          <p className="mb-1 text-[10px] uppercase tracking-[0.2em] text-zinc-400">Hoy</p>
          <h3 className="mb-3 text-xl font-semibold text-white">En construcción activa</h3>
          <p className="max-w-lg text-zinc-500 leading-relaxed">
            Bootloader propio (BIOS + UEFI), gestión de memoria Buddy System, drivers ATA/FAT32/PCI/PS2, framebuffer con doble buffer, y una UI de 5 pestañas — todo escrito en Rust puro, sin una sola línea de código externo.
          </p>
        </motion.div>
      </div>
    </section>
  );
}