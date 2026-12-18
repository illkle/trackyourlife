import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/health")({
  server: {
    handlers: {
      GET: async () => {
        const headers = new Headers({ "Cache-Control": "no-store" });
        const revision = process.env.SOURCE_COMMIT;
        if (revision && /^[a-f0-9]{40}$/i.test(revision)) {
          headers.set("X-Revision", revision);
        }
        return new Response("OK", { headers });
      },
    },
  },
});
