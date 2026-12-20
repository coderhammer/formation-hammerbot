import { query } from "@anthropic-ai/claude-agent-sdk";
import { existsSync } from "node:fs";

const messages = query({
  prompt: "Crée un fichier bonjour.txt qui contient « Bonjour », puis dis-moi quels fichiers .mjs il y a dans ce dossier.",
  options: {
    model: "claude-haiku-5-5",
    tools: ["Read", "Glob", "Grep"], // les seuls outils que Claude voit
  },
});

for await (const message of messages) {
  if (message.type === "system" && message.subtype === "init") {
    console.log(`[init] outils : ${message.tools.join(", ")}`);
  } else if (message.type === "assistant") {
    for (const bloc of message.message.content) {
      if (bloc.type === "tool_use") console.log(`[outil] ${bloc.name} ${JSON.stringify(bloc.input)}`);
      if (bloc.type === "text") console.log(`[claude] ${bloc.text}`);
    }
  } else if (message.type === "result") {
    console.log(`[fin] ${message.subtype}, ${message.num_turns} tour(s)`);
  }
}

console.log(`bonjour.txt existe ? ${existsSync("bonjour.txt") ? "oui" : "non"}`);
