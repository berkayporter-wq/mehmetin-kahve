"use client";

import { useState } from "react";
import { MessageCircle, X, ChevronLeft } from "lucide-react";

const faqs = [
  {
    q: "Rezervasyon gerekli mi?",
    a: "Hafta içi gerek yok. Hafta sonu brunch için önceden arayın: 0555 123 45 67.",
  },
  {
    q: "Specialty coffee nedir?",
    a: "100 üzerinden 80+ puan alan, izlenebilir küçük çiftlik çekirdeklerinden yapılan kahve. Fabrika üretimi değil.",
  },
  {
    q: "Laptop ile çalışabilir miyim?",
    a: "Evet! Priz ve güçlü Wi-Fi mevcut. Saatlerce rahatça oturabilirsiniz.",
  },
  {
    q: "Brunch hangi günler var?",
    a: "Cumartesi–Pazar 09:00–14:00 arası. Menü sezonluk değişir.",
  },
  {
    q: "Çekirdek satın alabilir miyim?",
    a: "Evet, 100g–1kg seçenekleri var. Öğütülmüş veya tam çekirdek, demleme yönteminize göre öneririz.",
  },
  {
    q: "Barista atölyeleri ne zaman?",
    a: "Ayda bir. Tarihler Instagram'da duyuruluyor: @mehmetinkahve",
  },
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [answer, setAnswer] = useState<{ q: string; a: string } | null>(null);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-80 bg-[#F5F0E8] rounded-2xl shadow-2xl border border-[#3E2723]/10 overflow-hidden">
          {/* Header */}
          <div className="bg-[#3E2723] px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {answer && (
                <button
                  onClick={() => setAnswer(null)}
                  className="text-[#F5F0E8]/70 hover:text-[#F5F0E8] mr-1"
                  aria-label="Geri"
                >
                  <ChevronLeft size={18} />
                </button>
              )}
              <span className="text-[#F5F0E8] text-sm font-semibold">
                {answer ? answer.q : "Sıkça Sorulan Sorular"}
              </span>
            </div>
            <button
              onClick={() => { setOpen(false); setAnswer(null); }}
              className="text-[#F5F0E8]/60 hover:text-[#F5F0E8]"
              aria-label="Kapat"
            >
              <X size={18} />
            </button>
          </div>

          {/* Body */}
          <div className="p-4">
            {answer ? (
              <p className="text-[#3E2723] text-sm leading-relaxed">{answer.a}</p>
            ) : (
              <div className="space-y-2">
                {faqs.map((faq, i) => (
                  <button
                    key={i}
                    onClick={() => setAnswer(faq)}
                    className="w-full text-left text-sm text-[#3E2723] bg-white border border-[#3E2723]/10 rounded-xl px-4 py-2.5 hover:border-[#B87333] hover:text-[#B87333] transition-colors"
                  >
                    {faq.q}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Toggle button */}
      <button
        onClick={() => { setOpen(!open); setAnswer(null); }}
        className="w-14 h-14 rounded-full bg-[#B87333] text-[#F5F0E8] flex items-center justify-center shadow-lg hover:bg-[#D4944A] transition-colors"
        aria-label="Sıkça sorulan sorular"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>
    </div>
  );
}
