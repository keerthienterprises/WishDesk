// Daily ping so the free Supabase project never counts as inactive and pauses itself
// (free projects pause after 7 days without database activity). Run by the Vercel cron in vercel.json.
export default async function handler(req, res) {
  // Vercel sends this header on cron runs when CRON_SECRET is set; others are turned away
  if (process.env.CRON_SECRET && req.headers.authorization !== `Bearer ${process.env.CRON_SECRET}`) {
    return res.status(401).json({ ok: false })
  }
  const url = process.env.VITE_SUPABASE_URL
  const key = process.env.VITE_SUPABASE_ANON_KEY
  try {
    const response = await fetch(`${url}/rest/v1/org_settings?select=id&limit=1`, { headers: { apikey: key } })
    return res.status(response.ok ? 200 : 502).json({ ok: response.ok, status: response.status, at: new Date().toISOString() })
  } catch (err) {
    return res.status(502).json({ ok: false, error: err.message })
  }
}
