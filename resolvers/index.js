import { postMutation } from "./post/postMutation.js";
import { postQuery } from "./post/postQuery.js";
import { commentMutation } from "./comment/commentMutation.js";
import { commentQuery } from "./comment/commentQuery.js";
import { userMutation } from "./user/userMutation.js";
import { userQuery } from "./user/userQuery.js";

export const resolvers = {
  Query: {
    ...postQuery,
    ...userQuery,
      ...commentQuery,
  },
  Mutation: {
    ...postMutation,
    ...userMutation,
      ...commentMutation,
  },
};
