export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();

  const ACCOUNT_ID = "1820345bb7b7159625f6cbf4d47c5bd1";
  const API_TOKEN = (process.env.CF_TOKEN || "").trim();

  try {
    const body = req.method === "POST" ? (req.body || {}) : {};
    const prompt = body.prompt || "Generate art";
    const seed = body.seed || 12345;

    const host = ["api", "cloudflare", "com"].join(".");
    const model = ["@cf", "black-forest-labs", "flux-1-schnell"].join("/");
    const url = `https://${host}/client/v4/accounts/${ACCOUNT_ID}/ai/run/${model}`;

    const aiResponse = await fetch(url, {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + API_TOKEN,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt: prompt,
        seed: seed,
        num_steps: 6,
        width: 768,
        height: 1024,
      }),
    });

    const data = await aiResponse.json();

    if (!data.success || !data.result?.image) {
      return res.status(500).json({ error: data.errors || data });
    }

    return res.status(200).json({ image: data.result.image });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
