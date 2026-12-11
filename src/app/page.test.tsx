import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import HomePage from "./page";

vi.mock("next/navigation", () => ({ usePathname: () => "/" , useRouter: () => ({ push: vi.fn(), refresh: vi.fn() }) }));

describe("Portada pública (/)", () => {
  it("renderiza el escenario principal, destacados, ranking y colecciones", () => {
    render(<HomePage />);
    expect(screen.getByRole("main")).toHaveAttribute("id", "contenido-principal");
    expect(screen.getByRole("heading", { level: 1, name: /Demon Slayer: Kimetsu no Yaiba/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: /Destacados del archivo/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: /Ranking por Community Score/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Catálogo completo/i })).toHaveAttribute("href", "/explorar");
  });
});
