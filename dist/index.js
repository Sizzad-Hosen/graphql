import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { db } from './db.js';
const typeDefs = `#graphql

type User {
  id: ID!
  name: String!
  email: String!
  age: Int
  role: String
}

type Query {
  users: [User]
  user(id: ID!): User
}

`;
const resolvers = {
    Query: {
        users: () => db.users,
    },
};
const server = new ApolloServer({
    typeDefs,
    resolvers,
});
const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
});
console.log(`🚀  Server ready at: ${url}`);
