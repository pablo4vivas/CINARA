import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { GenerativeCover } from "./GenerativeCover";

describe("GenerativeCover", () => {
  it("renderiza portada tipográfica accesible con título, año, formato y dirección", () => {
    render(
      <GenerativeCover
        title="Las cartas del observatorio"
        year={2025}
        creatorOrDirector="Valeria Santamaría"
        kind="pelicula"
        paletteKey="drama_archivo"
        primaryGenre="Drama"
      />,
    );

    const cover = screen.getByRole("img", {
      name: /Portada tipográfica de Las cartas del observatorio \(2025\)/i,
    });
    expect(cover).toBeInTheDocument();
    expect(screen.getByText("Película")).toBeInTheDocument();
    expect(screen.getByText("2025")).toBeInTheDocument();
    expect(screen.getByText("Valeria Santamaría")).toBeInTheDocument();
    expect(screen.getByText("Archivo CINARA")).toBeInTheDocument();
  });

  it("oculta la portada al árbol de accesibilidad cuando es decorativa", () => {
    const { container } = render(
      <GenerativeCover
        title="Bruma en la estación norte"
        year={2024}
        creatorOrDirector="Mateo Alarcón"
        kind="serie"
        paletteKey="misterio_nocturno"
        decorative
      />,
    );

    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
  });
});
