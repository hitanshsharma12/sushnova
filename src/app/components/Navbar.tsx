"use client";

import { useState, useEffect } from "react";
import { Menu, X, Scissors } from "lucide-react";

export default function Navbar({ onBookNow }: { onBookNow: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = ["Services", "Gallery", "Testimonials", "Visit Us"];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0D0D0D]/95 backdrop-blur-md py-3 shadow-lg shadow-black/50"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Scissors className="text-[#C9A84C] w-5 h-5" />
          <span className="font-display text-2xl text-[#C9A84C] tracking-widest">
            SUSHNOVA
          </span>
          <span className="font-display text-2xl text-[#F5F0E8] tracking-widest">
            GLAM
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-xs tracking-[0.2em] uppercase text-[#F5F0E8]/70 hover:text-[#C9A84C] transition-colors duration-300"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Book Now + Hamburger */}
        <div className="flex items-center gap-4">
          <button
            onClick={onBookNow}
            className="hidden md:block btn-gold px-6 py-2.5 text-xs rounded-sm"
          >
            Book Now
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-[#C9A84C]"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#0D0D0D]/98 backdrop-blur-md border-t border-[#C9A84C]/20 py-6 px-6 flex flex-col gap-6">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => setMenuOpen(false)}
              className="text-sm tracking-[0.2em] uppercase text-[#F5F0E8]/70 hover:text-[#C9A84C] transition-colors"
            >
              {link}
            </a>
          ))}

          <button
            onClick={() => {
              onBookNow();
              setMenuOpen(false);
            }}
            className="btn-gold px-6 py-3 text-xs rounded-sm w-full"
          >
            Book Now
          </button>
        </div>
      )}
    </nav>
  );
}