export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();

  const ACCOUNT_ID = "1820345bb7b7159625f6cbf4d47c5bd1";
  const API_TOKEN = (process.env.CF_TOKEN || "").trim();
  const randomSeed = Math.floor(Math.random() * 2147483647);

  try {
    const prompt = "An illustration for this artistic concept: In an era where AI produces a visual image in seconds, the value of illustration declines and pure thought becomes the core of art; the artist steps back from making pictures and hands image creation over to the ordinary viewer. 15x20 cm vertical format";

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
        prompt,
        seed: randomSeed
      })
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
