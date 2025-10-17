import { users } from "../../data/mockData.js";

// User Query Resolvers
export const userQueries = {
  users: () => users,
  
  user: ({ id }) => {
    return users.find(user => user.id === id);
  },
};

// User Mutation Resolvers
export const userMutations = {
  createUser: ({ name, email, age }) => {
    const newUser = {
      id: String(users.length + 1),
      name,
      email,
      age,
    };
    users.push(newUser);
    return newUser;
  },

  updateUser: ({ id, name, email, age }) => {
    const user = users.find(u => u.id === id);
    if (!user) return null;
    
    if (name !== undefined) user.name = name;
    if (email !== undefined) user.email = email;
    if (age !== undefined) user.age = age;
    
    return user;
  },

  deleteUser: ({ id }) => {
    const index = users.findIndex(u => u.id === id);
    if (index === -1) return "User not found";
    
    users.splice(index, 1);
    return "User deleted successfully";
  },
};