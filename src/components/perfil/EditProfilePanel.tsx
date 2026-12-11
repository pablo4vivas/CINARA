"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

const GENRE_OPTIONS = ["Cine de autor", "Ciencia ficción", "Drama", "Thriller", "Anime", "Documental", "Animación", "Terror", "Comedia"];

interface EditProfilePanelProps {
  username: string;
  initialDisplayName: string;
  initialBio: string;
  initialGenres: string[];
  initialPrivate: boolean;
}

export function EditProfilePanel(props: EditProfilePanelProps) {
  const router = useRouter();
  const [userId, setUserId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [displayName, setDisplayName] = useState(props.initialDisplayName);
  const [bio, setBio] = useState(props.initialBio);
  const [genres, setGenres] = useState<string[]>(props.initialGenres);
  const [isPrivate, setIsPrivate] = useState(props.initialPrivate);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    try {
      createClient().auth.getUser().then(({ data: { user } }) => {
        if (!user) return;
        const metaUser = (user.user_metadata?.username || "").toLowerCase();
        if (metaUser === props.username.toLowerCase()) setUserId(user.id);
      }).catch(() => {});
    } catch {}
  }, [props.username]);
  if (!userId) return null;

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!userId) return;
    setSaving(true);
    const cleanName = displayName.trim() || props.initialDisplayName;
    await createClient().from("profiles").upsert({
      id: userId, username: props.username.toLowerCase(), display_name: cleanName,
      bio: bio.trim(), favorite_genres: genres, is_private: isPrivate, updated_at: new Date().toISOString(),
    }, { onConflict: "id" });
    setSaving(false);
    setOpen(false);
    router.refresh();
  }

  return (
    <div className="mt-4">
      <button type="button" onClick={() => setOpen((v) => !v)} className="rounded-full border border-[var(--cinara-border-default)] bg-[var(--cinara-bg-elevated)] px-3.5 py-1.5 text-xs font-medium text-[var(--cinara-ink-primary)] hover:bg-[var(--cinara-bg-subtle)]">
        {open ? "Cerrar edición" : "Editar perfil"}
      </button>
      {open ? (
        <form onSubmit={handleSave} className="mt-4 space-y-4 rounded-[var(--cinara-radius-md)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] p-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-xs font-medium text-[var(--cinara-ink-secondary)]">Nombre visible
              <input value={displayName} onChange={(e) => setDisplayName(e.target.value)} className="mt-1 w-full rounded-lg border border-[var(--cinara-border-default)] bg-[var(--cinara-bg-surface)] px-3 py-2 text-sm text-[var(--cinara-ink-primary)]" />
            </label>
            <label className="flex items-center gap-2 pt-5 text-xs font-medium text-[var(--cinara-ink-secondary)]">
              <input type="checkbox" checked={isPrivate} onChange={(e) => setIsPrivate(e.target.checked)} />
              Perfil privado (oculta biblioteca a visitantes)
            </label>
          </div>
          <label className="block text-xs font-medium text-[var(--cinara-ink-secondary)]">Biografía
            <textarea rows={2} value={bio} onChange={(e) => setBio(e.target.value)} className="mt-1 w-full rounded-lg border border-[var(--cinara-border-default)] bg-[var(--cinara-bg-surface)] px-3 py-2 text-sm text-[var(--cinara-ink-primary)]" />
          </label>
          <div className="flex flex-wrap gap-1.5">
            {GENRE_OPTIONS.map((g) => {
              const active = genres.includes(g);
              return (
                <button key={g} type="button" onClick={() => setGenres(active ? genres.filter((x) => x !== g) : [...genres, g])} className={`rounded-full border px-2.5 py-1 text-xs ${active ? "border-[var(--cinara-accent-primary)] bg-[var(--cinara-accent-primary)] text-[var(--cinara-ink-on-accent)]" : "border-[var(--cinara-border-default)] bg-[var(--cinara-bg-surface)] text-[var(--cinara-ink-secondary)]"}`}>
                  {g}
                </button>
              );
            })}
          </div>
          <button type="submit" disabled={saving} className="rounded-full bg-[var(--cinara-accent-primary)] px-4 py-2 text-xs font-semibold text-[var(--cinara-ink-on-accent)] disabled:opacity-60">
            {saving ? "Guardando..." : "Guardar cambios"}
          </button>
        </form>
      ) : null}
    </div>
  );
}
