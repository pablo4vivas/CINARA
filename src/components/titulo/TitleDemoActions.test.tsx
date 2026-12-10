import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TitleDemoActions } from "./TitleDemoActions";

describe("TitleDemoActions", () => {
  it("exige estado Visto antes de habilitar valoración y recomendación", () => {
    render(<TitleDemoActions titleName="Las cartas del observatorio" />);

    expect(
      screen.getByText(/Marca este título como/i),
    ).toBeInTheDocument();
    expect(
      screen.queryByLabelText(/Tu puntuación/i),
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Visto" }));

    const select = screen.getByLabelText(/Tu puntuación/i);
    expect(select).toBeInTheDocument();
    fireEvent.change(select, { target: { value: "9.5" } });
    expect((select as HTMLSelectElement).value).toBe("9.5");

    const recommendBtn = screen.getByRole("button", { name: "Sí, la recomiendo" });
    fireEvent.click(recommendBtn);
    expect(recommendBtn).toHaveAttribute("aria-pressed", "true");
  });
});
