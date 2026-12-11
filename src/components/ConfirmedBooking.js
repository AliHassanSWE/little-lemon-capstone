import React from "react";
import { Link } from "react-router-dom";

function ConfirmedBooking({ booking }) {
  return (
    <section aria-label="Booking Confirmation">
      <h1>Booking Confirmed!</h1>
      <p>Your table reservation at Little Lemon has been confirmed.</p>
      {booking && (
        <ul>
          <li>Date: {booking.date}</li>
          <li>Time: {booking.time}</li>
          <li>Guests: {booking.guests}</li>
          <li>Occasion: {booking.occasion}</li>
        </ul>
      )}
      <Link to="/">Back to Home</Link>
    </section>
  );
}

export default ConfirmedBooking;