"use client";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import VisitUs from "./components/VisitUs";
import Footer from "./components/Footer";
import BookingModal from "./components/BookingModal";

export default function Home() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <main>
      <Navbar onBookNow={() => setBookingOpen(true)} />
      <Hero onBookNow={() => setBookingOpen(true)} />
      <Services onBookNow={() => setBookingOpen(true)} />
      <Gallery />
      <Testimonials />
      <VisitUs />
      <Footer onBookNow={() => setBookingOpen(true)} />
      {bookingOpen && <BookingModal onClose={() => setBookingOpen(false)} />}
    </main>
  );
}