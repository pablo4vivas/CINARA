import { getTitleBySlug } from "@/data/mock-catalog";
import type { FeedPost } from "@/types/cinara";
import { createClient } from "./server";

function mapRow(r: Record<string, unknown>): FeedPost | null {
  const title = getTitleBySlug(String(r.title_slug || ""));
  if (!title) return null;
  return {
    id: String(r.id), authorUsername: String(r.author_username || "usuario"),
    authorName: String(r.author_name || "Usuario CINARA"), authorRole: "estandar",
    titleSlug: title.slug, titleName: title.title, titleKind: title.kind,
    postType: (r.post_type as FeedPost["postType"]) || "resena",
    rating: r.rating != null ? Number(r.rating) : undefined,
    recommends: typeof r.recommends === "boolean" ? r.recommends : undefined,
    hasSpoiler: Boolean(r.has_spoiler),
    createdAtLabel: r.created_at ? new Date(String(r.created_at)).toLocaleDateString("es-ES", { day: "numeric", month: "short" }) : "Ahora",
    headline: String(r.headline || ""), excerpt: String(r.body || ""),
    reactions: { me_gusta: 1 }, commentsCount: 0,
  };
}

export async function fetchReviews(filter?: { titleSlug?: string; authorUsername?: string }): Promise<FeedPost[]> {
  try {
    const supabase = await createClient();
    if (!supabase) return [];
    let q = supabase.from("reviews").select("*").order("created_at", { ascending: false }).limit(20);
    if (filter?.titleSlug) q = q.eq("title_slug", filter.titleSlug);
    if (filter?.authorUsername) q = q.eq("author_username", filter.authorUsername.toLowerCase());
    const { data } = await q;
    return (data ?? []).map((r) => mapRow(r)).filter((x): x is FeedPost => x !== null);
  } catch { return []; }
}
