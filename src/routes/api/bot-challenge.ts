import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/bot-challenge")({
  server: {
    handlers: {
      GET: async () => {
        const { createBotChallenge } = await import("@/lib/bot-protection.server");
        const challenge = createBotChallenge();
        return new Response(JSON.stringify(challenge), {
          status: 200,
          headers: {
            "content-type": "application/json; charset=utf-8",
            "cache-control": "no-store, no-cache, must-revalidate",
          },
        });
      },
    },
  },
});
