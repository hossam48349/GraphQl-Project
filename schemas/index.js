import { postSchema } from "./post/postSchema.js";
import { userSchema } from "./user/userSchema.js";
import{ commentSchema } from "./comment/commentSchema.js";

export const typeDefs = `

${postSchema}
${userSchema}
${commentSchema}

`;
