export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método no permitido." });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: "Falta configurar OPENAI_API_KEY en el servidor."
    });
  }

  const messages = req.body?.messages;
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: "Envía un mensaje para comenzar." });
  }

  const safeMessages = messages.slice(-12).map((m) => ({
    role: m.role === "assistant" ? "assistant" : "user",
    content: String(m.content || "").slice(0, 4000)
  }));

  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-6-luna",
        instructions: "Eres CHAVEZ AI, un asistente amable, útil y seguro. Responde en español claro. No afirmes ser humano. Si no sabes algo, dilo.",
        input: safeMessages,
        max_output_tokens: 700
      })
    });

    const data = await response.json();
    if (!response.ok) {
      console.error("OpenAI API error:", data);
      return res.status(502).json({
        error: "La IA no pudo responder. Revisa la configuración de la API."
      });
    }

    const answer = (data.output || [])
      .flatMap(item => item.content || [])
      .filter(item => item.type === "output_text")
      .map(item => item.text)
      .join("\n");

    return res.status(200).json({ answer: answer || "No recibí una respuesta. Inténtalo otra vez." });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Error de conexión. Inténtalo de nuevo." });
  }
}
