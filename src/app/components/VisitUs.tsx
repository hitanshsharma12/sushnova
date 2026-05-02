"use client";

import { MapPin, Phone, Clock, Mail } from "lucide-react";

export default function VisitUs() {
  return (
    <section id="visit-us" className="py-24 px-4 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-[#C9A84C] text-xs tracking-[0.5em] uppercase mb-3">
            Find Us
          </p>
          <h2 className="text-5xl md:text-6xl text-[#F5F0E8]">
            Visit Us
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* MAP */}
          <div className="rounded-sm overflow-hidden border border-[#C9A84C]/20 h-[350px] md:h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3088.210562980206!2d77.75236079999999!3d31.204552600000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3905fb00751de1d3%3A0x4756197c457dbd4!2sSushnova-glam%20a%20family%20salon!5e1!3m2!1sen!2sin!4v1777359577882!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
            />
          </div>

          {/* INFO */}
          <div className="flex flex-col justify-center gap-8">
            
            {/* Address */}
            <div className="flex items-start gap-4">
              <MapPin className="text-[#C9A84C] w-5 h-5 mt-1" />
              <div>
                <h4 className="text-[#F5F0E8] font-semibold mb-1">Address</h4>
                <p className="text-[#F5F0E8]/50 text-sm">
                  JD Complex,<br />
                  Rohru, Himachal Pradesh
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4">
              <Phone className="text-[#C9A84C] w-5 h-5 mt-1" />
              <div>
                <h4 className="text-[#F5F0E8] font-semibold mb-1">
                  Call / WhatsApp
                </h4>
                <div className="flex flex-col text-sm">
                  <a href="tel:+918894686619" className="text-[#C9A84C] hover:underline">
                    +91 88946 86619
                  </a>
                  <a href="tel:+918091129619" className="text-[#C9A84C] hover:underline">
                    +91 80911 29619
                  </a>
                </div>
              </div>
            </div>

            {/* Timing */}
            <div className="flex items-start gap-4">
              <Clock className="text-[#C9A84C] w-5 h-5 mt-1" />
              <div>
                <h4 className="text-[#F5F0E8] font-semibold mb-1">
                  Opening Hours
                </h4>
                <p className="text-[#F5F0E8]/50 text-sm">
                  Mon – Sat: 9:00 AM – 8:00 PM
                </p>
                <p className="text-[#F5F0E8]/50 text-sm">
                  Sunday: 10:00 AM – 6:00 PM
                </p>
              </div>
            </div>

            {/* Instagram */}
            <div className="flex items-start gap-4">
       
              <div>
                <h4 className="text-[#F5F0E8] font-semibold mb-1">Instagram</h4>
                <a
                  href="https://instagram.com/sushnova_glam642"
                  target="_blank"
                  className="text-[#C9A84C] text-sm hover:underline"
                >
                  @sushnova_glam642
                </a>
              </div>
            </div>

            {/* Email (NEW) */}
            <div className="flex items-start gap-4">
              <Mail className="text-[#C9A84C] w-5 h-5 mt-1" />
              <div>
                <h4 className="text-[#F5F0E8] font-semibold mb-1">Email</h4>
                <a
                  href="mailto:sushmitathakur667@gmail.com"
                  className="text-[#C9A84C] text-sm hover:underline break-all"
                >
                  sushmitathakur667@gmail.com
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}