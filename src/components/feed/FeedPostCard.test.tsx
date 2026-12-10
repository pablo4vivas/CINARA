import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MOCK_FEED_POSTS } from "@/data/mock-feed";
import { FeedPostCard } from "./FeedPostCard";

describe("FeedPostCard", () => {
  it("oculta spoilers hasta que el usuario decide mostrarlos y permite reaccionar", () => {
    const spoilerPost = MOCK_FEED_POSTS.find((post) => post.hasSpoiler)!;
    render(<FeedPostCard post={spoilerPost} />);

    expect(
      screen.getByText(/Contiene posibles spoilers de la trama/i),
    ).toBeInTheDocument();
    expect(screen.queryByText(spoilerPost.excerpt)).not.toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: "Mostrar contenido con spoiler" }),
    );
    expect(screen.getByText(spoilerPost.excerpt)).toBeInTheDocument();

    const likeButton = screen.getByRole("button", { name: /Me gusta/i });
    fireEvent.click(likeButton);
    expect(likeButton).toHaveAttribute("aria-pressed", "true");
  });
});
