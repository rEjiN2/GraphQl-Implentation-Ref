import express from "express";
import { graphqlHTTP } from "express-graphql";
import { schema } from "./graphql/schema/index.js";
import { rootResolver } from "./graphql/resolvers/index.js";
import { serverConfig } from "./config/server.js";

const app = express();


app.use(
  serverConfig.graphqlPath,
  graphqlHTTP({
    schema: schema,
    rootValue: rootResolver,
    graphiql: serverConfig.graphiql,
  })
);

app.listen(serverConfig.port, () => {
  console.log(`🚀 GraphQL server running at http://localhost:${serverConfig.port}${serverConfig.graphqlPath}`);
  console.log(`📊 GraphiQL interface available at http://localhost:${serverConfig.port}${serverConfig.graphqlPath}`);
});