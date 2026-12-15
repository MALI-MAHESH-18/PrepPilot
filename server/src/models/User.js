import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required."],
      trim: true,
      minlength: [2, "Full name must be at least 2 characters."],
      maxlength: [100, "Full name cannot exceed 100 characters."],
    },
    email: {
      type: String,
      required: [true, "Email address is required."],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required."],
      minlength: [8, "Password must be at least 8 characters."],
      select: false,
    },
  },
  {
    timestamps: true,
  }
);

/**
 * Strips sensitive fields and returns a safe user object for API responses.
 */
export function toSafeUser(userDoc) {
  return {
    id: userDoc._id.toString(),
    fullName: userDoc.fullName,
    email: userDoc.email,
    createdAt: userDoc.createdAt,
  };
}

const User = mongoose.model("User", userSchema);

export default User;
