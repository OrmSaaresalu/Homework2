import jwt from "jsonwebtoken";
import { config } from "./config.js";

// The JWT lives in an httpOnly cookie (as in the week 14 lab), so JavaScript in the page can't read it.
const COOKIE_NAME = "jwt";
const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax",
  secure: config.isProduction,
};

export function startSession(res, user) {
  const token = jwt.sign({ email: user.email }, config.jwtSecret, {
    subject: String(user.id),
    expiresIn: config.jwtExpiresInSeconds,
  });
  res.cookie(COOKIE_NAME, token, {
    ...COOKIE_OPTIONS,
    maxAge: config.jwtExpiresInSeconds * 1000,
  });
}

export function endSession(res) {
  res.clearCookie(COOKIE_NAME, COOKIE_OPTIONS);
}

// Returns the token payload ({ sub, email, exp, ... }) or null if there is no valid token.
export function readSession(req) {
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) return null;

  try {
    return jwt.verify(token, config.jwtSecret);
  } catch {
    return null;
  }
}
