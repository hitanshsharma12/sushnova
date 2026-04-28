"use client";

const services = [
  {
    icon: "✂️",
    title: "Haircut & Styling",
    desc: "Precision cuts and blowouts crafted to frame your face perfectly.",
    price: "From ₹499",
    img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80"
  },
  {
    icon: "🎨",
    title: "Color & Highlights",
    desc: "Global color, balayage, ombre, and creative highlights by experts.",
    price: "From ₹1499",
    img: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&q=80"
  },
  {
    icon: "💆",
    title: "Hair Spa & Treatment",
    desc: "Revive damaged hair with our signature keratin and protein treatments.",
    price: "From ₹799",
    img: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&q=80"
  },
  {
    icon: "💅",
    title: "Nail Art & Manicure",
    desc: "Luxury nail care with premium products and creative designs.",
    price: "From ₹399",
    img: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80"
  },
  {
    icon: "🌸",
    title: "Facial & Skincare",
    desc: "Glow-enhancing facials tailored to your skin type and concerns.",
    price: "From ₹699",
    img: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&q=80"
  },
  {
    icon: "👰",
    title: "Bridal Packages",
    desc: "Complete bridal makeover packages for your most important day.",
    price: "From ₹4999",
    img: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=600&q=80"
  },
];

export default function Services({ onBookNow }: { onBookNow: () => void }) {
  return (
    <section id="services" className="py-24 px-4 bg-[#080808]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 section-line">
          <p className="text-[#C9A84C] text-xs tracking-[0.5em] uppercase mb-3">What We Offer</p>
          <h2 className="font-display text-5xl md:text-6xl text-[#F5F0E8]">Our Services</h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="group relative overflow-hidden rounded-sm border border-[#C9A84C]/10 hover:border-[#C9A84C]/40 transition-all duration-500 bg-[#111]"
            >
              <div className="h-52 overflow-hidden">
                <img
                  src={s.img}
                  alt={s.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-[#111]/20 to-transparent" />
              </div>
              <div className="p-6">
                <div className="text-2xl mb-3">{s.icon}</div>
                <h3 className="font-display text-xl text-[#F5F0E8] mb-2">{s.title}</h3>
                <p className="text-[#F5F0E8]/50 text-sm leading-relaxed mb-4">{s.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-[#C9A84C] text-sm font-semibold tracking-wider">{s.price}</span>
                  <button
                    onClick={onBookNow}
                    className="text-xs tracking-[0.15em] uppercase text-[#C9A84C] border border-[#C9A84C]/30 px-4 py-2 hover:bg-[#C9A84C] hover:text-black transition-all duration-300"
                  >
                    Book
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}