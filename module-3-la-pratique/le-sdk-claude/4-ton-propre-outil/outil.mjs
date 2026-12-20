import { query, tool, createSdkMcpServer } from "@anthropic-ai/claude-agent-sdk";
import { z } from "zod";

// Un outil à toi : du code ordinaire, que Claude peut appeler.
const compterLettres = tool(
  "compter_lettres",
  "Compte combien de fois une lettre apparaît dans un texte (sans tenir compte des majuscules ni des accents).",
  { texte: z.string(), lettre: z.string().length(1) },
  async ({ texte, lettre }) => {
    const sansAccents = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
    const n = [...sansAccents(texte)].filter((c) => c === sansAccents(lettre)).length;
    console.log(`  (ton code a tourné : ${n} « ${lettre} » dans « ${texte} »)`);
    return { content: [{ type: "text", text: String(n) }] };
  },
);

const atelier = createSdkMcpServer({ name: "atelier", tools: [compterLettres] });

const messages = query({
  prompt: "Combien de fois la lettre r apparaît-elle dans « arrière-grand-mère » ? Utilise ton outil.",
  options: {
    model: "claude-haiku-5-5",
    mcpServers: { atelier },
    tools: [],                                     // aucun outil de Claude Code : seulement le tien
    allowedTools: ["mcp__atelier__compter_lettres"], // permis sans demander
  },
});

for await (const message of messages) {
  if (message.type === "assistant") {
    for (const bloc of message.message.content) {
      if (bloc.type === "tool_use") console.log(`[outil] ${bloc.name} ${JSON.stringify(bloc.input)}`);
      if (bloc.type === "text") console.log(`[claude] ${bloc.text}`);
    }
  } else if (message.type === "result") {
    console.log(`[fin] ${message.subtype}, ${message.num_turns} tour(s)`);
  }
}
