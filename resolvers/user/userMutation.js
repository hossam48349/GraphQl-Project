import { userModel } from "../../models/user.js";
import bcrypt from "bcrypt";
import { GraphQLError } from "graphql";
import jwt from "jsonwebtoken";

export const userMutation = {
  async signup(_, args) {
    let { name, email, password, role } = args.user;
    return await userModel.create({ name, email, password, role });
  },

  async login(_, args) {
    let { email, password } = args.user;
    let user = await userModel.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new GraphQLError("invalid Email or password", {
        extensions: {
          code: "INVALID",
          http: {
            status: 401,
          },
        },
      });
    }

    let payload = {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    };

    let token = await jwt.sign(payload, "tokenSecret", {
      expiresIn: "2h",
    });
    let refreshToken = await jwt.sign({ id: user._id }, "superTokenSecret", {
      expiresIn: "30d",
    });

    return { accessToken: token, refreshToken };
  },
};
