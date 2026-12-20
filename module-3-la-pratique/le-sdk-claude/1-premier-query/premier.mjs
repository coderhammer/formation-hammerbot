import { query } from "@anthropic-ai/claude-agent-sdk";

const messages = query({
  prompt: "En une phrase : qui es-tu ?",
  options: { model: "claude-haiku-5-5", maxTurns: 1 },
});

for await (const message of messages) {
  if (message.type === "system" && message.subtype === "init") {
    console.log(`[init] Claude Code ${message.claude_code_version}, modèle ${message.model}, ${message.tools.length} outils, dossier ${message.cwd}`);
  } else if (message.type === "assistant") {
    for (const bloc of message.message.content) {
      if (bloc.type === "text") console.log(`[claude] ${bloc.text}`);
    }
  } else if (message.type === "result") {
    console.log(`[fin] ${message.subtype}, ${message.num_turns} tour(s), ${message.duration_ms} ms, ${message.total_cost_usd.toFixed(4)} $`);
  } else {
    console.log(`[${message.type}${message.subtype ? "/" + message.subtype : ""}]`);
  }
}
