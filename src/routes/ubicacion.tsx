import { createFileRoute, Navigate } from "@tanstack/react-router";

export const Route = createFileRoute("/ubicacion")({
  component: () => <Navigate to="/contacto" replace />,
});
