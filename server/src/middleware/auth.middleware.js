import User from "../models/User.js";
import { getCookieName, verifyAuthToken } from "../utils/token.js";

/**
 * Verifies the HttpOnly JWT cookie and attaches the authenticated user to req.user.
 */
export async function requireAuth(req, res, next) {
  try {
    const token = req.cookies?.[getCookieName()];

    if (!token) {
      return res.status(401).json({
        message: "Authentication required. Please sign in.",
      });
    }

    const decoded = verifyAuthToken(token);
    const user = await User.findById(decoded.sub);

    if (!user) {
      return res.status(401).json({
        message: "Session is no longer valid. Please sign in again.",
      });
    }

    req.user = user;
    return next();
  } catch (error) {
    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError"
    ) {
      return res.status(401).json({
        message: "Invalid or expired session. Please sign in again.",
      });
    }

    return next(error);
  }
}
