import { db } from "../../db.js";

export const resolvers = {
  Query: {
    users: () => db.users,
    user:(parent,args:{userId},context)=>{
      const result = db.users.find((user) => user.id === args.userId);
      return result;
    }
  },
};
