import jwt from "jsonwebtoken";

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

export function getCookieName() {
  return process.env.COOKIE_NAME || "preppilot_token";
}

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is missing in environment configuration.");
  }
  return secret;
}

export function signAuthToken(userId) {
  return jwt.sign({ sub: userId }, getJwtSecret(), {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
}

export function verifyAuthToken(token) {
  return jwt.verify(token, getJwtSecret());
}

export function getAuthCookieOptions() {
  const isProduction = process.env.NODE_ENV === "production";

  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    maxAge: SEVEN_DAYS_MS,
    path: "/",
  };
}

export function setAuthCookie(res, token) {
  res.cookie(getCookieName(), token, getAuthCookieOptions());
}

export function clearAuthCookie(res) {
  const { maxAge: _unused, ...clearOptions } = getAuthCookieOptions();
  res.clearCookie(getCookieName(), clearOptions);
}
