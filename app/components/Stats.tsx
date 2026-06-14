"use client";
import { useState, useEffect, useRef } from "react";

function useCountUp(target: number, duration: number = 2000) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(ease * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, target, duration]);

  return { count, ref };
}

function StatItem({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { count, ref } = useCountUp(value, 1800);
  return (
    <div ref={ref} className="flex flex-col items-start gap-3">
      <div className="text-[clamp(3rem,8vw,6rem)] font-black leading-none tracking-tight text-white" style={{ fontFamily: "var(--font-playfair)" }}>
        {count}<span style={{ WebkitTextStroke: "1px rgba(255,255,255,0.3)", color: "transparent", fontSize: "0.8em" }}>{suffix}</span>
      </div>
      <p className="text-xs uppercase tracking-[0.2em] text-zinc-600">{label}</p>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
      <div className="mb-12 flex items-center gap-4">
        <span className="font-mono text-[10px] text-zinc-700">04.5</span>
        <div className="h-px flex-1 bg-zinc-900" />
        <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-700">En números</span>
      </div>
      <div className="grid grid-cols-2 gap-12 md:grid-cols-4">
        <StatItem value={8} suffix=" drivers" label="Drivers funcionales" />
        <StatItem value={5} suffix=" pestañas" label="Interfaz de usuario" />
        <StatItem value={64} suffix="-bit" label="Arquitectura x86" />
        <StatItem value={100} suffix="%" label="Código propio" />
      </div>
    </section>
  );
}
