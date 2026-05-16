import React from "react";
import "@testing-library/jest-dom";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi, describe, beforeEach, afterEach, test, expect } from "vitest";
import CheckoutForm from "../components/checkout/CheckoutForm.jsx";

describe("CheckoutForm Component Testing", () => {
  const mockReservations = [
    { id: 1, date: "2026-05-18", time: "18:00", number_dinners: "2" },
  ];

  beforeEach(() => {
    global.fetch = vi.fn();

    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockReservations,
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  test("should Form Checkout success", async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true }),
    });

    render(<CheckoutForm />);

    const selectDropdown = screen.getByRole("combobox");
    await waitFor(() => {
      expect(screen.getByText("2026-05-18-18:00-2")).toBeInTheDocument();
    });

    await userEvent.selectOptions(selectDropdown, "2026-05-18-18:00-2");

    await userEvent.type(screen.getByLabelText(/card number/i), "123412341234");
    await userEvent.type(screen.getByLabelText(/first name \/ last name/i), "John Doe");
    await userEvent.type(screen.getByLabelText(/cvv/i), "123");
    await userEvent.type(screen.getByLabelText(/exp date/i), "12/29");

    const emailRadio = screen.getByLabelText(/send me booking confirmation via email/i);
    await userEvent.click(emailRadio);

    const submitButton = screen.getByRole("button", { name: /book/i });
    await userEvent.click(submitButton);

    expect(global.fetch).toHaveBeenCalledTimes(2);

    expect(global.fetch).toHaveBeenLastCalledWith("http://localhost:3000/checkout", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        booking_details: "2026-05-18-18:00-2",
        card_number: "123412341234",
        name: "John Doe",
        exp_date: "12/29",
        cvv: "123",
      }),
    });
  });
});