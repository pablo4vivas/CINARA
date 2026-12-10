import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

describe("Tokens visuales CINARA", () => {
  it("define la paleta Dark Cinema, tipografía moderna y tokens de foco WCAG", () => {
    const tokensCss = fs.readFileSync(
      path.resolve(process.cwd(), "src/styles/tokens.css"),
      "utf8",
    );

    expect(tokensCss).toContain("--cinara-bg-canvas: #09090b;");
    expect(tokensCss).toContain("--cinara-bg-surface: #121216;");
    expect(tokensCss).toContain("--cinara-ink-primary: #f4f4f6;");
    expect(tokensCss).toContain("--cinara-focus-ring:");
    expect(tokensCss).toContain("Space Grotesk");
    expect(tokensCss).toContain("Plus Jakarta Sans");
    expect(tokensCss).toContain('[data-theme="dark-cinema"]');
  });
});
