// Vercel serverless function: returns the visitor's country code from Vercel's edge headers.
export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({ country: req.headers["x-vercel-ip-country"] || null });
}
