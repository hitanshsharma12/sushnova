"use client";
import { Scissors,  Phone, Mail, MapPin } from "lucide-react";

export default function Footer({ onBookNow }: { onBookNow: () => void }) {
  return (
    <footer className="bg-[#080808] border-t border-[#C9A84C]/10 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Scissors className="text-[#C9A84C] w-5 h-5" />
              <span className="font-display text-2xl text-[#C9A84C]">SUSHNOVA</span>
              <span className="font-display text-2xl text-[#F5F0E8]">GLAM</span>
            </div>
            <p className="text-[#F5F0E8]/40 text-sm leading-relaxed">
              Where beauty meets luxury. Your trusted salon in Shimla for over a decade.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {["Services", "Gallery", "Testimonials", "Visit Us"].map((l) => (
                <a
                  key={l}
                  href={`#${l.toLowerCase().replace(" ", "-")}`}
                  className="text-[#F5F0E8]/40 text-sm hover:text-[#C9A84C] transition-colors"
                >
                  {l}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Info (NEW - Image se liya hua) */}
          <div>
            <h4 className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase mb-4">Contact</h4>

            <div className="flex flex-col gap-3 text-sm text-[#F5F0E8]/50">
              
              <p className="text-[#F5F0E8] font-medium">Sushmita Thakur</p>

              <div className="flex items-center gap-2 hover:text-[#C9A84C]">
               
                <span>sushnova_glam642</span>
              </div>

              <div className="flex items-center gap-2 hover:text-[#C9A84C]">
                <Phone size={16} />
                <span>+91 88946 86619</span>
              </div>

              <div className="flex items-center gap-2 hover:text-[#C9A84C]">
                <Phone size={16} />
                <span>+91 80911 29619</span>
              </div>

              <div className="flex items-center gap-2 hover:text-[#C9A84C]">
                <Mail size={16} />
                <span className="break-all">sushmitathakur667@gmail.com</span>
              </div>

              <div className="flex items-center gap-2 hover:text-[#C9A84C]">
                <MapPin size={16} />
                <span>JD Complex, Rohru</span>
              </div>

            </div>
          </div>

          {/* CTA */}
          <div>
            <h4 className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase mb-4">
              Ready to Transform?
            </h4>
            <p className="text-[#F5F0E8]/40 text-sm mb-4">
              Book your luxury experience today.
            </p>
            <button
              onClick={onBookNow}
              className="btn-gold px-8 py-3 text-xs rounded-sm"
            >
              Book Now
            </button>
          </div>

        </div>

        <div className="border-t border-[#C9A84C]/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#F5F0E8]/20 text-xs">
            © 2026 Sushnova Glam. All rights reserved. Crafted by Hi Tech.
          </p>
          <a
            href="https://wa.me/918894686619"
            className="text-[#C9A84C] text-xs hover:underline"
          >
            📲 +91 8894686619
          </a>
        </div>
      </div>
    </footer>
  );
}