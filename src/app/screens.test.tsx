import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import ExplorarPage from "./explorar/page";
import InicioDemoPage from "./inicio/page";
import ProfilePage from "./perfil/[username]/page";
import TitleDetailPage from "./titulo/[slug]/page";

vi.mock("next/navigation", () => ({
  usePathname: () => "/inicio",
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND");
  },
}));

describe("Pantallas principales del prototipo Sprint 0", () => {
  it("renderiza Inicio autenticado de demostración (/inicio)", () => {
    render(<InicioDemoPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: /Hola, Clara Mendoza/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: /Gente como tú/i }),
    ).toBeInTheDocument();
  });

  it("renderiza Explorar (/explorar) con catálogo, estrenos y colecciones", () => {
    render(<ExplorarPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Explorar películas, series y anime/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /Estrenos y novedades recientes/i,
      }),
    ).toBeInTheDocument();
  });

  it("renderiza la ficha audiovisual (/titulo/[slug]) con procedencia y disponibilidad", async () => {
    const view = await TitleDetailPage({
      params: Promise.resolve({ slug: "las-cartas-del-observatorio" }),
    });
    render(view);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Las cartas del observatorio",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Información confirmada/i)).toBeInTheDocument();
    expect(screen.getByText("Sala Independiente Digital")).toBeInTheDocument();
  });

  it("renderiza perfil público y perfil privado controlado (/perfil/[username])", async () => {
    const publicView = await ProfilePage({
      params: Promise.resolve({ username: "clara-mendoza" }),
    });
    const { unmount } = render(publicView);

    expect(
      screen.getByRole("heading", { level: 1, name: "Clara Mendoza" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Biblioteca reciente")).toBeInTheDocument();
    unmount();

    const privateView = await ProfilePage({
      params: Promise.resolve({ username: "lucia-bernal" }),
    });
    render(privateView);

    expect(
      screen.getByRole("heading", { level: 1, name: "Lucía Bernal" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Este perfil es privado")).toBeInTheDocument();
  });
});
