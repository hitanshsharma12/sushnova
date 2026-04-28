"use client";

const images = [
  { src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&q=85", span: "col-span-1 row-span-2" },
  { src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=85", span: "col-span-1" },
  { src: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=800&q=85", span: "col-span-1" },
  { src: "https://images.unsplash.com/photo-1500840216050-6ffa99d75160?w=800&q=85", span: "col-span-1" },
  { src: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800&q=85", span: "col-span-1" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 px-4 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 section-line">
          <p className="text-[#C9A84C] text-xs tracking-[0.5em] uppercase mb-3">Our Work</p>
          <h2 className="font-display text-5xl md:text-6xl text-[#F5F0E8]">Gallery</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 auto-rows-[200px] md:auto-rows-[250px]">
          {images.map((img, i) => (
            <div
              key={i}
              className={`${img.span} overflow-hidden group relative rounded-sm`}
            >
              <img
                src={img.src}
                alt={`Gallery ${i + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-[#C9A84C]/0 group-hover:bg-[#C9A84C]/10 transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}