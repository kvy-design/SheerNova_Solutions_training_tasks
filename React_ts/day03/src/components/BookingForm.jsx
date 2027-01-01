
import React, { useState } from "react";

export default function BookingForm() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(1);
  const [allergies, setAllergies] = useState("");

  return (
    <div>
      <h2>Ex 13 : Build a Booking form — date, time slot select, guests counter, allergies textarea, summary preview</h2>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <select
        value={time}
        onChange={(e) => setTime(e.target.value)}
      >
        <option value="">Select Time</option>
        <option value="12:00 PM">12:00 PM</option>
        <option value="1:00 PM">1:00 PM</option>
        <option value="7:00 PM">7:00 PM</option>
        <option value="8:00 PM">8:00 PM</option>
      </select>

      <div>
        <button
          onClick={() => setGuests(Math.max(1, guests - 1))}
        >
          -
        </button>

        {guests}

        <button onClick={() => setGuests(guests + 1)}>
          +
        </button>
      </div>

      <textarea
        placeholder="Allergies"
        value={allergies}
        onChange={(e) => setAllergies(e.target.value)}
      />

      <h3>Booking Summary</h3>

      <p>Date: {date || "Not selected"}</p>
      <p>Time: {time || "Not selected"}</p>
      <p>Guests: {guests}</p>
      <p>Allergies: {allergies || "None"}</p>
    </div>
  );
}
