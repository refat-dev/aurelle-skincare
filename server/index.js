/**
 * Aurelle API (Express)
 * -------------------------------------------------------------
 * Endpoints
 *   POST /api/newsletter            { email }
 *   POST /api/contact               { name, email, message }
 *   POST /api/auth/register         { name, email, password }
 *   POST /api/auth/login            { email, password }
 *   POST /api/auth/logout
 *   GET  /api/auth/me
 *   POST /api/orders                { customer, items[] }   (prices recalculated server-side)
 *   GET  /api/orders                (orders for the signed-in user)
 *
 * Storage: a JSON file (see store.js). Sessions: HMAC-signed,
 * HttpOnly cookie. Passwords: scrypt with per-user salt.
 * In production this server also serves the built Vue app (dist/).
 */
import express from "express";
import crypto from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { mutate, read } from "./store.js";
import { products } from "../src/data/products.js";

const app = express();
const PORT = Number(process.env.PORT || 4002);
const SECRET = process.env.SESSION_SECRET || "dev-only-secret";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.disable("x-powered-by");
app.use(express.json({ limit: "50kb" }));

/* ---------------- helpers ---------------- */
const isEmail = (v) => typeof v === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) && v.length < 200;
const text = (v, min = 1, max = 500) => (typeof v === "string" && v.trim().length >= min && v.trim().length <= max ? v.trim() : null);
const id = (prefix) => `${prefix}-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;

const hashPassword = (pw, salt = crypto.randomBytes(16).toString("hex")) =>
  `${salt}:${crypto.scryptSync(pw, salt, 64).toString("hex")}`;
const verifyPassword = (pw, stored) => {
  const [salt, hash] = stored.split(":");
  const test = crypto.scryptSync(pw, salt, 64);
  return crypto.timingSafeEqual(test, Buffer.from(hash, "hex"));
};

/** Signed session cookie: "<userId>.<signature>" */
const sign = (v) => `${v}.${crypto.createHmac("sha256", SECRET).update(v).digest("base64url")}`;
const unsign = (s) => {
  const i = s?.lastIndexOf(".");
  if (!s || i < 1) return null;
  const v = s.slice(0, i);
  return sign(v) === s ? v : null;
};
const getCookie = (req, name) =>
  (req.headers.cookie || "").split(";").map((c) => c.trim().split("=")).find(([k]) => k === name)?.[1];
const setSession = (res, userId) =>
  res.setHeader("Set-Cookie", `aur_sid=${sign(userId)}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${60 * 60 * 24 * 30}${process.env.NODE_ENV === "production" ? "; Secure" : ""}`);

async function currentUser(req) {
  const uid = unsign(decodeURIComponent(getCookie(req, "aur_sid") || ""));
  if (!uid) return null;
  const db = await read();
  return db.users.find((u) => u.id === uid) || null;
}
const publicUser = (u) => u && { id: u.id, name: u.name, email: u.email };

/** Basic in-memory rate limiter for write endpoints (per IP). */
const hits = new Map();
app.use("/api", (req, res, next) => {
  if (req.method === "GET") return next();
  const key = req.ip, now = Date.now();
  const list = (hits.get(key) || []).filter((t) => now - t < 60_000);
  list.push(now); hits.set(key, list);
  if (list.length > 40) return res.status(429).json({ error: "Too many requests — please wait a minute." });
  next();
});

/* ---------------- routes ---------------- */
app.post("/api/newsletter", async (req, res) => {
  const { email } = req.body || {};
  if (!isEmail(email)) return res.status(422).json({ error: "Please enter a valid email." });
  const clean = email.trim().toLowerCase();
  const exists = await mutate((db) => {
    if (db.newsletter.some((n) => n.email === clean)) return true;
    db.newsletter.push({ email: clean, createdAt: new Date().toISOString() });
    return false;
  });
  res.status(exists ? 200 : 201).json({ message: exists ? "You're already subscribed — thank you!" : "Welcome to the Aurelle circle ✦" });
});

app.post("/api/contact", async (req, res) => {
  const b = req.body || {};
  if (b.website) return res.json({ message: "Thanks!" }); // honeypot
  const name = text(b.name, 2, 100), message = text(b.message, 10, 4000);
  if (!name || !isEmail(b.email) || !message) return res.status(422).json({ error: "Please fill in your name, a valid email and a message (10+ characters)." });
  await mutate((db) => db.messages.push({ id: id("MSG"), name, email: b.email.trim(), topic: text(b.topic, 0, 80) || "General", message, createdAt: new Date().toISOString() }));
  res.status(201).json({ message: `Thank you, ${name.split(" ")[0]}. Our skin advisors will reply within 24 hours.` });
});

app.post("/api/auth/register", async (req, res) => {
  const { name, email, password } = req.body || {};
  if (!text(name, 2, 80) || !isEmail(email) || typeof password !== "string" || password.length < 8)
    return res.status(422).json({ error: "Name, valid email and a password of at least 8 characters are required." });
  const clean = email.trim().toLowerCase();
  const result = await mutate((db) => {
    if (db.users.some((u) => u.email === clean)) return { error: "An account with this email already exists." };
    const user = { id: id("USR"), name: name.trim(), email: clean, password: hashPassword(password), createdAt: new Date().toISOString() };
    db.users.push(user);
    return { user };
  });
  if (result.error) return res.status(409).json(result);
  setSession(res, result.user.id);
  res.status(201).json({ user: publicUser(result.user) });
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body || {};
  const db = await read();
  const user = isEmail(email) && db.users.find((u) => u.email === email.trim().toLowerCase());
  if (!user || typeof password !== "string" || !verifyPassword(password, user.password))
    return res.status(401).json({ error: "Email or password is incorrect." });
  setSession(res, user.id);
  res.json({ user: publicUser(user) });
});

app.post("/api/auth/logout", (_req, res) => {
  res.setHeader("Set-Cookie", "aur_sid=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0");
  res.json({ ok: true });
});

app.get("/api/auth/me", async (req, res) => res.json({ user: publicUser(await currentUser(req)) }));

app.post("/api/orders", async (req, res) => {
  const { customer = {}, items } = req.body || {};
  const c = { name: text(customer.name, 2, 100), email: isEmail(customer.email) ? customer.email.trim().toLowerCase() : null, address: text(customer.address, 4, 200), city: text(customer.city, 2, 80), zip: text(customer.zip, 2, 20) };
  const missing = Object.keys(c).filter((k) => !c[k]);
  if (missing.length) return res.status(422).json({ error: `Please check: ${missing.join(", ")}` });
  if (!Array.isArray(items) || !items.length || items.length > 30) return res.status(422).json({ error: "Your bag is empty." });

  const lines = [];
  for (const it of items) {
    const p = products.find((x) => x.id === it.id);
    const qty = Math.floor(Number(it.qty));
    if (!p || qty < 1 || qty > 10) return res.status(422).json({ error: "An item in your bag is unavailable." });
    lines.push({ id: p.id, name: p.name, price: p.price, qty });
  }
  const subtotal = lines.reduce((n, l) => n + l.price * l.qty, 0);
  const shipping = subtotal >= 60 ? 0 : 6;
  const user = await currentUser(req);
  const order = { id: id("AUR"), userId: user?.id || null, customer: c, lines, subtotal, shipping, total: +(subtotal + shipping).toFixed(2), status: "Confirmed", createdAt: new Date().toISOString() };
  await mutate((db) => db.orders.push(order));
  res.status(201).json({ order: { id: order.id, total: order.total } });
});

app.get("/api/orders", async (req, res) => {
  const user = await currentUser(req);
  if (!user) return res.status(401).json({ error: "Please sign in." });
  const db = await read();
  res.json({ orders: db.orders.filter((o) => o.userId === user.id).reverse() });
});

app.use("/api", (_req, res) => res.status(404).json({ error: "Not found" }));

/* ---------------- static (production) ---------------- */
const dist = path.resolve(__dirname, "../dist");
app.use(express.static(dist, { maxAge: "1y", index: false }));
// SPA fallback: every non-API route returns index.html; Vue Router renders 404s.
app.get("*", (_req, res, next) => res.sendFile(path.join(dist, "index.html"), (err) => err && next()));

app.listen(PORT, () => console.log(`Aurelle API running on http://localhost:${PORT}`));
