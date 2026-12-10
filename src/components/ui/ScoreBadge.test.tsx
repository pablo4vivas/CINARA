import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ScoreBadge } from "./ScoreBadge";

describe("ScoreBadge", () => {
  it("mantiene separados Community Score y Critics Score e indica muestras pequeñas", () => {
    render(
      <ScoreBadge
        communityScore={7.9}
        communityVotes={24}
        recommendationPct={83}
        criticsScore={8.2}
        criticsVotes={8}
      />,
    );

    expect(screen.getByText("Community Score")).toBeInTheDocument();
    expect(screen.getByText("7.9")).toBeInTheDocument();
    expect(screen.getByText(/Muestra en formación/i)).toBeInTheDocument();

    expect(screen.getByText("Critics Score (independiente)")).toBeInTheDocument();
    expect(screen.getByText("8.2")).toBeInTheDocument();
    expect(
      screen.getByText(/Nunca altera el Community Score/i),
    ).toBeInTheDocument();
  });

  it("indica cuando aún no se alcanza el umbral mínimo de crítica", () => {
    render(
      <ScoreBadge
        communityScore={8.1}
        communityVotes={245}
        recommendationPct={86}
        criticsScore={null}
        criticsVotes={3}
      />,
    );

    expect(
      screen.getByText(/Aún sin umbral mínimo de críticos verificados/i),
    ).toBeInTheDocument();
  });
});
