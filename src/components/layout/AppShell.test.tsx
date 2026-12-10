import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AppShell } from "./AppShell";

vi.mock("next/navigation", () => ({
  usePathname: () => "/explorar",
}));

describe("AppShell", () => {
  it("muestra navegación principal de escritorio, barra móvil y enlace activo", () => {
    render(
      <AppShell>
        <h1>Contenido de prueba</h1>
      </AppShell>,
    );

    const desktopNav = screen.getByRole("navigation", {
      name: "Navegación principal",
    });
    expect(desktopNav).toBeInTheDocument();
    expect(
      screen.getByRole("navigation", { name: "Barra de navegación móvil" }),
    ).toBeInTheDocument();

    const explorarLinks = screen.getAllByRole("link", { name: "Explorar" });
    expect(explorarLinks.length).toBeGreaterThanOrEqual(2);
    for (const link of explorarLinks) {
      expect(link).toHaveAttribute("aria-current", "page");
    }

    expect(
      within(desktopNav).getByRole("link", { name: /Comunidades/i }),
    ).toHaveAttribute("href", "/comunidades");
    expect(
      within(desktopNav).getByRole("link", { name: /Buscar/i }),
    ).toHaveAttribute("href", "/buscar");
    expect(
      within(desktopNav).getByRole("link", { name: /Notificaciones/i }),
    ).toHaveAttribute("href", "/notificaciones");
  });
});
