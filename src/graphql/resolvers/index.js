import { userQueries, userMutations } from "./userResolvers.js";
import { postQueries, postMutations } from "./postResolvers.js";

// Combine all resolvers
export const rootResolver = {

  ...userQueries,
  ...postQueries,


  ...userMutations,
  ...postMutations,
};