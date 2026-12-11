"use client";
import { useEffect, useState } from "react";
import { LIBRARY_STATUS_META } from "@/lib/labels";
import type { LibraryStatus } from "@/types/cinara";
import { createClient } from "./client";

export function useLibraryEntry(titleSlug: string | undefined, initialStatus: LibraryStatus) {
  const [status, setStatus] = useState<LibraryStatus>(initialStatus);
  const [rating, setRating] = useState<number>(8.5);
  const [recommends, setRecommends] = useState<boolean | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [syncState, setSyncState] = useState<"idle" | "saving" | "saved" | "error">("idle");

  useEffect(() => {
    if (!titleSlug) return;
    let active = true;
    try { createClient().auth.getUser().then(async ({ data: { user } }) => {
      if (!active || !user) return;
      setUserId(user.id);
      const { data } = await createClient().from("user_library").select("status, user_rating, recommended").eq("user_id", user.id).eq("title_slug", titleSlug).maybeSingle();
      if (!active || !data) return;
      setStatus(data.status as LibraryStatus);
      if (typeof data.user_rating === "number") setRating(Number(data.user_rating));
      setRecommends(typeof data.recommended === "boolean" ? data.recommended : null);
    }).catch(() => {}); } catch {}
    return () => { active = false; };
  }, [titleSlug]);

  async function save(nextStatus: LibraryStatus, nextRating: number, nextRec: boolean | null) {
    setStatus(nextStatus); setRating(nextRating); setRecommends(nextRec);
    if (!titleSlug || !userId) return;
    setSyncState("saving");
    const { error } = await createClient().from("user_library").upsert({
      user_id: userId, title_slug: titleSlug, status: nextStatus,
      user_rating: nextStatus === "visto" ? nextRating : null,
      recommended: nextStatus === "visto" ? Boolean(nextRec) : false,
      progress_label: LIBRARY_STATUS_META[nextStatus].label, updated_at: new Date().toISOString(),
    }, { onConflict: "user_id,title_slug" });
    setSyncState(error ? "error" : "saved");
  }
  return { status, rating, recommends, userId, syncState, save };
}
