import React, { useState } from "react";

function BookingForm({ availableTimes = [], dispatch, submitForm }) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState(availableTimes[0] || "17:00");
  const [guests, setGuests] = useState(2);
  const [occasion, setOccasion] = useState("Birthday");
  const [errorMessage, setErrorMessage] = useState("");

  const todayStr = new Date().toISOString().split("T")[0];

  const handleDateChange = (e) => {
    const selectedDate = e.target.value;
    setDate(selectedDate);
    setErrorMessage("");
    if (dispatch) {
      dispatch({ type: "UPDATE_TIMES", date: selectedDate });
    }
  };

  const handleGuestsChange = (e) => {
    const value = Number(e.target.value);
    setGuests(value);
    if (value < 1 || value > 10) {
      setErrorMessage("Guests must be between 1 and 10.");
    } else {
      setErrorMessage("");
    }
  };

  const isFormValid =
    date !== "" &&
    date >= todayStr &&
    time !== "" &&
    Number(guests) >= 1 &&
    Number(guests) <= 10;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!date) {
      setErrorMessage("Please select a reservation date.");
      return;
    }
    if (date < todayStr) {
      setErrorMessage("Please choose today or a future date.");
      return;
    }
    if (Number(guests) < 1 || Number(guests) > 10) {
      setErrorMessage("Number of guests must be between 1 and 10.");
      return;
    }

    setErrorMessage("");
    const bookingData = { date, time, guests: Number(guests), occasion };

    if (submitForm) {
      submitForm(bookingData);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Table Booking Form"
      style={{ display: "grid", maxWidth: "360px", gap: "16px" }}
    >
      <div>
        <label htmlFor="res-date">Choose date</label>
        <input
          type="date"
          id="res-date"
          name="date"
          min={todayStr}
          value={date}
          onChange={handleDateChange}
          required
        />
      </div>

      <div>
        <label htmlFor="res-time">Choose time</label>
        <select
          id="res-time"
          name="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          required
        >
          {availableTimes.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="guests">Number of guests</label>
        <input
          type="number"
          id="guests"
          name="guests"
          min="1"
          max="10"
          value={guests}
          onChange={handleGuestsChange}
          required
        />
      </div>

      <div>
        <label htmlFor="occasion">Occasion</label>
        <select
          id="occasion"
          name="occasion"
          value={occasion}
          onChange={(e) => setOccasion(e.target.value)}
        >
          <option value="Birthday">Birthday</option>
          <option value="Anniversary">Anniversary</option>
          <option value="Engagement">Engagement</option>
        </select>
      </div>

      {errorMessage && (
        <p role="alert" style={{ color: "crimson", margin: 0 }}>
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        aria-label="On Click"
        disabled={!isFormValid}
      >
        Make Your reservation
      </button>
    </form>
  );
}

export default BookingForm;