import { db } from "../../db.js";

export const resolvers = {
  Query: {
    users: () => db.users,
    user:(parent,args:{userId},context)=>{
      const result = db.users.find((user) => user.id === args.userId);
      return result;
    },

    posts:()=>db.posts,

  },

  posts:{

        author: (parent) => db.users.find(u => u.id === parent.userId)
  },
  User: {
    posts: (parent) => db.posts.filter(p => p.userId === parent.id)
  },

};
