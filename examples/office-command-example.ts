// Example only — intentionally incomplete.
// Sketches the chat-first service control idea.

export default function register(api: any) {
  api.registerCommand({
    name: "office",
    description: "Manage Star Office UI from chat.",
    acceptsArgs: true,
    async handler(ctx: any) {
      const args = (ctx.args || "").trim();
      const [action, modifier] = args.split(/\s+/).filter(Boolean);

      if (!action) {
        return {
          text: [
            "Office commands:",
            "",
            "/office status",
            "/office start",
            "/office start restart",
            "/office tunnel",
            "/office tunnel restart",
            "/office tunnel stop",
          ].join("\n"),
        };
      }

      if (action === "status") {
        return { text: "backend: running\ntunnel: stopped" };
      }

      if (action === "start") {
        return { text: modifier === "restart" ? "backend restarted" : "backend started" };
      }

      if (action === "tunnel") {
        if (modifier === "stop") return { text: "tunnel stopped" };
        return { text: "tunnel started: https://example.trycloudflare.com" };
      }

      return { text: "Unknown subcommand. Try /office" };
    },
  });
}
