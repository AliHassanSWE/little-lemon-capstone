# Little Lemon Table Booking Web App

A responsive React front-end capstone web application for the **Little Lemon** restaurant featuring semantic layout, accessible form labels, client-side validation with error handling, booking time management with `useReducer`, and unit tests with Jest and React Testing Library.

## Features
- Semantic HTML structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) and responsive CSS styling.
- Accessible booking form (`<label htmlFor>` linked to form controls and clear error alerts).
- Dynamic available time slots managed via `useReducer` (`initializeTimes` and `updateTimes`).
- Booking confirmation view after submitting a valid reservation.
- Unit tests in `src/App.test.js` and `src/BookingForm.test.js`.

## How to Run Locally
1. Clone the repository:
   ```bash
   git clone <your-github-repository-url>