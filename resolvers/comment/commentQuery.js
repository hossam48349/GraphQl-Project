import { commentModel } from "../../models/comment.js";
export const commentQuery = {
  async getAllComments(_, __, context) {
if(context.role == "ADMIN"){
    let comments = await commentModel.find();
    return comments;
  }else{
throw new GraphQLError("UnAuthorized", {
  extensions: {
    code: "UNAUTH",
    http: { 
      status: 403,
    },
  },
}
)}},
  async getCommentById(_, args) {
    let { id } = args;
    let comment = await commentModel.findById(id);
    return comment;
  },
};
