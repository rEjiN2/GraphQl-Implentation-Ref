import { posts } from "../../data/mockData.js";

// Post Query Resolvers
export const postQueries = {
  posts: () => posts,
  
  post: ({ id }) => {
    return posts.find(post => post.id === id);
  },
};

// Post Mutation Resolvers
export const postMutations = {
  createPost: ({ title, content, userId }) => {
    const newPost = {
      id: String(posts.length + 1),
      title,
      content,
      userId,
    };
    posts.push(newPost);
    return newPost;
  },

  updatePost: ({ id, title, content }) => {
    const post = posts.find(p => p.id === id);
    if (!post) return null;
    
    if (title !== undefined) post.title = title;
    if (content !== undefined) post.content = content;
    
    return post;
  },

  deletePost: ({ id }) => {
    const index = posts.findIndex(p => p.id === id);
    if (index === -1) return "Post not found";
    
    posts.splice(index, 1);
    return "Post deleted successfully";
  },
};