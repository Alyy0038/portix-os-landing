"use client";
import Navbar from "@/app/components/Navbar";
import Ticker from "@/app/components/Ticker";  // ← nueva línea
import Hero from "@/app/components/Hero";
import Historia from "@/app/components/Historia";
import Galeria from "@/app/components/Galeria";
import Caracteristicas from "@/app/components/Caracteristicas";
import Stats from "@/app/components/Stats";
import Vision from "@/app/components/Vision";
import CTA from "@/app/components/CTA";
import Footer from "@/app/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />
      <Ticker />   {/* ← nueva línea */}
      <Hero />
      <Historia />
      <Galeria />
      <Caracteristicas />
      <Stats />
      <Vision />
      <CTA />
      <Footer />
    </main>
  );
}