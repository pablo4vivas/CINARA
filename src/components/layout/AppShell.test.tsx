import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AppShell } from "./AppShell";

vi.mock("next/navigation", () => ({
  usePathname: () => "/explorar",
  useRouter: () => ({ push: vi.fn(), refresh: vi.fn() }) }));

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
    const mobileNav = screen.getByRole("navigation", {
      name: "Barra de navegación móvil",
    });

    expect(desktopNav).toBeInTheDocument();
    expect(mobileNav).toBeInTheDocument();

    expect(
      within(desktopNav).getByRole("link", { name: "Explorar" }),
    ).toHaveAttribute("aria-current", "page");
    expect(
      within(mobileNav).getByRole("link", { name: "Explorar" }),
    ).toHaveAttribute("aria-current", "page");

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
