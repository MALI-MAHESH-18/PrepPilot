import bcrypt from "bcryptjs";
import User, { toSafeUser } from "../models/User.js";
import {
  validateLoginPayload,
  validateRegisterPayload,
} from "../utils/authValidation.js";
import {
  clearAuthCookie,
  setAuthCookie,
  signAuthToken,
} from "../utils/token.js";

const BCRYPT_SALT_ROUNDS = 12;

/**
 * POST /api/auth/register
 */
export async function register(req, res, next) {
  try {
    const { errors, normalized } = validateRegisterPayload(req.body);

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        message: "Please fix the highlighted form errors.",
        errors,
      });
    }

    const existingUser = await User.findOne({ email: normalized.email });
    if (existingUser) {
      return res.status(409).json({
        message: "An account with this email already exists.",
        errors: { email: "An account with this email already exists." },
      });
    }

    const hashedPassword = await bcrypt.hash(
      normalized.password,
      BCRYPT_SALT_ROUNDS
    );

    const user = await User.create({
      fullName: normalized.fullName,
      email: normalized.email,
      password: hashedPassword,
    });

    const token = signAuthToken(user._id.toString());
    setAuthCookie(res, token);

    return res.status(201).json({
      message: "Account created successfully.",
      user: toSafeUser(user),
    });
  } catch (error) {
    if (error?.code === 11000) {
      return res.status(409).json({
        message: "An account with this email already exists.",
        errors: { email: "An account with this email already exists." },
      });
    }

    return next(error);
  }
}

/**
 * POST /api/auth/login
 */
export async function login(req, res, next) {
  try {
    const { errors, normalized } = validateLoginPayload(req.body);

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        message: "Please enter a valid email and password.",
        errors,
      });
    }

    const user = await User.findOne({ email: normalized.email }).select(
      "+password"
    );

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    const isPasswordValid = await bcrypt.compare(
      normalized.password,
      user.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    const token = signAuthToken(user._id.toString());
    setAuthCookie(res, token);

    return res.status(200).json({
      message: "Signed in successfully.",
      user: toSafeUser(user),
    });
  } catch (error) {
    return next(error);
  }
}

/**
 * GET /api/auth/me (protected)
 */
export function getCurrentUser(req, res) {
  return res.status(200).json({
    user: toSafeUser(req.user),
  });
}

/**
 * POST /api/auth/logout
 */
export function logout(_req, res) {
  clearAuthCookie(res);
  return res.status(200).json({
    message: "Logged out successfully.",
  });
}
