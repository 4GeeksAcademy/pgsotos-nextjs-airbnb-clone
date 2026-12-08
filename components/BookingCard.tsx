"use client";

import { useState } from "react";
import GuestCounter from "@/components/GuestCounter";

interface BookingCardProps {
  pricePerNight: number;
  minGuests: number;
  maxGuests: number;
}

const BookingCard = ({ pricePerNight, minGuests, maxGuests }: BookingCardProps) => {
  const [guests, setGuests] = useState(minGuests);

  return (
    <aside
      aria-label="Booking"
      className="fixed inset-x-0 bottom-0 z-10 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 bg-white px-4 py-3 md:static md:flex-col md:items-stretch md:gap-4 md:rounded-2xl md:border md:p-6 md:shadow-lg"
    >
      <p>
        <span className="text-xl font-semibold">${pricePerNight}</span> night
      </p>
      <GuestCounter value={guests} min={minGuests} max={maxGuests} onChange={setGuests} />
      <button
        type="button"
        className="w-full rounded-lg bg-rose-600 px-5 py-3 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
      >
        Check availability
      </button>
    </aside>
  );
};

export default BookingCard;
