"use client";

import { motion } from "framer-motion";
import { Phone, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-[#3E2723] flex flex-col overflow-hidden">
      {/* Subtle dot texture */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `radial-gradient(circle, #F5F0E8 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />

      {/* Copper glow top-right */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-[#B87333] opacity-[0.07] blur-[120px] -translate-y-1/4 translate-x-1/4" />

      {/* Content */}
      <div className="relative flex-1 flex items-center">
        <div className="max-w-6xl mx-auto px-4 md:px-8 pt-28 pb-20 w-full">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-[#B87333]/15 border border-[#B87333]/35 text-[#B87333] px-4 py-1.5 rounded-full text-sm font-medium mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-[#B87333]" />
              Kadıköy / Moda · Specialty Coffee
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold text-[#F5F0E8] leading-[1.1] tracking-tight mb-6"
            >
              Her Fincan,
              <br />
              <span className="text-[#B87333]">Bir Anlık</span>
              <br />
              Huzur
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg md:text-xl text-[#F5F0E8]/65 leading-relaxed mb-10 max-w-lg"
            >
              Single origin çekirdekler, el demlemesi teknikleri ve İtalya'da
              yıllar geçirmiş bir barista. Moda'da gerçek specialty coffee
              deneyimi.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="tel:05551234567"
                className="inline-flex items-center justify-center gap-2 bg-[#B87333] text-[#F5F0E8] px-8 py-4 rounded-full text-base font-semibold hover:bg-[#D4944A] transition-colors"
              >
                <Phone size={18} />
                Rezervasyon: 0555 123 45 67
              </a>
              <a
                href="https://maps.google.com/?q=Caferağa+Mah.+Moda+Cad.+No:42+Kadıköy+İstanbul"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[#F5F0E8]/25 text-[#F5F0E8] px-8 py-4 rounded-full text-base font-semibold hover:bg-[#F5F0E8]/10 transition-colors"
              >
                <MapPin size={18} />
                Yol Tarifi Al
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="mt-8 text-[#F5F0E8]/35 text-sm"
            >
              Caferağa Mah. Moda Cad. No:42, Kadıköy · Her gün 08:00–22:00
            </motion.p>
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="relative h-12 overflow-hidden">
        <svg
          viewBox="0 0 1440 48"
          className="absolute bottom-0 w-full fill-[#F5F0E8]"
          preserveAspectRatio="none"
        >
          <path d="M0,48 C360,0 1080,0 1440,48 L1440,48 L0,48 Z" />
        </svg>
      </div>
    </section>
  );
}
