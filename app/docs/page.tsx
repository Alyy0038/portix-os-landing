"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/app/components/Navbar";

const sections = [
  {
    id: "que-es",
    num: "01",
    label: "¿Qué es Portix?",
    badge: "Estable",
    content: {
      intro:
        "Portix es un sistema operativo experimental de 64 bits escrito completamente en Rust freestanding. No usa Linux, no usa libc, no depende de ningún bootloader de terceros — cada pieza, desde el sector de arranque hasta la interfaz, fue construida específicamente para este proyecto.",
      facts: [
        { label: "Arquitectura objetivo", value: "x86_64" },
        { label: "Lenguaje principal", value: "Rust (nightly)" },
        { label: "Bootloader", value: "Propio, en ensamblador" },
        { label: "Modo de CPU", value: "Long Mode (64-bit)" },
        { label: "Modos de arranque", value: "BIOS Legacy + UEFI" },
        { label: "Interfaz", value: "Framebuffer propio, 5 pestañas" },
      ],
      extra:
        "El proyecto nació de una pregunta simple: entender cómo arranca una computadora desde cero, sin frameworks intermedios. Lo que empezó como un experimento para mostrar texto en pantalla se convirtió en una arquitectura completa de sistema operativo, guiada siempre por el mismo principio: pureza técnica y cero capas innecesarias.",
    },
  },
  {
    id: "arranque",
    num: "02",
    label: "Arranque del sistema",
    badge: "Funcional",
    content: {
      intro:
        "Portix puede arrancar tanto en máquinas con firmware BIOS tradicional como en equipos modernos con UEFI, usando dos rutas de arranque completamente independientes construidas desde cero.",
      facts: [
        { label: "Vía BIOS", value: "Sector de arranque de 512 bytes que carga una segunda etapa, activa modo gráfico VESA y transfiere el control al kernel." },
        { label: "Vía UEFI", value: "Loader propio en Rust que lee el kernel desde una partición FAT32 y arranca sin usar ninguna librería externa." },
        { label: "Compatibilidad gráfica", value: "Si el modo gráfico moderno (GOP) no está disponible, el sistema cae automáticamente a un modo de video alternativo (VBE) para asegurar que la pantalla siempre funcione." },
      ],
      extra:
        "Este doble camino de arranque es una de las partes más delicadas del proyecto, porque cada ruta debe preparar la memoria y el procesador de forma distinta antes de entregarle el control al mismo kernel.",
    },
  },
  {
    id: "memoria",
    num: "03",
    label: "Gestión de memoria",
    badge: "Estable",
    content: {
      intro:
        "El kernel administra su propia memoria mediante un asignador tipo Buddy System, un método clásico de sistemas operativos que divide la memoria en bloques de tamaños potencia de 2, permitiendo reservar y liberar espacio de forma eficiente y con mínima fragmentación.",
      facts: [
        { label: "Estado", value: "Estable y en uso activo por el kernel." },
        { label: "Monitoreo", value: "El uso de memoria en tiempo real se puede ver desde la pestaña 'System' de la interfaz." },
        { label: "Próximo paso", value: "Paginación virtual con mapeo de identidad (en roadmap)." },
      ],
    },
  },
  {
    id: "drivers",
    num: "04",
    label: "Drivers",
    badge: "Funcional",
    content: {
      intro:
        "Portix incluye drivers propios para los componentes esenciales de una PC x86, todos escritos en Rust puro, sin capas de abstracción de terceros.",
      facts: [
        { label: "Almacenamiento", value: "Driver ATA con soporte LBA48 y sistema de archivos FAT32 con lectura y escritura completas." },
        { label: "Sistema de archivos", value: "Capa VFS que unifica el acceso a distintos sistemas de archivos." },
        { label: "Bus PCI", value: "Escaneo completo de dispositivos conectados." },
        { label: "Entrada", value: "Teclado y mouse PS/2 funcionando por interrupciones." },
        { label: "Temporizador", value: "PIT configurado a 100 Hz para el control de tiempo del sistema." },
        { label: "Depuración", value: "Puerto serial con niveles de log y volcado hexadecimal para diagnóstico." },
      ],
    },
  },
  {
    id: "interfaz",
    num: "05",
    label: "Gráficos e interfaz",
    badge: "Funcional",
    content: {
      intro:
        "La interfaz de Portix se dibuja directamente sobre un framebuffer propio, con doble buffer para evitar parpadeos y un sistema de capas proporcional que no depende de coordenadas fijas.",
      facts: [
        { label: "System", value: "Telemetría en vivo de CPU, memoria y heap." },
        { label: "Terminal", value: "Consola interactiva con comandos de disco y archivos." },
        { label: "Devices", value: "Listado de dispositivos PCI y ATA detectados." },
        { label: "IDE", value: "Editor de texto integrado, estilo nano." },
        { label: "Explorer", value: "Navegador de archivos sobre el sistema FAT32." },
      ],
    },
  },
  {
    id: "roadmap",
    num: "06",
    label: "Estado y roadmap",
    badge: "En desarrollo",
    content: {
      intro:
        "Portix está en fase activa de desarrollo y cambia constantemente. Esta sección se actualiza según avanza el proyecto, así que refleja el estado más reciente en lugar de una versión final cerrada.",
      facts: [
        { label: "Formatos de imagen soportados", value: "UEFI, modo dual (BIOS + UEFI), imagen de disco cruda, y formatos compatibles con VMware." },
        { label: "Entornos de prueba", value: "QEMU, VMware, y cualquier hipervisor compatible con VMDK o ISO." },
        { label: "Filosofía del proyecto", value: "Cada componente se construye desde cero, priorizando entender y controlar cada capa del sistema por encima de la velocidad de desarrollo." },
      ],
      extra:
        "El autor del kernel resume el enfoque del proyecto así: tardará lo que tenga que tardar, pero la versión 1.0 será perfecta.",
    },
  },
];

const badgeColor: Record<string, string> = {
  "Estable": "text-emerald-500 border-emerald-900",
  "Funcional": "text-sky-500 border-sky-900",
  "En desarrollo": "text-amber-500 border-amber-900",
};

export default function DocsPage() {
  const [active, setActive] = useState("que-es");
  const current = sections.find((s) => s.id === active)!;

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="mx-auto max-w-7xl px-6 py-12 flex gap-12 max-md:flex-col">

        {/* Sidebar */}
        <aside className="max-md:hidden w-56 shrink-0">
          <div className="sticky top-24">
            <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-700">
              Secciones
            </p>
            <nav className="flex flex-col gap-1">
              {sections.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActive(s.id)}
                  className={`flex items-center gap-3 rounded px-3 py-2 text-left text-sm transition-all duration-200 ${
                    active === s.id
                      ? "bg-zinc-900 text-white"
                      : "text-zinc-600 hover:text-zinc-300"
                  }`}
                >
                  <span className="font-mono text-[10px] text-zinc-700">{s.num}</span>
                  {s.label}
                </button>
              ))}
            </nav>

            <div className="mt-10 border-t border-zinc-900 pt-6">
              <a
                href="https://github.com/omarPVP123131/Portix-OS"
                className="flex items-center gap-2 text-xs text-zinc-600 hover:text-white transition-colors"
              >
                <span>↗</span> Ver en GitHub
              </a>
              <a
                href="/"
                className="mt-3 flex items-center gap-2 text-xs text-zinc-600 hover:text-white transition-colors"
              >
                <span>←</span> Volver al inicio
              </a>
            </div>
          </div>
        </aside>

        {/* Mobile nav */}
        <div className="md:hidden flex gap-2 overflow-x-auto pb-2">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              className={`shrink-0 rounded px-3 py-1.5 text-xs transition-all ${
                active === s.id
                  ? "bg-zinc-800 text-white"
                  : "text-zinc-600 border border-zinc-800"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Main content */}
        <main className="flex-1 min-w-0">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Header */}
            <div className="mb-10 border-b border-zinc-900 pb-8">
              <div className="mb-4 flex items-center gap-3">
                <span className="font-mono text-[10px] text-zinc-700">{current.num}</span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest ${badgeColor[current.badge]}`}
                >
                  {current.badge}
                </span>
              </div>
              <h1
                className="mb-4 text-4xl font-black leading-tight"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {current.label}
              </h1>
              <p className="max-w-2xl text-zinc-500 leading-relaxed">
                {current.content.intro}
              </p>
            </div>

            {/* Facts / description list */}
            <div className="flex flex-col gap-4">
              {current.content.facts.map((f, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-zinc-900 bg-zinc-950/50 px-5 py-4"
                >
                  <p className="mb-1 font-mono text-[10px] uppercase tracking-widest text-zinc-600">
                    {f.label}
                  </p>
                  <p className="text-sm text-zinc-300 leading-relaxed">{f.value}</p>
                </div>
              ))}
            </div>

            {/* Extra note */}
            {current.content.extra && (
              <p className="mt-8 max-w-2xl text-sm italic text-zinc-500 leading-relaxed border-l-2 border-zinc-800 pl-4">
                {current.content.extra}
              </p>
            )}

            {/* Footer nav */}
            <div className="mt-12 flex items-center justify-between border-t border-zinc-900 pt-8">
              {sections.findIndex((s) => s.id === active) > 0 ? (
                <button
                  onClick={() =>
                    setActive(
                      sections[sections.findIndex((s) => s.id === active) - 1].id
                    )
                  }
                  className="text-sm text-zinc-600 hover:text-white transition-colors"
                >
                  ← Anterior
                </button>
              ) : <div />}
              {sections.findIndex((s) => s.id === active) < sections.length - 1 ? (
                <button
                  onClick={() =>
                    setActive(
                      sections[sections.findIndex((s) => s.id === active) + 1].id
                    )
                  }
                  className="text-sm text-zinc-600 hover:text-white transition-colors"
                >
                  Siguiente →
                </button>
              ) : <div />}
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}