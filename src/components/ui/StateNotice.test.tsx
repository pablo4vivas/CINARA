import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { StateNotice } from "./StateNotice";

describe("StateNotice", () => {
  it("renderiza estado de carga con rol status", () => {
    render(
      <StateNotice
        variant="loading"
        title="Cargando catálogo"
        description="Preparando fichas de prueba."
      />,
    );

    expect(screen.getByRole("status")).toBeInTheDocument();
    expect(screen.getByText(/Cargando archivo/i)).toBeInTheDocument();
  });

  it("renderiza estado de error con rol alert y dispara reintento", () => {
    const onRetry = vi.fn();
    render(
      <StateNotice
        variant="error"
        title="Error controlado"
        description="No se pudo cargar la sección."
        onRetry={onRetry}
      />,
    );

    expect(screen.getByRole("alert")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Reintentar" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
