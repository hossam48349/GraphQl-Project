import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import mongoose from "mongoose";
import { typeDefs } from "./schemas/index.js";
import { resolvers } from "./resolvers/index.js";
import jwt from "jsonwebtoken";
import { promisify } from "util";
import { GraphQLError } from "graphql";

await mongoose.connect("mongodb://localhost:27017/day2");
console.log("DB Connected");

const server = new ApolloServer({
  typeDefs,
  resolvers,
  formatError: (err) => {
    return {
      message: err?.message,
      code: err?.extensions?.code,
      http: err?.extensions?.http?.status,
    };
  },
});

const { url } = await startStandaloneServer(server, {
  listen: {
    port: 4001,
  },
  context: async ({ req }) => {
    let token = req.headers.authorization;

    if (!token) {
      return {};
    }
    try {
      let decode = await promisify(jwt.verify)(token, "tokenSecret");

      return { role: decode.role };
    } catch (err) {
      return { err: err.message };
    }
  },
});

console.log(`Server started at ${url}`);
