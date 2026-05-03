import { Coffee, Wifi, MessageCircle } from "lucide-react";

const items = [
  {
    icon: Coffee,
    problem: "Endüstriyel kahveden sıkıldınız mı?",
    solution:
      "Her hafta rotasyon yapan single origin çekirdekler. Etiyopya'dan Guatemala'ya, her çekirdek seçilerek getirilir.",
  },
  {
    icon: Wifi,
    problem: "Gürültülü, acele bir kafe istemiyorsunuz?",
    solution:
      "Sakin köşeler, rahat oturma grupları. Laptop açın, priz ve Wi-Fi hazır — saatlerce kimse kaldırmaz.",
  },
  {
    icon: MessageCircle,
    problem: "Kahvenin hikayesini merak mı ediyorsunuz?",
    solution:
      "Mehmet her demlemede yanınızda. Çekirdekten fincana, damak zevkinize özel öneriyle.",
  },
];

export default function Problem() {
  return (
    <section className="py-20 md:py-32 bg-[#F5F0E8]">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <span className="text-[#B87333] text-sm font-semibold uppercase tracking-widest">
            Neden Biz?
          </span>
          <h2 className="mt-3 text-3xl md:text-5xl font-semibold text-[#3E2723] tracking-tight">
            Sıradan Bir Kafe Değiliz
          </h2>
          <p className="mt-4 text-lg text-[#3E2723]/55 max-w-xl mx-auto leading-relaxed">
            Specialty coffee bir yaşam biçimidir. Biz bunu ciddiye alıyoruz.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10 md:gap-16">
          {items.map((item, i) => (
            <div key={i} className="group">
              <div className="w-12 h-12 rounded-2xl bg-[#B87333]/12 flex items-center justify-center mb-5 group-hover:bg-[#B87333]/22 transition-colors">
                <item.icon className="w-6 h-6 text-[#B87333]" />
              </div>
              <p className="text-xs text-[#3E2723]/45 font-medium mb-2 uppercase tracking-wide">
                {item.problem}
              </p>
              <p className="text-[#3E2723] leading-relaxed text-[15px]">
                {item.solution}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
