import { postModel } from "../../models/post.js";

export const postMutation = {
  async addPost(_, args) {
    let { title, content, userId } = args.post;
    let post = await postModel.create({ title, content, userId });
    return post;
  },

  async updatePost(_, args) {
    let { id } = args;
    let { title, content } = args.post;
    let post = await postModel.findByIdAndUpdate(
      id,
      { title, content },
      {
        returnDocument: "after",
      },
    );
    return post;
  },

  async deletePost(_, { id }) {
    await postModel.findByIdAndDelete(id);
    return "Deleted";
  },
};
