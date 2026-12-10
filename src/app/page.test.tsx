import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import HomePage from "./page";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

describe("Portada pública (/)", () => {
  it("renderiza la propuesta de CINARA, destacados, ranking comunitario y colecciones", () => {
    render(<HomePage />);

    expect(screen.getByRole("main")).toHaveAttribute("id", "contenido-principal");
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /No sé qué ver\. Voy a CINARA/i,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { level: 2, name: /Destacados del archivo/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: /Ranking por Community Score/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: /Colecciones editoriales/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Explorar catálogo curado/i }),
    ).toHaveAttribute("href", "/explorar");
  });
});
