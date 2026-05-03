import { Droplets, Bean, UtensilsCrossed, Cake, ShoppingBag, GraduationCap } from "lucide-react";

const services = [
  {
    icon: Droplets,
    title: "Specialty Coffee",
    desc: "V60, Chemex ve espresso. Her demleme yöntemi titizlikle hazırlanır. Saat fark etmeksizin.",
  },
  {
    icon: Bean,
    title: "El Demlemesi",
    desc: "Haftalık rotasyon single origin çekirdekler. Etiyopya, Kolombiya, Guatemala ve daha fazlası.",
  },
  {
    icon: UtensilsCrossed,
    title: "Hafta Sonu Brunch",
    desc: "Cumartesi–Pazar 09:00–14:00 özel brunch menüsü. Yer garantisi için önceden arayın.",
  },
  {
    icon: Cake,
    title: "Ev Yapımı Tatlılar",
    desc: "Her gün taze hazırlanan kurabiyeler, tartlar ve sezonluk pastalar. Kahvenizle mükemmel uyum.",
  },
  {
    icon: ShoppingBag,
    title: "Çekirdek Satışı",
    desc: "Beğendiğiniz çekirdeği eve götürün. 100g–1kg seçenekleri, öğütülmüş veya tam çekirdek.",
  },
  {
    icon: GraduationCap,
    title: "Barista Atölyeleri",
    desc: "Aylık düzenlenen atölyeler. Kendi kahvenizi evde demleyin, Instagram'dan duyuruları takip edin.",
  },
];

export default function Services() {
  return (
    <section id="hizmetler" className="py-20 md:py-32 bg-[#EDE7D9]">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <span className="text-[#B87333] text-sm font-semibold uppercase tracking-widest">
            Menü & Hizmetler
          </span>
          <h2 className="mt-3 text-3xl md:text-5xl font-semibold text-[#3E2723] tracking-tight">
            Ne Sunuyoruz?
          </h2>
          <p className="mt-4 text-lg text-[#3E2723]/55 max-w-xl mx-auto leading-relaxed">
            Kahveden brunch'a, atölyeden çekirdek satışına — her şey bir arada.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <div
              key={i}
              className="bg-[#F5F0E8] rounded-2xl p-6 hover:shadow-md transition-shadow border border-[#3E2723]/5"
            >
              <div className="w-11 h-11 rounded-xl bg-[#3E2723] flex items-center justify-center mb-4">
                <s.icon className="w-5 h-5 text-[#B87333]" />
              </div>
              <h3 className="font-semibold text-[#3E2723] text-lg mb-2">
                {s.title}
              </h3>
              <p className="text-[#3E2723]/60 text-sm leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
