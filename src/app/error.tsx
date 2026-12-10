"use client";

import { AppShell } from "@/components/layout/AppShell";
import { StateNotice } from "@/components/ui/StateNotice";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: GlobalErrorProps) {
  return (
    <AppShell>
      <StateNotice
        variant="error"
        title="No pudimos mostrar esta sección"
        description={
          error.message ||
          "Ocurrió un error inesperado al cargar la vista del prototipo."
        }
        onRetry={reset}
        retryLabel="Intentar de nuevo"
      />
    </AppShell>
  );
}
