"use client";

import { motion } from "framer-motion";
import { Star, Phone } from "lucide-react";

const testimonials = [
  {
    name: "Ayşe K.",
    text: "Kadıköy'de gerçek bir specialty coffee. Mehmet harika!",
    stars: 5,
  },
  {
    name: "Burak T.",
    text: "V60 demlemesi şehirdeki en iyilerinden. Kesinlikle tavsiye.",
    stars: 5,
  },
  {
    name: "Selin M.",
    text: "Atmosfer çok sıcak, laptop ile rahatça çalışıyorum.",
    stars: 5,
  },
  {
    name: "Cem D.",
    text: "Çekirdekleri eve aldım, kahveden anlıyorlar gerçekten.",
    stars: 5,
  },
];

export default function SocialProof() {
  return (
    <section className="py-20 md:py-32 bg-[#F5F0E8]">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <span className="text-[#B87333] text-sm font-semibold uppercase tracking-widest">
            Yorumlar
          </span>
          <h2 className="mt-3 text-3xl md:text-5xl font-semibold text-[#3E2723] tracking-tight">
            Komşularımız Ne Diyor?
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-[#EDE7D9] rounded-2xl p-5 border border-[#3E2723]/5"
            >
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <Star
                    key={j}
                    className="w-4 h-4 fill-[#B87333] text-[#B87333]"
                  />
                ))}
              </div>
              <p className="text-[#3E2723] text-sm leading-relaxed mb-4">
                "{t.text}"
              </p>
              <p className="text-[#3E2723]/45 text-xs font-semibold uppercase tracking-wide">
                — {t.name}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA — 2. konum */}
        <div className="text-center">
          <p className="text-[#3E2723]/55 mb-6 text-lg">
            Siz de bu deneyimi yaşayın.
          </p>
          <a
            href="tel:05551234567"
            className="inline-flex items-center gap-2 bg-[#B87333] text-[#F5F0E8] px-8 py-4 rounded-full text-base font-semibold hover:bg-[#D4944A] transition-colors"
          >
            <Phone size={18} />
            Rezervasyon: 0555 123 45 67
          </a>
        </div>
      </div>
    </section>
  );
}
