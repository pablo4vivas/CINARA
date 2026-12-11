"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FeedPostCard } from "@/components/feed/FeedPostCard";
import { getTitleBySlug } from "@/data/mock-catalog";
import { createClient } from "@/lib/supabase/client";
import type { FeedPost } from "@/types/cinara";

export function WriteReviewForm({ titleSlug }: { titleSlug: string }) {
  const router = useRouter();
  const [user, setUser] = useState<{ id: string; username: string; name: string } | null>(null);
  const [liveReviews, setLiveReviews] = useState<FeedPost[]>([]);
  const [headline, setHeadline] = useState("");
  const [body, setBody] = useState("");
  const [rating, setRating] = useState("8.5");
  const [hasSpoiler, setHasSpoiler] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function loadLive() {
    const title = getTitleBySlug(titleSlug);
    if (!title) return;
    const { data } = await createClient().from("reviews").select("*").eq("title_slug", titleSlug).order("created_at", { ascending: false });
    if (!data) return;
    setLiveReviews(data.map((r: Record<string, unknown>) => ({
      id: String(r.id), authorUsername: String(r.author_username || "usuario"),
      authorName: String(r.author_name || "Usuario CINARA"), authorRole: "estandar",
      titleSlug: title.slug, titleName: title.title, titleKind: title.kind, postType: "resena",
      rating: r.rating != null ? Number(r.rating) : undefined,
      recommends: typeof r.recommends === "boolean" ? r.recommends : true,
      hasSpoiler: Boolean(r.has_spoiler), createdAtLabel: "Publicada",
      headline: String(r.headline || ""), excerpt: String(r.body || ""),
      reactions: { me_gusta: 1 }, commentsCount: 0,
    })));
  }

  useEffect(() => {
    try {
      const sb = createClient();
      sb.auth.getUser().then(({ data: { user: u } }) => {
        if (!u) return;
        const username = (u.user_metadata?.username || u.email?.split("@")[0] || "usuario").toLowerCase();
        setUser({ id: u.id, username, name: u.user_metadata?.display_name || username });
      }).catch(() => {});
      loadLive().catch(() => {});
    } catch {}
  }, [titleSlug]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!user || !headline.trim() || !body.trim()) return;
    setSaving(true); setError("");
    const numRating = Number(rating);
    const { error: err } = await createClient().from("reviews").insert({
      user_id: user.id, author_username: user.username, author_name: user.name,
      title_slug: titleSlug, post_type: "resena",
      rating: Number.isFinite(numRating) ? numRating : null,
      recommends: numRating >= 6, has_spoiler: hasSpoiler,
      headline: headline.trim(), body: body.trim(),
    });
    setSaving(false);
    if (err) { setError(err.message); return; }
    setHeadline(""); setBody(""); setHasSpoiler(false);
    await loadLive();
    router.refresh();
  }

  return (
    <div className="mb-6 space-y-5">
      {user ? (
        <form onSubmit={handleSubmit} className="space-y-3 rounded-[var(--cinara-radius-md)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-surface)] p-4">
          <p className="text-xs font-semibold tracking-[0.1em] text-[var(--cinara-ink-muted)] uppercase">Publicar reseña como {user.name}</p>
          <div className="grid gap-3 sm:grid-cols-[1fr_110px]">
            <input required placeholder="Titular breve de tu opinión..." value={headline} onChange={(e) => setHeadline(e.target.value)} className="rounded-lg border border-[var(--cinara-border-default)] bg-[var(--cinara-bg-elevated)] px-3 py-2 text-sm text-[var(--cinara-ink-primary)]" />
            <input type="number" step="0.5" min="0" max="10" value={rating} onChange={(e) => setRating(e.target.value)} aria-label="Nota de reseña" className="rounded-lg border border-[var(--cinara-border-default)] bg-[var(--cinara-bg-elevated)] px-3 py-2 text-sm text-[var(--cinara-ink-primary)]" />
          </div>
          <textarea required rows={3} placeholder="Comparte tu lectura, dirección o atmósfera..." value={body} onChange={(e) => setBody(e.target.value)} className="w-full rounded-lg border border-[var(--cinara-border-default)] bg-[var(--cinara-bg-elevated)] px-3 py-2 text-sm text-[var(--cinara-ink-primary)]" />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="flex items-center gap-2 text-xs text-[var(--cinara-ink-secondary)]">
              <input type="checkbox" checked={hasSpoiler} onChange={(e) => setHasSpoiler(e.target.checked)} /> Contiene spoilers
            </label>
            <button type="submit" disabled={saving} className="rounded-full bg-[var(--cinara-accent-primary)] px-4 py-2 text-xs font-semibold text-[var(--cinara-ink-on-accent)] disabled:opacity-60">
              {saving ? "Publicando..." : "Publicar reseña"}
            </button>
          </div>
          {error ? <p className="text-xs text-[var(--cinara-status-warning)]">{error}</p> : null}
        </form>
      ) : null}
      {liveReviews.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2">
          {liveReviews.map((post) => <FeedPostCard key={post.id} post={post} hideTitleLink />)}
        </div>
      ) : null}
    </div>
  );
}
