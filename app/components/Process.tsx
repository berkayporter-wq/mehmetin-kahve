const steps = [
  {
    number: "01",
    title: "İçeri Girin",
    desc: "Moda Cad. No:42'de her gün 08:00–22:00 kapımız açık. Kapıdan girer girmez sizi kahve kokusu karşılar.",
  },
  {
    number: "02",
    title: "Keşfedin",
    desc: "Mehmet veya ekibimizle konuşun. Bugünkü single origin çekirdekler, demleme yöntemleri ve brunch seçeneklerini sorun.",
  },
  {
    number: "03",
    title: "Tadını Çıkarın",
    desc: "Tercihlerinize göre özenle hazırlanan fincanınızı alın, köşenize çekilin. Zaman sizin.",
  },
];

export default function Process() {
  return (
    <section className="py-20 md:py-32 bg-[#3E2723]">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <span className="text-[#B87333] text-sm font-semibold uppercase tracking-widest">
            İlk Ziyaretinizde
          </span>
          <h2 className="mt-3 text-3xl md:text-5xl font-semibold text-[#F5F0E8] tracking-tight">
            Nasıl Çalışır?
          </h2>
          <p className="mt-4 text-lg text-[#F5F0E8]/45 max-w-lg mx-auto leading-relaxed">
            Üç adım, tek ihtiyacınız: iyi bir kahve için birkaç dakika.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {steps.map((step, i) => (
            <div key={i} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-9 left-[calc(50%+3rem)] right-[-3rem] h-px bg-[#B87333]/25" />
              )}
              <span className="block text-[#B87333] text-6xl font-bold leading-none mb-4 tabular-nums">
                {step.number}
              </span>
              <h3 className="text-[#F5F0E8] text-xl font-semibold mb-3">
                {step.title}
              </h3>
              <p className="text-[#F5F0E8]/55 leading-relaxed text-sm">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
