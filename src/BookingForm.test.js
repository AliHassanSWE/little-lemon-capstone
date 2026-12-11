import { render, screen, fireEvent } from "@testing-library/react";
import BookingForm from "./components/BookingForm";
import { initializeTimes, updateTimes } from "./components/Main";

jest.mock(
  "react-router-dom",
  () => ({
    BrowserRouter: ({ children }) => <div>{children}</div>,
    Routes: ({ children }) => <div>{children}</div>,
    Route: ({ element }) => element,
    Link: ({ children, to }) => <a href={to}>{children}</a>,
    useNavigate: () => jest.fn(),
  }),
  { virtual: true }
);

test("renders BookingForm labels and submit button", () => {
  render(
    <BookingForm
      availableTimes={["17:00", "18:00"]}
      dispatch={jest.fn()}
      submitForm={jest.fn()}
    />
  );

  expect(screen.getByLabelText(/choose date/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/choose time/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/occasion/i)).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: /on click/i })
  ).toBeInTheDocument();
});

test("initializeTimes returns non-empty array of available times", () => {
  const times = initializeTimes();
  expect(Array.isArray(times)).toBe(true);
  expect(times.length).toBeGreaterThan(0);
});

test("updateTimes returns updated times on UPDATE_TIMES action", () => {
  const initial = initializeTimes();
  const updated = updateTimes(initial, {
    type: "UPDATE_TIMES",
    date: "2026-12-20",
  });
  expect(Array.isArray(updated)).toBe(true);
  expect(updated.length).toBeGreaterThan(0);
});

test("shows error message when guests count is outside 1-10", () => {
  render(
    <BookingForm
      availableTimes={["17:00", "18:00"]}
      dispatch={jest.fn()}
      submitForm={jest.fn()}
    />
  );

  const guestsInput = screen.getByLabelText(/number of guests/i);
  fireEvent.change(guestsInput, { target: { value: "0" } });

  expect(
    screen.getByText(/guests must be between 1 and 10/i)
  ).toBeInTheDocument();
});