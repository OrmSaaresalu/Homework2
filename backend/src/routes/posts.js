import { Router } from "express";
import { pool } from "../db.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

// Every posts route requires a valid JWT.
router.use(requireAuth);

const MAX_POST_ID = 2147483647; // largest value of a PostgreSQL SERIAL (integer) column

// Returns the id as a number, or null if it can't be a real post id (e.g. "abc" or "1.5").
function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 && id <= MAX_POST_ID ? id : null;
}

// Returns the trimmed body text, or null if it is missing or blank.
function readBody(reqBody) {
  const body = typeof reqBody?.body === "string" ? reqBody.body.trim() : "";
  return body === "" ? null : body;
}

// GET /api/posts - all posts, newest first
router.get("/", async (req, res) => {
  const { rows } = await pool.query(
    "SELECT id, body, created_at FROM posts ORDER BY created_at DESC, id DESC",
  );
  res.json(rows);
});

// POST /api/posts - create a post; created_at is filled in by the database
router.post("/", async (req, res) => {
  const body = readBody(req.body);
  if (body === null) {
    return res.status(400).json({ error: "Post body is required" });
  }

  const { rows } = await pool.query(
    "INSERT INTO posts (body) VALUES ($1) RETURNING id, body, created_at",
    [body],
  );
  res.status(201).json(rows[0]);
});

// DELETE /api/posts - delete all posts (registered before "/:id" for clarity)
router.delete("/", async (req, res) => {
  await pool.query("DELETE FROM posts");
  res.sendStatus(204);
});

// GET /api/posts/:id - one post
router.get("/:id", async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(404).json({ error: "Post not found" });
  }

  const { rows } = await pool.query("SELECT id, body, created_at FROM posts WHERE id = $1", [id]);
  if (rows.length === 0) {
    return res.status(404).json({ error: "Post not found" });
  }
  res.json(rows[0]);
});

// PUT /api/posts/:id - change the body; created_at stays as it was
router.put("/:id", async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(404).json({ error: "Post not found" });
  }

  const body = readBody(req.body);
  if (body === null) {
    return res.status(400).json({ error: "Post body is required" });
  }

  const { rows } = await pool.query(
    "UPDATE posts SET body = $1 WHERE id = $2 RETURNING id, body, created_at",
    [body, id],
  );
  if (rows.length === 0) {
    return res.status(404).json({ error: "Post not found" });
  }
  res.json(rows[0]);
});

// DELETE /api/posts/:id - delete one post
router.delete("/:id", async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(404).json({ error: "Post not found" });
  }

  const { rowCount } = await pool.query("DELETE FROM posts WHERE id = $1", [id]);
  if (rowCount === 0) {
    return res.status(404).json({ error: "Post not found" });
  }
  res.sendStatus(204);
});

export default router;
