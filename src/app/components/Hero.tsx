"use client";
import { useEffect, useState } from "react";

export default function Hero({ onBookNow }: { onBookNow: () => void }) {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setTimeout(() => setLoaded(true), 100); }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1920&q=90"
          alt="Luxury Salon"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D]/70 via-[#0D0D0D]/50 to-[#0D0D0D]" />
      </div>

      {/* Gold grain overlay */}
      <div className="absolute inset-0 opacity-30 mix-blend-overlay"
        style={{ backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')" }} />

      {/* Content */}
      <div className={`relative z-10 text-center px-4 transition-all duration-1000 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <p className="text-[#C9A84C] text-xs tracking-[0.5em] uppercase mb-6">Welcome to Luxury</p>

        <h1 className="font-display text-6xl sm:text-7xl md:text-9xl text-[#F5F0E8] leading-none mb-2">
          The Art
        </h1>
        <h1 className="font-display italic text-6xl sm:text-7xl md:text-9xl text-[#C9A84C] leading-none mb-8">
          of Beauty
        </h1>

        <p className="text-[#F5F0E8]/60 text-sm tracking-[0.2em] uppercase max-w-md mx-auto mb-12">
          Premium Hair & Beauty Services in the Heart of the City
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button onClick={onBookNow} className="btn-gold px-10 py-4 text-xs rounded-sm w-full sm:w-auto">
            Book Your Session
          </button>
          <a href="#services" className="border border-[#C9A84C]/40 text-[#F5F0E8]/70 hover:text-[#C9A84C] hover:border-[#C9A84C] px-10 py-4 text-xs tracking-[0.2em] uppercase transition-all duration-300 rounded-sm w-full sm:w-auto text-center">
            Our Services
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <div className="w-px h-12 bg-gradient-to-b from-[#C9A84C] to-transparent" />
      </div>
    </section>
  );
}