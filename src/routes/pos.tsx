import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/pos")({
  beforeLoad: () => {
    throw redirect({
      to: "/",
    });
  },
});
