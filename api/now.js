// Vercel serverless function: the server's current time, never cached.
export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({ now: Date.now() });
}
