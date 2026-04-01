import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    type: { type: String, default: "Other" },

    // status
    status: { type: String, enum: ["open","closed"], default: "open" },

    // optional manual priority
    priority: { type: String, enum: ["low","medium","high"], default: "medium" },

    // AI outputs
    aiPriority: { type: String, enum: ["low","medium","high"], default: "medium" },
    aiSolutions: [{ type: String }],

    techNotes: { type: String, default: "" },

    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Ticket", ticketSchema);
