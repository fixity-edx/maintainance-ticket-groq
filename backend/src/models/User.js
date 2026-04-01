import mongoose from "mongoose";

/**
 * Roles:
 * - user: raise/track tickets
 * - technician: update notes, close/delete tickets
 * - admin: same as technician (RBAC flexible)
 */
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["admin","technician","user"], default: "user" },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
