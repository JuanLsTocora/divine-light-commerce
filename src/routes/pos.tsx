import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { getPosUrl } from "@/config";

export const Route = createFileRoute("/pos")({
  component: PosRedirect,
});

function PosRedirect() {
  useEffect(() => {
    window.location.href = getPosUrl();
  }, []);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center p-6">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-burgundy mb-4" />
      <p className="text-muted-foreground font-serif">Redirigiendo al sistema POS...</p>
      <a href={getPosUrl()} className="mt-4 text-sm text-gold underline">
        Haz clic aquí si no eres redirigido automáticamente
      </a>
    </div>
  );
}