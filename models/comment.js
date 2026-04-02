import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
  {
   
    content: {
      type: String,
      required: true,
      trim: true,
    },
    userId: {
      type: mongoose.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  },
);

export const commentModel = mongoose.model("Comment", commentSchema);
