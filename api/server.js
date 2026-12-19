// Emails each seat request from the AI for Executives website through Resend.
// No dependencies: uses Node's built-in http server and fetch.
//
// Environment variables (set on the Render service):
//   RESEND_API_KEY   Resend API key (required to send)
//   TO_EMAIL         where requests go (default support@ai-for-executives.academy)
//   FROM_EMAIL       sender, on a domain verified in Resend
//                    (default "AI for Executives <bookings@ai-for-executives.academy>")
//   ALLOWED_ORIGINS  comma-separated site origins allowed to post the form

const http = require("node:http");

const PORT = process.env.PORT || 10000;
const TO = process.env.TO_EMAIL || "support@ai-for-executives.academy";
const FROM = process.env.FROM_EMAIL || "AI for Executives <bookings@ai-for-executives.academy>";
const ORIGINS = (process.env.ALLOWED_ORIGINS ||
  "https://ai-for-executives.onrender.com,https://ai-for-executives.academy,https://www.ai-for-executives.academy")
  .split(",").map(s => s.trim()).filter(Boolean);

const FIELDS = [
  ["name", "Name", 120],
  ["email", "Email", 200],
  ["company", "Company", 200],
  ["role", "Role", 120],
  ["city", "City", 80],
  ["date", "Date", 80],
  ["venue", "Venue", 200],
  ["price", "Price", 40],
  ["notes", "Notes", 3000],
];

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Simple per-IP limit: 5 requests per 10 minutes.
const hits = new Map();
function limited(ip) {
  const now = Date.now(), win = 10 * 60 * 1000;
  const list = (hits.get(ip) || []).filter(t => now - t < win);
  list.push(now);
  hits.set(ip, list);
  return list.length > 5;
}

function send(res, status, body, origin) {
  const headers = { "Content-Type": "application/json", Vary: "Origin" };
  if (origin && ORIGINS.includes(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
    headers["Access-Control-Allow-Methods"] = "POST, OPTIONS";
    headers["Access-Control-Allow-Headers"] = "Content-Type";
  }
  res.writeHead(status, headers);
  res.end(status === 204 ? undefined : JSON.stringify(body));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", chunk => {
      data += chunk;
      if (data.length > 20000) { reject(new Error("too large")); req.destroy(); }
    });
    req.on("end", () => resolve(data));
    req.on("error", reject);
  });
}

async function handleRequest(req, res, origin) {
  if (!ORIGINS.includes(origin || "")) return send(res, 403, { ok: false, error: "origin" }, origin);
  const ip = (req.headers["x-forwarded-for"] || req.socket.remoteAddress || "").split(",")[0].trim();
  if (limited(ip)) return send(res, 429, { ok: false, error: "Too many requests. Please try again later." }, origin);

  let input;
  try { input = JSON.parse(await readBody(req)); } catch { return send(res, 400, { ok: false, error: "Bad request" }, origin); }
  if (input.website) return send(res, 200, { ok: true }, origin); // honeypot: bots fill hidden field

  const v = {};
  for (const [k, , max] of FIELDS) v[k] = String(input[k] ?? "").trim().slice(0, max);
  if (!v.name || !EMAIL_RE.test(v.email) || !v.city || !v.date)
    return send(res, 400, { ok: false, error: "Please give your name, a valid email and a date." }, origin);

  if (!process.env.RESEND_API_KEY) {
    console.error("RESEND_API_KEY is not set");
    return send(res, 503, { ok: false, error: "Email is not configured" }, origin);
  }

  const rows = FIELDS.filter(([k]) => v[k]).map(([k, label]) =>
    `<tr><th align="left" style="padding:6px 16px 6px 0;vertical-align:top">${label}</th><td style="padding:6px 0;white-space:pre-wrap">${esc(v[k])}</td></tr>`).join("");
  const html = `<h2 style="font-family:sans-serif">New seat request</h2><table style="font-family:sans-serif;font-size:15px;border-collapse:collapse">${rows}</table>`;
  const text = FIELDS.filter(([k]) => v[k]).map(([k, label]) => `${label}: ${v[k]}`).join("\n");

  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: FROM,
      to: [TO],
      reply_to: v.email,
      subject: `Seat request: ${v.name}, ${v.city} on ${v.date}`,
      html,
      text,
    }),
  });
  if (!r.ok) {
    console.error("Resend error", r.status, await r.text());
    return send(res, 502, { ok: false, error: "Email failed" }, origin);
  }
  console.log("Seat request sent", v.city, v.date);
  return send(res, 200, { ok: true }, origin);
}

http.createServer(async (req, res) => {
  const origin = req.headers.origin;
  const path = (req.url || "/").split("?")[0];
  try {
    if (path === "/health") return send(res, 200, { ok: true }, origin);
    if (path === "/seat-request" && req.method === "OPTIONS") return send(res, 204, {}, origin);
    if (path === "/seat-request" && req.method === "POST") return await handleRequest(req, res, origin);
    send(res, 404, { ok: false }, origin);
  } catch (err) {
    console.error(err);
    send(res, 500, { ok: false, error: "Server error" }, origin);
  }
}).listen(PORT, () => console.log(`Listening on ${PORT}`));
