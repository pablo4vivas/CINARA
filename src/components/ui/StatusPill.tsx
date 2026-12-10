import {
  LIBRARY_STATUS_META,
  PROFILE_ROLE_LABELS,
  PROVENANCE_STATUS_META,
} from "@/lib/labels";
import type { LibraryStatus, ProfileRole, ProvenanceStatus } from "@/types/cinara";

export function LibraryStatusPill({ status }: { status: LibraryStatus }) {
  const meta = LIBRARY_STATUS_META[status];
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${meta.toneClass}`}
    >
      {meta.label}
    </span>
  );
}

export function ProfileRolePill({ role }: { role: ProfileRole }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[var(--cinara-border-default)] bg-[var(--cinara-bg-surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--cinara-ink-secondary)]">
      {PROFILE_ROLE_LABELS[role]}
    </span>
  );
}

export function ProvenancePill({ status }: { status: ProvenanceStatus }) {
  const meta = PROVENANCE_STATUS_META[status];
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${meta.toneClass}`}
    >
      {meta.label}
    </span>
  );
}
