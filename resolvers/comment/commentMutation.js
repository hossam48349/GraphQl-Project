import { commentModel } from "../../models/comment.js";

export const commentMutation = {
  async addComment(_, args) {
    let { content, userId } = args.comment;
    let comment = await commentModel.create({ content, userId });
    return comment;
  },

  async updateComment(_, args) {
    let { id } = args;
    let { content } = args.comment;
    let comment = await commentModel.findByIdAndUpdate(
      id,
      { content },
      {
        returnDocument: "after",
      },
    );
    return comment;
  },

  async deleteComment(_, { id }) {
    await commentModel.findByIdAndDelete(id);
    return "Deleted";
  },
};
