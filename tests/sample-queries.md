# Sample GraphQL Queries & Mutations

Open http://localhost:4000/graphql in your browser to test these queries.

---

## 📖 QUERIES

### Get All Users
```graphql
query {
  users {
    id
    name
    email
    age
  }
}
```

### Get User by ID
```graphql
query {
  user(id: "1") {
    id
    name
    email
    age
  }
}
```

### Get All Posts
```graphql
query {
  posts {
    id
    title
    content
    userId
  }
}
```

### Get Post by ID
```graphql
query {
  post(id: "1") {
    id
    title
    content
    userId
  }
}
```

### Get Multiple Resources
```graphql
query {
  users {
    id
    name
  }
  posts {
    id
    title
  }
}
```

---

## ✏️ MUTATIONS

### Create User
```graphql
mutation {
  createUser(
    name: "Alice Brown"
    email: "alice@example.com"
    age: 28
  ) {
    id
    name
    email
    age
  }
}
```

### Update User
```graphql
mutation {
  updateUser(
    id: "1"
    name: "John Updated"
    age: 31
  ) {
    id
    name
    email
    age
  }
}
```

### Delete User
```graphql
mutation {
  deleteUser(id: "3")
}
```

### Create Post
```graphql
mutation {
  createPost(
    title: "Getting Started with GraphQL"
    content: "GraphQL is amazing for building APIs"
    userId: "1"
  ) {
    id
    title
    content
    userId
  }
}
```

### Update Post
```graphql
mutation {
  updatePost(
    id: "1"
    title: "Updated Title"
    content: "Updated content here"
  ) {
    id
    title
    content
  }
}
```

### Delete Post
```graphql
mutation {
  deletePost(id: "2")
}
```

---

## 🎯 ADVANCED EXAMPLES

### Query with Variables
```graphql
query GetUser($userId: ID!) {
  user(id: $userId) {
    id
    name
    email
  }
}
```

**Variables Panel:**
```json
{
  "userId": "1"
}
```

### Query with Alias
```graphql
query {
  firstUser: user(id: "1") {
    name
    email
  }
  secondUser: user(id: "2") {
    name
    email
  }
}
```

### Nested Query (if implemented)
```graphql
query {
  users {
    id
    name
    posts {
      title
    }
  }
}
```

---

## 🌐 CURL Examples

### Query via cURL
```bash
curl -X POST http://localhost:4000/graphql \
  -H "Content-Type: application/json" \
  -d '{"query": "{ users { id name email } }"}'
```

### Mutation via cURL
```bash
curl -X POST http://localhost:4000/graphql \
  -H "Content-Type: application/json" \
  -d '{"query": "mutation { createUser(name: \"Test User\", email: \"test@example.com\", age: 25) { id name email } }"}'
```

---

## 💡 Tips

1. Use **Ctrl + Space** in GraphiQL for auto-completion
2. Click **Docs** in the top-right corner to see the schema
3. Use **Prettify** button to format your queries
4. **History** button shows previous queries