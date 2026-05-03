import { Phone, MapPin, Clock, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#3E2723]">
      {/* Final CTA — 3. konum */}
      <div className="border-b border-[#F5F0E8]/10 py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-[#F5F0E8] tracking-tight mb-4">
            İlk Yudum Sizi Bekliyor
          </h2>
          <p className="text-[#F5F0E8]/55 text-lg mb-10 max-w-lg mx-auto leading-relaxed">
            Moda'ya her uğradığınızda bir durağınız olsun. Rezervasyon için
            arayın ya da kapıdan girin.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
          </div>
        </div>
      </div>

      {/* Contact row */}
      <div className="py-12">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-10">
            <div>
              <div className="text-[#F5F0E8] font-bold text-xl mb-3">
                Mehmet'in Kahve ☕
              </div>
              <p className="text-[#F5F0E8]/45 text-sm leading-relaxed">
                Kadıköy Moda'nın kalbinde specialty coffee. İtalya'dan Moda'ya
                taşınan bir tutku.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="text-[#F5F0E8]/60 text-xs font-semibold uppercase tracking-widest mb-4">
                İletişim
              </h4>
              <a
                href="tel:05551234567"
                className="flex items-center gap-2 text-[#F5F0E8]/55 hover:text-[#B87333] transition-colors text-sm"
              >
                <Phone size={14} className="flex-shrink-0" />
                0555 123 45 67
              </a>
              <a
                href="https://maps.google.com/?q=Caferağa+Mah.+Moda+Cad.+No:42+Kadıköy+İstanbul"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 text-[#F5F0E8]/55 hover:text-[#B87333] transition-colors text-sm"
              >
                <MapPin size={14} className="flex-shrink-0 mt-0.5" />
                Caferağa Mah. Moda Cad. No:42, Kadıköy
              </a>
              <div className="flex items-center gap-2 text-[#F5F0E8]/55 text-sm">
                <Clock size={14} className="flex-shrink-0" />
                Her gün 08:00–22:00
              </div>
            </div>

            <div>
              <h4 className="text-[#F5F0E8]/60 text-xs font-semibold uppercase tracking-widest mb-4">
                Sosyal Medya
              </h4>
              <a
                href="https://instagram.com/mehmetinkahve"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#F5F0E8]/55 hover:text-[#B87333] transition-colors text-sm"
              >
                <ExternalLink size={16} />
                @mehmetinkahve
              </a>
              <p className="text-[#F5F0E8]/30 text-xs mt-3 leading-relaxed">
                Atölye duyuruları ve yeni çekirdek haberleri için takip edin.
              </p>
            </div>
          </div>

          <div className="border-t border-[#F5F0E8]/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2">
            <p className="text-[#F5F0E8]/25 text-xs">
              © 2025 Mehmet'in Kahve Dükkanı. Tüm hakları saklıdır.
            </p>
            <p className="text-[#F5F0E8]/20 text-xs">
              Kadıköy / Moda, İstanbul
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
