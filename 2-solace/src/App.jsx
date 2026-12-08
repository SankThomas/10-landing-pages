import { useState } from "react";
import BookingModal from "./components/BookingModal";
import Footer from "./components/Footer";
import Header from "./components/Header";
import {
  Coastline,
  CTA,
  DaysSection,
  FAQ,
  Hero,
  HouseIntro,
  LocalNotes,
  Rooms,
  StayBar,
  StayLonger,
  TableSection,
} from "./components/HotelSections";

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [booked, setBooked] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const openBooking = () => {
    setBooked(false);
    setBookingOpen(true);
  };

  const closeBooking = () => setBookingOpen(false);

  const submitBooking = (event) => {
    event.preventDefault();
    setBooked(true);
  };

  const subscribe = (event) => {
    event.preventDefault();
    setSubscribed(true);
  };

  return (
    <div className="min-h-screen overflow-hidden">
      <Header onReserve={openBooking} />

      <main id="top">
        <Hero onReserve={openBooking} />
        <StayBar onReserve={openBooking} />
        <HouseIntro />
        <Rooms onReserve={openBooking} />
        <TableSection />
        <DaysSection />
        <Coastline />
        <LocalNotes />
        <StayLonger onReserve={openBooking} />
        <FAQ />
        <CTA />
        <Footer subscribed={subscribed} onSubscribe={subscribe} />
      </main>

      <BookingModal
        open={bookingOpen}
        booked={booked}
        onClose={closeBooking}
        onSubmit={submitBooking}
      />
    </div>
  );
}
