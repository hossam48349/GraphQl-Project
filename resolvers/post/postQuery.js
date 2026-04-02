import { postModel } from "../../models/post.js";
export const postQuery = {
  async getAllPosts(_, __, context) {
if(context.role == "ADMIN"){

    return await postModel.find();

} else{
  throw new GraphQLError("UnAuthorized", {
    extensions: {
      code: "assdfh", 
      http: { 
        status: 403,
      },
    },
  })
}},

  async getPostById(_, args) {
    let { id } = args;
    let post = await postModel.findById(id);
    return post;
  },
};
