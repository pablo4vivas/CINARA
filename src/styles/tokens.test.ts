import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

describe("Tokens visuales CINARA", () => {
  it("define la paleta marfil/arena, tipografía editorial y tokens de foco WCAG", () => {
    const tokensCss = fs.readFileSync(
      path.resolve(process.cwd(), "src/styles/tokens.css"),
      "utf8",
    );

    expect(tokensCss).toContain("--cinara-bg-canvas: #fbf8f2;");
    expect(tokensCss).toContain("--cinara-bg-surface: #f4ede1;");
    expect(tokensCss).toContain("--cinara-ink-primary: #231b15;");
    expect(tokensCss).toContain("--cinara-focus-ring:");
    expect(tokensCss).toContain("Newsreader");
    expect(tokensCss).toContain("Plus Jakarta Sans");
    expect(tokensCss).toContain('[data-theme="obsidian"]');
  });
});
