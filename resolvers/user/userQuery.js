import { GraphQLError } from "graphql";
import { userModel } from "../../models/user.js";

export const userQuery = {
  async getAllUsers(_, __, context) {

    if (context.role == "ADMIN") {
      let users = await userModel.find();
      return users;
    } else {
      throw new GraphQLError("UnAuthorized", {
        extensions: {
          code: "UNAUTH",
          http: {
            status: 403,
          },
        },
      });
    }},
};
