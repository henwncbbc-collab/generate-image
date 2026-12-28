export default async function handler(req, res) {
  const S_URL = ["https://aocapokxeveusqdtsaup", "supabase", "co"].join(".");
  const S_KEY = "sb_publishable_xbjfijZxZvDX_wc9VYXnxg_TZRx381o";
  const endpoint = `${S_URL}/rest/v1/artworks`;

  const headers = {
    "apikey": S_KEY,
    "Authorization": "Bearer " + S_KEY,
    "Content-Type": "application/json",
    "Prefer": "return=representation"
  };

  try {
    if (req.method === "POST") {
      const { seed, image_data } = req.body || {};
      const r = await fetch(endpoint, {
        method: "POST",
        headers,
        body: JSON.stringify({ seed, image_data })
      });
      const data = await r.json();
      return res.status(r.status).json(data);
    }

    const r = await fetch(`${endpoint}?select=id,image_data&image_data=not.is.null&order=created_at.desc&limit=60`, {
      headers
    });
    const data = await r.json();
    return res.status(r.status).json(Array.isArray(data) ? data : []);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
