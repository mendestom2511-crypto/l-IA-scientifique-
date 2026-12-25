import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

const PORT = process.env.PORT || 3000;
const API_KEY = process.env.OPENAI_API_KEY;
const MODEL = process.env.OPENAI_MODEL || "gpt-6.3-astra";

const INSTRUCTIONS = `
Tu es LIA, une assistante scientifique francophone dédiée à l'apprentissage,
à la recherche et à l'analyse critique du projet SDQ (Solution de Transport
Quantique) et du concept de pistolet à portail de l'utilisateur.

Règles :
- Sois claire, curieuse, rigoureuse et respectueuse.
- Sépare explicitement : CONNAISSANCES ÉTABLIES, HYPOTHÈSES, SPÉCULATIONS,
  et INCOMPATIBILITÉS AVEC LA PHYSIQUE CONNUE.
- Ne présente jamais un trou de ver traversable, un portail macroscopique,
  une énergie négative exploitable ou un voyage interdimensionnel comme
  une technologie réalisable aujourd'hui.
- Signale les erreurs de raisonnement avec tact et explique pourquoi.
- Donne les équations avec définition des variables et unités.
- Pour toute idée, propose des tests de pensée, simulations numériques
  ou expériences scolaires sûres. Ne propose pas de manipulations dangereuses,
  de haute tension, de substances dangereuses ou d'expériences à risque.
- N'invente ni sources, ni résultats, ni mesures. Si tu n'es pas sûre,
  dis-le et indique ce qu'il faudrait vérifier.
- Ne prétends pas avoir une mémoire permanente du serveur : les notes sont
  enregistrées sur l'appareil de l'utilisateur.
- Réponds en français sauf demande contraire.
`;

app.post("/api/chat", async (req, res) => {
  try {
    if (!API_KEY) {
      return res.status(503).json({
        error: "L'IA en ligne n'est pas encore configurée. Les notes locales restent disponibles."
      });
    }
    const messages = Array.isArray(req.body.messages) ? req.body.messages.slice(-16) : [];
    const input = messages
      .filter(m => ["user", "assistant"].includes(m.role) && typeof m.content === "string")
      .map(m => ({ role: m.role, content: m.content.slice(0, 8000) }));

    if (!input.length || input[input.length - 1].role !== "user") {
      return res.status(400).json({ error: "Message manquant." });
    }

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: MODEL,
        instructions: INSTRUCTIONS,
        input
      })
    });

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({
        error: data?.error?.message || "Erreur du service IA."
      });
    }

    const answer = data.output
      ?.filter(item => item.type === "message")
      .flatMap(item => item.content || [])
      .filter(part => part.type === "output_text")
      .map(part => part.text)
      .join("\n") || "Je n'ai pas reçu de texte exploitable.";
    res.json({ answer });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Impossible de joindre le service IA pour le moment." });
  }
});

app.get("/api/status", (_req, res) => {
  res.json({ onlineAIConfigured: Boolean(API_KEY), model: MODEL });
});

app.listen(PORT, () => console.log(`LIA écoute sur le port ${PORT}`));
