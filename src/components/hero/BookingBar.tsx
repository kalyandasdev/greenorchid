"use client";

import { useState, type FormEvent } from "react";

const field =
  "w-full bg-transparent text-sm text-d1-text placeholder:text-d1-text/40 focus:outline-none";
const label = "mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.25em] text-d1-accent-soft/70";

export default function BookingBar() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    // TODO: connect to the booking engine / API once it exists
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  }

  return (
    <form
      onSubmit={onSubmit}
      aria-label="Check room availability"
      className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-d1-text/10 bg-d1-text/10 shadow-2xl shadow-black/40 backdrop-blur-xl light:shadow-black/10 light:backdrop-blur-none md:grid-cols-[1fr_1fr_1fr_auto] md:rounded-full"
    >
      <div className="bg-d1-bg/55 light:bg-d1-bg px-6 py-4 md:py-3.5 md:pl-8">
        <label htmlFor="check-in" className={label}>
          Check in
        </label>
        <input
          id="check-in"
          type="date"
          required
          value={checkIn}
          onChange={(e) => {
            setCheckIn(e.target.value);
            if (checkOut && e.target.value >= checkOut) setCheckOut("");
          }}
          className={field}
        />
      </div>
      <div className="bg-d1-bg/55 light:bg-d1-bg px-6 py-4 md:py-3.5">
        <label htmlFor="check-out" className={label}>
          Check out
        </label>
        <input
          id="check-out"
          type="date"
          required
          min={checkIn || undefined}
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
          className={field}
        />
      </div>
      <div className="col-span-2 bg-d1-bg/55 light:bg-d1-bg px-6 py-4 md:col-span-1 md:py-3.5">
        <label htmlFor="guests" className={label}>
          Guests
        </label>
        <select
          id="guests"
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          className={`${field} cursor-pointer appearance-none`}
        >
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <option key={n} value={n} className="bg-d1-bg">
              {n} {n === 1 ? "guest" : "guests"}
            </option>
          ))}
        </select>
      </div>
      <div className="col-span-2 flex items-center bg-d1-bg/55 light:bg-d1-bg p-2 md:col-span-1 md:pr-2">
        <button
          type="submit"
          className="w-full whitespace-nowrap rounded-2xl bg-d1-accent px-7 py-4 text-sm font-semibold text-d1-on-accent transition-colors hover:bg-d1-accent-soft md:rounded-full md:py-3.5"
        >
          {sent ? "We'll be in touch ✓" : "Check availability"}
        </button>
      </div>
    </form>
  );
}
