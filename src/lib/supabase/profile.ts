import { getProfileByUsername, type UserProfile } from "@/data/mock-profiles";
import { createClient } from "./server";

export async function resolveProfile(username: string): Promise<UserProfile | null> {
  const mock = getProfileByUsername(username);
  if (mock) return mock;
  try {
    const supabase = await createClient();
    if (!supabase) return null;
    const { data } = await supabase
      .from("profiles")
      .select("username, display_name, bio, favorite_genres, is_private, created_at")
      .eq("username", username.toLowerCase())
      .maybeSingle();
    if (!data) {
      const { data: authData } = await supabase.auth.getUser();
      const u = authData?.user;
      if (u && (u.user_metadata?.username || "").toLowerCase() === username.toLowerCase()) {
        return {
          username: username.toLowerCase(),
          displayName: u.user_metadata?.display_name || username,
          role: "usuario",
          bio: "Explorando cine, series y anime desde mi archivo personal en CINARA.",
          location: "Archivo en vivo",
          memberSince: new Date(u.created_at).toLocaleDateString("es-ES", { month: "long", year: "numeric" }),
          isPrivate: false,
          affinityPct: 100,
          favoriteGenres: ["Cine de autor", "Ciencia ficción"],
          stats: { titlesWatched: 0, hoursLogged: 0, reviewsCount: 0, topCreator: "Por descubrir" },
          privacySettings: { library: "Pública", stats: "Pública", activity: "Pública" },
          library: [],
        };
      }
      return null;
    }
    return {
      username: data.username,
      displayName: data.display_name,
      role: "usuario",
      bio: data.bio || "Explorando cine, series y anime desde mi archivo personal en CINARA.",
      location: "Archivo en vivo",
      memberSince: new Date(data.created_at).toLocaleDateString("es-ES", { month: "long", year: "numeric" }),
      isPrivate: Boolean(data.is_private),
      affinityPct: 100,
      favoriteGenres: Array.isArray(data.favorite_genres) && data.favorite_genres.length > 0 ? data.favorite_genres : ["Cine de autor", "Ciencia ficción"],
      stats: { titlesWatched: 0, hoursLogged: 0, reviewsCount: 0, topCreator: "Por descubrir" },
      privacySettings: { library: "Pública", stats: "Pública", activity: "Pública" },
      library: [],
    };
  } catch {
    return null;
  }
}
