import { query } from "@anthropic-ai/claude-agent-sdk";
import { cpSync, existsSync } from "node:fs";
import { resolve } from "node:path";

// Au premier lancement, copie le projet d'exemple. Si caisse/ existe déjà, on n'y touche pas.
if (!existsSync("caisse")) cpSync("caisse-modele", "caisse", { recursive: true });

const messages = query({
  prompt: "Les tests de ce projet échouent. Trouve le bug dans prix.mjs, corrige-le, puis relance les tests avec `node --test`.",
  options: {
    model: "claude-haiku-5-5",
    cwd: resolve("caisse"),               // Claude travaille dans ce dossier
    permissionMode: "acceptEdits",        // il peut modifier les fichiers du dossier sans demander
    allowedTools: ["Bash(node --test *)"], // et lancer les tests sans demander
    maxTurns: 15,
  },
});

for await (const message of messages) {
  if (message.type === "system" && message.subtype === "init") {
    console.log(`[init] dossier ${message.cwd}, mode ${message.permissionMode}`);
  } else if (message.type === "assistant") {
    for (const bloc of message.message.content) {
      if (bloc.type === "tool_use") console.log(`[outil] ${bloc.name} ${JSON.stringify(bloc.input).slice(0, 100)}`);
      if (bloc.type === "text") console.log(`[claude] ${bloc.text}`);
    }
  } else if (message.type === "result") {
    console.log(`[fin] ${message.subtype}, ${message.num_turns} tour(s), ${message.total_cost_usd.toFixed(4)} $`);
    for (const refus of message.permission_denials) console.log(`[refusé] ${refus.tool_name} ${JSON.stringify(refus.tool_input)}`);
  }
}
