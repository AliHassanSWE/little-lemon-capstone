import React, { useReducer, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import BookingPage from "./BookingPage";
import ConfirmedBooking from "./ConfirmedBooking";

export const initializeTimes = () => {
  return ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
};

export const updateTimes = (state, action) => {
  switch (action.type) {
    case "UPDATE_TIMES":
      if (!action.date) {
        return initializeTimes();
      }
      // Example deterministic adjustment based on selected date day
      const day = new Date(action.date).getUTCDate();
      if (day % 2 === 0) {
        return ["17:00", "18:30", "20:00", "21:30"];
      }
      return ["17:30", "19:00", "20:30", "22:00"];
    default:
      return state;
  }
};

function HomeSection() {
  return (
    <section aria-label="Little Lemon Highlights">
      <h1>Little Lemon</h1>
      <h2>Chicago</h2>
      <p>
        We are a family-owned Mediterranean restaurant, focused on traditional
        recipes served with a modern twist.
      </p>
    </section>
  );
}

function Main() {
  const [availableTimes, dispatch] = useReducer(
    updateTimes,
    [],
    initializeTimes
  );
  const [lastBooking, setLastBooking] = useState(null);
  const navigate = useNavigate();

  const submitForm = (formData) => {
    setLastBooking(formData);
    navigate("/confirmed");
  };

  return (
    <main>
      <Routes>
        <Route path="/" element={<HomeSection />} />
        <Route
          path="/booking"
          element={
            <BookingPage
              availableTimes={availableTimes}
              dispatch={dispatch}
              submitForm={submitForm}
            />
          }
        />
        <Route
          path="/confirmed"
          element={<ConfirmedBooking booking={lastBooking} />}
        />
      </Routes>
    </main>
  );
}

export default Main;