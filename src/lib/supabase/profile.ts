import { getProfileByUsername } from "@/data/mock-profiles";
import type { UserProfile } from "@/types/cinara";
import type { LibraryStatus } from "@/types/cinara";
import { createClient } from "./server";

async function loadUserLibrary(supabase: NonNullable<Awaited<ReturnType<typeof createClient>>>, userId: string) {
  const { data } = await supabase
    .from("user_library")
    .select("title_slug, status, user_rating, progress_label, updated_at")
    .eq("user_id", userId)
    .order("updated_at", { ascending: false });
  const rows = data ?? [];
  const watched = rows.filter((r) => r.status === "visto").length;
  const rated = rows.filter((r) => typeof r.user_rating === "number").length;
  return {
    library: rows.map((r) => ({
      titleSlug: r.title_slug,
      status: r.status as LibraryStatus,
      userRating: typeof r.user_rating === "number" ? Number(r.user_rating) : undefined,
      progressLabel: r.progress_label || "En archivo", updatedAt: r.updated_at ? new Date(r.updated_at).toLocaleDateString("es-ES", { day: "numeric", month: "short" }) : "Reciente",
    })),
    stats: { titlesWatched: watched, hoursLogged: watched * 2, reviewsCount: rated, listsCount: 0, currentStreakWeeks: watched > 0 ? 1 : 0, topCreator: "Por descubrir" },
  };
}
export async function resolveProfile(username: string): Promise<UserProfile | null> {
  const mock = getProfileByUsername(username);
  if (mock) return mock;
  try {
    const supabase = await createClient();
    if (!supabase) return null;
    const { data } = await supabase
      .from("profiles")
      .select("id, username, display_name, bio, favorite_genres, is_private, created_at")
      .eq("username", username.toLowerCase())
      .maybeSingle();
    const { data: authData } = await supabase.auth.getUser();
    const u = authData?.user;
    const userId = data?.id ?? ((u?.user_metadata?.username || "").toLowerCase() === username.toLowerCase() ? u?.id : null);
    if (!userId) return null;
    const { library, stats } = await loadUserLibrary(supabase, userId);
    return {
      username: (data?.username ?? username).toLowerCase(),
      displayName: data?.display_name ?? u?.user_metadata?.display_name ?? username,
      role: "estandar",
      bio: data?.bio || "Explorando cine, series y anime desde mi archivo personal en CINARA.",
      location: "Archivo en vivo",
      memberSince: new Date(data?.created_at ?? u?.created_at ?? Date.now()).toLocaleDateString("es-ES", { month: "long", year: "numeric" }),
      isPrivate: Boolean(data?.is_private),
      affinityPct: 100,
      favoriteGenres: Array.isArray(data?.favorite_genres) && data.favorite_genres.length > 0 ? data.favorite_genres : ["Cine de autor", "Ciencia ficción"],
      stats,
      privacySettings: { library: "Pública", stats: "Pública", activity: "Pública" },
      library,
    };
  } catch {
    return null;
  }
}
