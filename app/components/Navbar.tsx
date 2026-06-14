"use client";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/50 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <h1 className="text-xl font-bold tracking-widest text-white">
          PORTIX OS
        </h1>

        <nav className="max-md:hidden flex items-center gap-8">
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-sm text-zinc-400 transition-colors hover:text-white">Inicio</button>
          <button onClick={() => document.getElementById('proyecto')?.scrollIntoView({ behavior: 'smooth' })} className="text-sm text-zinc-400 transition-colors hover:text-white">Proyecto</button>
          <button onClick={() => document.getElementById('galeria')?.scrollIntoView({ behavior: 'smooth' })} className="text-sm text-zinc-400 transition-colors hover:text-white">Galería</button>
          <a href="https://github.com/omarPVP123131/Portix-OS" className="rounded-md border border-zinc-700 px-4 py-1.5 text-sm text-zinc-300 transition-colors hover:border-white hover:text-white">
            GitHub
          </a>
        </nav>

        <button
          onClick={() => setMenuOpen(n => !n)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Menú"
        >
          <span className={`block h-px w-6 bg-white transition-all duration-300 ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`block h-px w-6 bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-px w-6 bg-white transition-all duration-300 ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-zinc-800/50 bg-black/95 px-6 py-6 flex flex-col gap-4">
          <button onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setMenuOpen(false) }} className="text-sm text-zinc-400 hover:text-white text-center">Inicio</button>
          <button onClick={() => { document.getElementById('proyecto')?.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false) }} className="text-sm text-zinc-400 hover:text-white text-center">Proyecto</button>
          <button onClick={() => { document.getElementById('galeria')?.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false) }} className="text-sm text-zinc-400 hover:text-white text-center">Galería</button>
          <a href="https://github.com/omarPVP123131/Portix-OS" className="text-sm text-zinc-400 hover:text-white text-center">GitHub</a>
        </div>
      )}
    </header>
  );
}