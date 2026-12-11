"use client";

import { useEffect, useState } from "react";
import { getTitleBySlug } from "@/data/mock-catalog";
import { createClient } from "@/lib/supabase/client";
import { StateNotice } from "@/components/ui/StateNotice";
import type { FeedPost } from "@/types/cinara";
import { FeedPostCard } from "./FeedPostCard";

type FeedFilter = "todos" | "resena" | "debate" | "opinion";

export function ForYouFeedClient({ posts }: { posts: FeedPost[] }) {
  const [filter, setFilter] = useState<FeedFilter>("todos");
  const [compactSocial, setCompactSocial] = useState(false);
  const [livePosts, setLivePosts] = useState<FeedPost[]>([]);
  useEffect(() => { (async () => { try { const { data } = await createClient().from("reviews").select("*").order("created_at", { ascending: false }).limit(20); if (!data) return; const mapped = data.flatMap((r: Record<string, unknown>) => { const t = getTitleBySlug(String(r.title_slug || "")); return t ? [{ id: String(r.id), authorUsername: String(r.author_username || "usuario"), authorName: String(r.author_name || "Usuario CINARA"), authorRole: "estandar" as const, titleSlug: t.slug, titleName: t.title, titleKind: t.kind, postType: "resena" as const, rating: typeof r.rating === "number" ? Number(r.rating) : undefined, recommends: typeof r.recommends === "boolean" ? r.recommends : undefined, hasSpoiler: Boolean(r.has_spoiler), createdAtLabel: "Reciente", headline: String(r.headline || ""), excerpt: String(r.body || ""), reactions: { me_gusta: 1 }, commentsCount: 0 }] : []; }); if (mapped.length) setLivePosts(mapped); } catch {} })(); }, []);

  const visiblePosts = [...livePosts, ...posts].filter((post) =>
    filter === "todos" ? true : post.postType === filter,
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--cinara-radius-md)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-surface)] px-4 py-3">
        <div role="group" aria-label="Filtrar feed Para ti" className="flex flex-wrap gap-1.5">
          {(
            [
              ["todos", "Todo Para ti"],
              ["resena", "Reseñas"],
              ["debate", "Debates"],
              ["opinion", "Opiniones"],
            ] as Array<[FeedFilter, string]>
          ).map(([value, label]) => {
            const active = filter === value;
            return (
              <button
                key={value}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(value)}
                className={`min-h-9 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "border-[var(--cinara-accent-primary)] bg-[var(--cinara-accent-primary)] text-[var(--cinara-ink-on-accent)]"
                    : "border-[var(--cinara-border-default)] bg-[var(--cinara-bg-elevated)] text-[var(--cinara-ink-secondary)] hover:bg-[var(--cinara-bg-subtle)]"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-medium text-[var(--cinara-ink-secondary)]">
          <input
            type="checkbox"
            checked={compactSocial}
            onChange={(event) => setCompactSocial(event.target.checked)}
            className="h-4 w-4 accent-[var(--cinara-accent-primary)]"
          />
          <span>Priorizar calma editorial (mostrar máximo 2 publicaciones)</span>
        </label>
      </div>

      {visiblePosts.length === 0 ? (
        <StateNotice
          variant="empty"
          title="No hay publicaciones en esta vista"
          description="Cambia el filtro para volver a ver reseñas y debates de tu comunidad."
          onRetry={() => setFilter("todos")}
          retryLabel="Ver todo Para ti"
        />
      ) : (
        <div className="space-y-4">
          {(compactSocial ? visiblePosts.slice(0, 2) : visiblePosts).map((post) => (
            <FeedPostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
