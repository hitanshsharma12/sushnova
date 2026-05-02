"use client";
import { useState } from "react";
import { X, Clock, Users, Scissors, MessageSquare } from "lucide-react";

const services = ["Haircut & Styling", "Color & Highlights", "Hair Spa & Treatment", "Nail Art & Manicure", "Facial & Skincare", "Bridal Package"];
const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM", "7:00 PM"];

export default function BookingModal({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState({
    name: "",
    service: "",
    date: "",
    time: "",
    people: "1",
    note: "",
  });

  const handleBook = () => {
    if (!form.name || !form.service || !form.date || !form.time) {
      alert("Please fill all required fields!");
      return;
    }

    const msg = `Hello! I'd like to book an appointment at Luxe Salon 💇

👤 Name: ${form.name}
✂️ Service: ${form.service}
📅 Date: ${form.date}
⏰ Time: ${form.time}
👥 People: ${form.people}
📝 Note: ${form.note || "None"}

Please confirm my booking. Thank you!`;

    const url = `https://wa.me/918894686619?text=${encodeURIComponent(msg)}`;

    // ✅ iOS-safe: window.location.href called synchronously inside click handler
    // Never use window.open() here — Safari blocks it for booking flows
    window.location.href = url;
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-[#111] border border-[#C9A84C]/30 rounded-sm w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl shadow-black/80">
        {/* Header */}
        <div className="sticky top-0 bg-[#111] border-b border-[#C9A84C]/20 px-6 py-4 flex items-center justify-between z-10">
          <div>
            <h3 className="font-display text-2xl text-[#F5F0E8]">Book a Session</h3>
            <p className="text-[#C9A84C] text-xs tracking-widest uppercase">Reserve Your Spot</p>
          </div>
          <button onClick={onClose} className="text-[#F5F0E8]/40 hover:text-[#C9A84C] transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <div className="p-6 space-y-5">
          {/* Name */}
          <div>
            <label className="text-xs tracking-[0.2em] uppercase text-[#C9A84C] mb-2 block">Your Name *</label>
            <input
              type="text"
              placeholder="e.g. Priya Sharma"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-[#0D0D0D] border border-[#C9A84C]/20 focus:border-[#C9A84C]/60 outline-none text-[#F5F0E8] text-sm px-4 py-3 rounded-sm placeholder-[#F5F0E8]/20 transition-colors"
            />
          </div>

          {/* Service */}
          <div>
            <label className="text-xs tracking-[0.2em] uppercase text-[#C9A84C] mb-2 flex items-center gap-2">
              <Scissors size={12} /> Service *
            </label>
            <select
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
              className="w-full bg-[#0D0D0D] border border-[#C9A84C]/20 focus:border-[#C9A84C]/60 outline-none text-[#F5F0E8] text-sm px-4 py-3 rounded-sm appearance-none transition-colors"
            >
              <option value="">Select a service...</option>
              {services.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          {/* Date */}
          <div>
            <label className="text-xs tracking-[0.2em] uppercase text-[#C9A84C] mb-2 block">Preferred Date *</label>
            <input
              type="date"
              value={form.date}
              min={new Date().toISOString().split("T")[0]}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full bg-[#0D0D0D] border border-[#C9A84C]/20 focus:border-[#C9A84C]/60 outline-none text-[#F5F0E8] text-sm px-4 py-3 rounded-sm transition-colors"
            />
          </div>

          {/* Time Slots */}
          <div>
            <label className="text-xs tracking-[0.2em] uppercase text-[#C9A84C] mb-2 flex items-center gap-2">
              <Clock size={12} /> Time of Arrival *
            </label>
            <div className="grid grid-cols-5 gap-2">
              {timeSlots.map((t) => (
                <button
                  key={t}
                  onClick={() => setForm({ ...form, time: t })}
                  className={`text-xs py-2 rounded-sm border transition-all duration-200 ${form.time === t
                    ? "bg-[#C9A84C] text-black border-[#C9A84C] font-semibold"
                    : "border-[#C9A84C]/20 text-[#F5F0E8]/50 hover:border-[#C9A84C]/50 hover:text-[#F5F0E8]"}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* People */}
          <div>
            <label className="text-xs tracking-[0.2em] uppercase text-[#C9A84C] mb-2 flex items-center gap-2">
              <Users size={12} /> Number of People
            </label>
            <div className="flex gap-2">
              {["1", "2", "3", "4", "5+"].map((n) => (
                <button
                  key={n}
                  onClick={() => setForm({ ...form, people: n })}
                  className={`flex-1 py-2.5 text-sm rounded-sm border transition-all duration-200 ${form.people === n
                    ? "bg-[#C9A84C] text-black border-[#C9A84C] font-semibold"
                    : "border-[#C9A84C]/20 text-[#F5F0E8]/50 hover:border-[#C9A84C]/50"}`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          {/* Note */}
          <div>
            <label className="text-xs tracking-[0.2em] uppercase text-[#C9A84C] mb-2 flex items-center gap-2">
              <MessageSquare size={12} /> Special Request
            </label>
            <textarea
              placeholder="Any specific requirements or notes..."
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
              rows={3}
              className="w-full bg-[#0D0D0D] border border-[#C9A84C]/20 focus:border-[#C9A84C]/60 outline-none text-[#F5F0E8] text-sm px-4 py-3 rounded-sm placeholder-[#F5F0E8]/20 resize-none transition-colors"
            />
          </div>

          {/* Book Button */}
          <button
            onClick={handleBook}
            className="btn-gold w-full py-4 text-sm rounded-sm flex items-center justify-center gap-3"
          >
            <span>📲</span>
            <span>Confirm on WhatsApp</span>
          </button>

          <p className="text-center text-[#F5F0E8]/30 text-xs">
            You'll be redirected to WhatsApp to confirm your appointment
          </p>
        </div>
      </div>
    </div>
  );
}