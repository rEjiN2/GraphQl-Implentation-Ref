# GraphQL Sample Project

A well-structured GraphQL API example with Express.js

## 📁 Project Structure

```
graphql-sample/
│
├── src/
│   ├── config/
│   │   └── server.js           # Server configuration
│   │
│   ├── data/
│   │   └── mockData.js         # Mock data for users and posts
│   │
│   ├── graphql/
│   │   ├── schema/
│   │   │   └── index.js        # GraphQL schema definition
│   │   │
│   │   └── resolvers/
│   │       ├── userResolvers.js    # User query & mutation resolvers
│   │       ├── postResolvers.js    # Post query & mutation resolvers
│   │       └── index.js            # Combined resolvers
│   │
│   └── index.js                # Main application entry point
│
├── tests/
│   └── sample-queries.md       # Sample queries for testing
│
├── package.json
└── README.md
```

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the Server

```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

### 3. Access GraphiQL Interface

Open your browser and navigate to:
```
http://localhost:4000/graphql
```

## 📝 Features

- ✅ Clean folder structure
- ✅ Separated concerns (schema, resolvers, data)
- ✅ User management (CRUD operations)
- ✅ Post management (CRUD operations)
- ✅ GraphiQL interface for testing
- ✅ ES6 modules

## 🧪 Testing

Check the `tests/sample-queries.md` file for example queries and mutations you can run in GraphiQL.

## 📦 Technologies

- Express.js - Web framework
- express-graphql - GraphQL middleware
- GraphQL - Query language for APIs

## 🔧 Configuration

Server configuration can be found in `src/config/server.js`. You can modify:
- Port number
- GraphQL endpoint path
- GraphiQL interface toggle