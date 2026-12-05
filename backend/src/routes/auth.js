import { Router } from "express";
import bcrypt from "bcryptjs";
import { pool } from "../db.js";
import { endSession, readSession, startSession } from "../session.js";

const router = Router();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;
const PG_UNIQUE_VIOLATION = "23505";

function readCredentials(body) {
  return {
    email: String(body?.email ?? "").trim().toLowerCase(),
    password: String(body?.password ?? ""),
  };
}

// GET /api/auth/authenticate - used by the front-end's navigation guard
router.get("/authenticate", (req, res) => {
  res.json({ authenticated: readSession(req) !== null });
});

// POST /api/auth/signup - creates the user, then logs them in by setting the JWT cookie
router.post("/signup", async (req, res) => {
  const { email, password } = readCredentials(req.body);

  if (!EMAIL_PATTERN.test(email)) {
    return res.status(400).json({ error: "Enter a valid email address" });
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    return res
      .status(400)
      .json({ error: `Password must be at least ${MIN_PASSWORD_LENGTH} characters` });
  }

  const existing = await pool.query("SELECT id FROM users WHERE email = $1", [email]);
  if (existing.rowCount > 0) {
    return res.status(409).json({ error: "A user with this email already exists" });
  }

  const passwordHash = await bcrypt.hash(password, 10);

  try {
    const { rows } = await pool.query(
      "INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email",
      [email, passwordHash],
    );
    startSession(res, rows[0]);
    res.status(201).json({ user: rows[0] });
  } catch (error) {
    // Two signups with the same email at the same moment can both pass the check above.
    if (error.code === PG_UNIQUE_VIOLATION) {
      return res.status(409).json({ error: "A user with this email already exists" });
    }
    throw error;
  }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  const { email, password } = readCredentials(req.body);

  const { rows } = await pool.query(
    "SELECT id, email, password_hash FROM users WHERE email = $1",
    [email],
  );
  const user = rows[0];
  const passwordMatches = user && (await bcrypt.compare(password, user.password_hash));

  // Same message for unknown email and wrong password, so the response doesn't reveal which emails exist.
  if (!passwordMatches) {
    return res.status(401).json({ error: "Incorrect email or password" });
  }

  startSession(res, user);
  res.json({ user: { id: user.id, email: user.email } });
});

// POST /api/auth/logout - removes the JWT cookie
router.post("/logout", (req, res) => {
  endSession(res);
  res.json({ message: "Logged out" });
});

export default router;
