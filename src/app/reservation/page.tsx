"use client";

import { useState } from "react";
import TicketSelection from "./components/TicketSelection";
import BookingSummary from "./components/BookingSummary";
import BookingConfirmation from "./components/BookingConfirmation";
import { tickets } from "./data/tickets";
import { Booking } from "./types";

export default function Home() {
  const [step, setStep] = useState(1);
  const [bookings, setBookings] = useState<Booking[]>([]);

  const handleBookingSelection = (selectedBookings: Booking[]) => {
    setBookings(selectedBookings);
    setStep(2);
  };

  const handleConfirmation = () => {
    // Here you would typically make an API call to save the booking
    setStep(3);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-muted">
      {step === 1 && (
        <TicketSelection tickets={tickets} onNext={handleBookingSelection} />
      )}

      {step === 2 && (
        <BookingSummary
          bookings={bookings}
          tickets={tickets}
          onBack={() => setStep(1)}
          onConfirm={handleConfirmation}
        />
      )}

      {step === 3 && <BookingConfirmation />}
    </main>
  );
}
