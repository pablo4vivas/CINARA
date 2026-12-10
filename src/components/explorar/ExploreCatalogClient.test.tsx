import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MOCK_TITLES } from "@/data/mock-catalog";
import { ExploreCatalogClient } from "./ExploreCatalogClient";

describe("ExploreCatalogClient", () => {
  it("filtra por formato, despliega filtros avanzados y muestra estado vacío recuperable", () => {
    render(<ExploreCatalogClient titles={MOCK_TITLES} />);

    // Filtra por Anime
    fireEvent.click(screen.getByRole("button", { name: "Anime" }));
    expect(
      screen.getByRole("link", { name: "Kurogane: el jardín de las linternas" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "Las cartas del observatorio" }),
    ).not.toBeInTheDocument();

    // Despliega filtros avanzados
    const advancedBtn = screen.getByRole("button", { name: "Filtros avanzados" });
    fireEvent.click(advancedBtn);
    expect(advancedBtn).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByLabelText("Género específico")).toBeInTheDocument();

    // Fuerza un estado vacío y lo restablece
    fireEvent.change(
      screen.getByLabelText(/Filtrar por título, dirección o género/i),
      { target: { value: "zzzz-inexistente" } },
    );
    expect(screen.getByRole("status")).toHaveTextContent(
      /No hay títulos que coincidan con esos filtros/i,
    );

    fireEvent.click(screen.getByRole("button", { name: "Restablecer filtros" }));
    expect(
      screen.getByRole("link", { name: "Las cartas del observatorio" }),
    ).toBeInTheDocument();
  });
});
