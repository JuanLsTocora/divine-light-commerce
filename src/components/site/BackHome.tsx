import { Link } from "@tanstack/react-router";
import { Home } from "lucide-react";

export function BackHome() {
  return (
    <div className="border-t border-gold/25 bg-cream py-12">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-burgundy text-ivory hover:bg-gradient-gold hover:text-burgundy transition font-medium tracking-wide shadow-warm"
        >
          <Home className="w-4 h-4" />
          Regresar al inicio
        </Link>
      </div>
    </div>
  );
}
