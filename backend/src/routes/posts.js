import { Router } from "express";
import { pool } from "../db.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

// Every posts route requires a valid JWT.
router.use(requireAuth);

// GET /api/posts - all posts, newest first
router.get("/", async (req, res) => {
  const { rows } = await pool.query(
    "SELECT id, body, created_at FROM posts ORDER BY created_at DESC, id DESC",
  );
  res.json(rows);
});

// TODO (teammate): add the remaining routes here, same style as above.
//   POST   /api/posts      body: { body }  -> insert, respond 201 with the new post
//   DELETE /api/posts      -> delete all posts (register this before "/:id")
//   GET    /api/posts/:id  -> one post, 404 if missing
//   PUT    /api/posts/:id  body: { body }   -> update, 404 if missing
//   DELETE /api/posts/:id  -> delete one, 404 if missing

export default router;
