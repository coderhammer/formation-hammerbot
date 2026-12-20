import { query } from "@anthropic-ai/claude-agent-sdk";

// Lance un tour, et rend l'id de sa session.
async function tour(prompt, options = {}) {
  let session;
  for await (const message of query({ prompt, options: { model: "claude-haiku-5-5", tools: [], ...options } })) {
    if (message.type === "result") {
      console.log(`[claude] ${message.result}`);
      session = message.session_id;
    }
  }
  return session;
}

const session = await tour("Retiens mon mot du jour : « bonnet-orange ». Réponds juste « Noté ».");
console.log(`[session] ${session}`);

await tour("Quel est mon mot du jour ?");                      // une nouvelle session : elle ne sait rien
await tour("Quel est mon mot du jour ?", { resume: session }); // la même session, reprise
