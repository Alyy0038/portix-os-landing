"use client";

export default function Footer() {
  return (
    <footer className="px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex items-center gap-4">
          <span className="font-mono text-[10px] text-zinc-700">EOF</span>
          <div className="h-px flex-1 bg-zinc-900" />
        </div>

        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-bold tracking-widest text-white">PORTIX OS</p>
            <p className="mt-1 text-xs text-zinc-700">Un sistema operativo construido desde cero.</p>
          </div>

          <div className="flex gap-6">
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-xs text-zinc-600 transition-colors hover:text-white">Inicio</button>
            <button onClick={() => document.getElementById('proyecto')?.scrollIntoView({ behavior: 'smooth' })} className="text-xs text-zinc-600 transition-colors hover:text-white">Proyecto</button>
            <button onClick={() => document.getElementById('galeria')?.scrollIntoView({ behavior: 'smooth' })} className="text-xs text-zinc-600 transition-colors hover:text-white">Galería</button>
            <a href="https://github.com/omarPVP123131/Portix-OS" className="text-xs text-zinc-600 transition-colors hover:text-white">GitHub</a>
          </div>

          <p className="font-mono text-[10px] text-zinc-700">© 2025 Portix OS</p>
        </div>
      </div>
    </footer>
  );
}