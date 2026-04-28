"use client";

const reviews = [
  { name: "Priya Sharma", review: "Best salon in the city! The hair spa changed my life. Staff is so professional and welcoming.", rating: 5, avatar: "P" },
  { name: "Rahul Mehra", review: "Got a haircut and beard grooming done. Absolutely premium experience. Will definitely come back.", rating: 5, avatar: "R" },
  { name: "Sneha Kapoor", review: "The bridal package was just AMAZING. I felt like a queen. Every detail was perfect.", rating: 5, avatar: "S" },
  { name: "Arjun Negi", review: "Tried the color treatment here — best balayage I've ever gotten. Very skilled colorists.", rating: 5, avatar: "A" },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-4 bg-[#080808]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 section-line">
          <p className="text-[#C9A84C] text-xs tracking-[0.5em] uppercase mb-3">What Clients Say</p>
          <h2 className="font-display text-5xl md:text-6xl text-[#F5F0E8]">Testimonials</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((r) => (
            <div key={r.name} className="bg-[#111] border border-[#C9A84C]/10 hover:border-[#C9A84C]/30 transition-all duration-300 p-6 rounded-sm">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <span key={i} className="text-[#C9A84C]">★</span>
                ))}
              </div>
              <p className="text-[#F5F0E8]/60 text-sm leading-relaxed mb-6 italic">"{r.review}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#C9A84C]/20 border border-[#C9A84C]/40 flex items-center justify-center text-[#C9A84C] font-semibold">
                  {r.avatar}
                </div>
                <span className="text-[#F5F0E8]/80 text-sm font-medium">{r.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}