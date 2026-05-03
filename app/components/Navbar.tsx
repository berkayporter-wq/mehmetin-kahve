"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#3E2723] shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <span className="text-[#F5F0E8] font-bold text-lg tracking-tight">
            Mehmet'in Kahve
          </span>
          <span className="hidden sm:block text-[#B87333] text-base">☕</span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          <span className="text-[#F5F0E8]/70 text-sm">Her gün 08:00–22:00</span>
          <a
            href="tel:05551234567"
            className="bg-[#B87333] text-[#F5F0E8] px-5 py-2 rounded-full text-sm font-semibold hover:bg-[#D4944A] transition-colors"
          >
            <Phone className="inline w-4 h-4 mr-1.5 -mt-0.5" />
            0555 123 45 67
          </a>
        </nav>

        <button
          className="md:hidden text-[#F5F0E8] p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Menüyü aç/kapat"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-[#3E2723] border-t border-[#5D4037] px-4 py-4 space-y-3">
          <p className="text-[#F5F0E8]/70 text-sm">Her gün 08:00–22:00</p>
          <a
            href="tel:05551234567"
            className="block bg-[#B87333] text-[#F5F0E8] px-5 py-3 rounded-full text-sm font-semibold text-center"
            onClick={() => setIsOpen(false)}
          >
            Ara: 0555 123 45 67
          </a>
          <a
            href="https://maps.google.com/?q=Caferağa+Mah.+Moda+Cad.+No:42+Kadıköy+İstanbul"
            target="_blank"
            rel="noopener noreferrer"
            className="block border border-[#B87333] text-[#B87333] px-5 py-3 rounded-full text-sm font-semibold text-center"
            onClick={() => setIsOpen(false)}
          >
            Yol Tarifi Al
          </a>
        </div>
      )}
    </header>
  );
}
