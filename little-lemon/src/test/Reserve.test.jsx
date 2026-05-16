import React from "react";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import FormReserve from "../components/reserve/FormReserve.jsx";
import { vi } from "vitest";

const mockNavigate = vi.fn(); 

vi.mock("react-router", async () => {
  const actual = await vi.importActual("react-router");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe("Reserve Form Testing", () => {
  beforeEach(() => {
    global.fetch = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  test("should Reserve Form Success", async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
    });

    render(<FormReserve />);

    await userEvent.type(screen.getByLabelText(/date/i), "2026-05-13");
    await userEvent.type(screen.getByLabelText(/time/i), "09:59");
    await userEvent.selectOptions(screen.getByLabelText(/number of dinners/i), "7");
    await userEvent.type(screen.getByLabelText(/occasion/i), "test");
    await userEvent.click(screen.getByLabelText(/outside/i));

    await userEvent.click(screen.getByRole("button", { name: /lets go/i }));

    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(mockNavigate).toHaveBeenCalledWith("/form/checkout");
  });
});