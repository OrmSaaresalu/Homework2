import { readSession } from "../session.js";

// Rejects the request with 401 unless it carries a valid JWT cookie. On success, req.user = the token payload.
export function requireAuth(req, res, next) {
  const session = readSession(req);
  if (!session) {
    return res.status(401).json({ error: "Authentication required" });
  }
  req.user = session;
  next();
}
