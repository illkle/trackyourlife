import { createFileRoute } from "@tanstack/react-router";

// Prerendering loads the route tree without runtime auth credentials.
const handleAuth = async ({ request }: { request: Request }) => {
  const { auth } = await import("~/auth/server");
  return auth.handler(request);
};

export const Route = createFileRoute("/api/auth/$")({
  server: {
    handlers: {
      GET: handleAuth,
      POST: handleAuth,
    },
  },
});
