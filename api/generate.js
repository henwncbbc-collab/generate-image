export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const ACCOUNT_ID = "1820345bb7b7159625f6cbf4d47c5bd1";
  const API_TOKEN = "cfut_B3BossMF8V4Fw3IzO7pibqEKLONf01lcsTlLJ5y7b3be1b30";

  try {
    const { prompt, seed } = req.body || {};
    const host = ["api", "cloudflare", "com"].join(".");
    const url = `https://${host}/client/v4/accounts/${ACCOUNT_ID}/ai/run/@cf/black-forest-labs/flux-1-dev`;

    const aiResponse = await fetch(url, {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + API_TOKEN,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt: prompt || "Generate art",
        seed: seed || 12345,
        num_steps: 20,
        guidance: 7.5,
        width: 768,
        height: 1024,
      }),
    });

    const data = await aiResponse.json();

    if (!data.success || !data.result?.image) {
      return res.status(500).json({ error: data.errors || "Generation failed" });
    }

    return res.status(200).json({ image: data.result.image });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
