import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  ScrollRestoration,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Navbar } from "../components/site/Navbar";
import { Footer } from "../components/site/Footer";
import { WhatsAppFloat } from "../components/site/WhatsAppFloat";
import { CartProvider } from "../lib/cart";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-parchment px-4">
      <div className="max-w-md text-center">
        <h1 className="font-serif text-7xl text-burgundy">404</h1>
        <h2 className="mt-4 font-serif text-xl text-burgundy">Página no encontrada</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          El camino que buscas no existe o ha sido movido.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-burgundy px-6 py-3 text-sm text-ivory hover:bg-gradient-gold hover:text-burgundy transition"
        >
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-parchment px-4">
      <div className="max-w-md text-center">
        <h1 className="font-serif text-2xl text-burgundy">Algo no fluyó como esperábamos</h1>
        <p className="mt-2 text-sm text-muted-foreground">Intenta de nuevo o vuelve al inicio.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button onClick={() => { router.invalidate(); reset(); }} className="rounded-full bg-burgundy px-5 py-2 text-sm text-ivory">Reintentar</button>
          <a href="/" className="rounded-full border border-burgundy px-5 py-2 text-sm text-burgundy">Inicio</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Artículos Religiosos Getsemaní · Fe, Devoción y Espiritualidad" },
      { name: "description", content: "Descubre nuestra colección de artículos religiosos elaborados con tradición artesanal." },
      { property: "og:title", content: "Artículos Religiosos Getsemaní · Fe, Devoción y Espiritualidad" },
      { property: "og:description", content: "Descubre nuestra colección de artículos religiosos elaborados con tradición artesanal." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Artículos Religiosos Getsemaní · Fe, Devoción y Espiritualidad" },
      { name: "twitter:description", content: "Descubre nuestra colección de artículos religiosos elaborados con tradición artesanal." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/1f4ac206-e4c0-4ea3-92b2-0ac6dddc7268/id-preview-d625dc35--d676ee62-3791-4379-82c2-ba2061c994e7.lovable.app-1785241013979.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/1f4ac206-e4c0-4ea3-92b2-0ac6dddc7268/id-preview-d625dc35--d676ee62-3791-4379-82c2-ba2061c994e7.lovable.app-1785241013979.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <ScrollRestoration />
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main key={currentPath} className="flex-1 animate-page-enter"><Outlet /></main>
          <Footer />
          <WhatsAppFloat />
        </div>
      </CartProvider>
    </QueryClientProvider>
  );
}
