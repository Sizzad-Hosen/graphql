export const typeDefs = `#graphql
type User {
  id: ID!
  name: String!
  email: String!
  age: Int
  role: String
  posts: [Post]       
}

type Post {
  id: ID!
  title: String!
  author: User         
}

type Query {
  users: [User]
  user(id: ID!): User
  posts: [Post]
  post(id: ID!): Post
}

`;
