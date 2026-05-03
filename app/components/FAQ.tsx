"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Rezervasyon gerekli mi?",
    a: "Hafta içi için rezervasyon şart değil. Ancak hafta sonu brunch'ta yer garantisi için önceden arayın: 0555 123 45 67.",
  },
  {
    q: "Specialty coffee nedir, normal kahveden farkı ne?",
    a: "Specialty coffee; 100 puan üzerinden 80+ puan alan, kusursuz seçilmiş çekirdeklerden yapılan kahvedir. Fabrika üretimi değil, küçük çiftliklerden izlenebilir tedarik zinciriyle gelir.",
  },
  {
    q: "Laptop ile çalışmak için yer var mı?",
    a: "Evet, mekanımız freelancer'lar ve uzaktan çalışanlar düşünülerek tasarlandı. Priz ve güçlü Wi-Fi mevcut, saatlerce rahatça oturabilirsiniz.",
  },
  {
    q: "Brunch hangi günler servis ediliyor?",
    a: "Hafta sonu (Cumartesi ve Pazar) 09:00–14:00 saatleri arasında özel brunch menüsü sunuyoruz. Menü sezonluk değişir.",
  },
  {
    q: "Çekirdek satın alabilir miyim?",
    a: "Evet! Beğendiğiniz çekirdeği 100g, 250g veya 1kg olarak eve götürebilirsiniz. Öğütülmüş veya tam çekirdek, hangi demlemede kullanacağınızı söyleyin önerelim.",
  },
  {
    q: "Barista atölyeleri ne zaman düzenleniyor?",
    a: "Ayda bir düzenleniyor. Tarih ve içerik Instagram'da (@mehmetinkahve) duyuruluyor. Erken kaydolmanızı öneririz, kontenjan sınırlı.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-20 md:py-32 bg-[#EDE7D9]">
      <div className="max-w-3xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <span className="text-[#B87333] text-sm font-semibold uppercase tracking-widest">
            SSS
          </span>
          <h2 className="mt-3 text-3xl md:text-5xl font-semibold text-[#3E2723] tracking-tight">
            Sıkça Sorulan Sorular
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-[#F5F0E8] rounded-2xl overflow-hidden border border-[#3E2723]/5"
            >
              <button
                className="w-full flex items-center justify-between px-6 py-5 text-left"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="font-semibold text-[#3E2723] text-sm md:text-base pr-4">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#B87333] flex-shrink-0 transition-transform duration-200 ${
                    open === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              {open === i && (
                <div className="px-6 pb-5">
                  <p className="text-[#3E2723]/65 text-sm leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
